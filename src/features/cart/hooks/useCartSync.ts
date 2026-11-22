
import { useEffect, useRef, useState } from "react";

import { supabase } from "@/lib/supabase";

import { useCartStore } from "@/features/cart/store/cartStore";
import type { CartItem } from "@/features/cart/store/cartStore";

type CartRow = {
  product_id: number | null;
  quantity: number;
};

type ProductRow = {
  id: number;
  title: string;
  price: number | string;
  discount_percentage: number | string | null;
  thumbnail: string | null;
};

// Load the authenticated customer's cart and merge
// the local guest cart when appropriate.
async function loadUserCart(
  userId: string,
  localItems: CartItem[],
  shouldMerge: boolean
): Promise<CartItem[]> {
  // 1. Fetch the existing database cart.
  const { data: initialRows, error: initialError } =
    await supabase
      .from("cart_items")
      .select("product_id, quantity")
      .eq("user_id", userId);

  if (initialError) throw initialError;

  let cartRows: CartRow[] = initialRows ?? [];

  // 2. Merge a guest cart with the database cart.
  if (shouldMerge && localItems.length > 0) {
    const localProductIds = [
      ...new Set(
        localItems
          .map((item) => Number(item.productId))
          .filter(
            (id) => Number.isInteger(id) && id > 0
          )
      ),
    ];

    let validProductIds = new Set<number>();

    if (localProductIds.length > 0) {
      const { data: validProducts, error: productsError } =
        await supabase
          .from("products")
          .select("id")
          .in("id", localProductIds);

      if (productsError) throw productsError;

      validProductIds = new Set(
        (validProducts ?? []).map((product) =>
          Number(product.id)
        )
      );
    }

    // Start with existing database quantities.
    const mergedQuantities = new Map<number, number>();

    for (const item of cartRows) {
      if (item.product_id === null) continue;

      mergedQuantities.set(
        Number(item.product_id),
        Number(item.quantity)
      );
    }

    // Add local quantities to existing database quantities.
    for (const item of localItems) {
      const productId = Number(item.productId);
      const quantity = Math.floor(Number(item.quantity));

      if (
        !validProductIds.has(productId) ||
        !Number.isInteger(quantity) ||
        quantity <= 0
      ) {
        continue;
      }

      const existingQuantity =
        mergedQuantities.get(productId) ?? 0;

      mergedQuantities.set(
        productId,
        existingQuantity + quantity
      );
    }

    const payload = Array.from(
      mergedQuantities.entries()
    ).map(([product_id, quantity]) => ({
      product_id,
      quantity,
    }));

    // One atomic database operation.
    const { error: syncError } = await supabase.rpc(
      "sync_cart",
      {
        p_items: payload,
      }
    );

    if (syncError) throw syncError;

    // 3. Fetch the merged database cart.
    const { data: mergedRows, error: mergedError } =
      await supabase
        .from("cart_items")
        .select("product_id, quantity")
        .eq("user_id", userId);

    if (mergedError) throw mergedError;

    cartRows = mergedRows ?? [];
  }

  // 4. Get the actual product information.
  const productIds = [
    ...new Set(
      cartRows
        .map((item) => Number(item.product_id))
        .filter(
          (id) => Number.isInteger(id) && id > 0
        )
    ),
  ];

  if (productIds.length === 0) {
    return [];
  }

  const { data: products, error: productError } =
    await supabase
      .from("products")
      .select(
        "id, title, price, discount_percentage, thumbnail"
      )
      .in("id", productIds);

  if (productError) throw productError;

  const productMap = new Map<number, ProductRow>(
    (products ?? []).map((product) => [
      Number(product.id),
      product as ProductRow,
    ])
  );

  // 5. Convert database rows into our Zustand CartItem format.
  return cartRows.flatMap((row) => {
    if (row.product_id === null) return [];

    const product = productMap.get(
      Number(row.product_id)
    );

    if (!product) return [];

    const quantity = Number(row.quantity);

    if (
      !Number.isInteger(quantity) ||
      quantity <= 0
    ) {
      return [];
    }

    return [
      {
        productId: Number(product.id),
        title: product.title,
        price: Number(product.price),
        discount_percentage:
          Number(product.discount_percentage) || 0,
        thumbnail: product.thumbnail ?? "",
        quantity,
      },
    ];
  });
}

export function useCartSync(
  userId: string | null,
  isAuthLoading: boolean
) {
  const items = useCartStore((state) => state.items);
  const ownerId = useCartStore((state) => state.ownerId);

  const [readyUserId, setReadyUserId] =
    useState<string | null>(null);

  // Serialize requests so an older cart snapshot cannot
  // overwrite a newer one.
  const syncQueue = useRef<Promise<void>>(
    Promise.resolve()
  );

  // INITIALIZATION: load or merge the cart after authentication.
  useEffect(() => {
    if (isAuthLoading) return;

    let cancelled = false;

    if (!userId) {
      setReadyUserId(null);

      // Never expose a previous authenticated user's cart
      // to a guest or demo session.
      const currentCart = useCartStore.getState();

      if (currentCart.ownerId !== null) {
        currentCart.resetCart();
      }

      return;
    }

    // TypeScript now knows this is a non-null string.
    const authenticatedUserId: string = userId;

    setReadyUserId(null);

    const currentCart = useCartStore.getState();

    // Only an unowned local cart is eligible for migration.
    const shouldMerge = currentCart.ownerId === null;

    const localItems = shouldMerge
      ? currentCart.items
      : [];

    // Switching accounts: remove the previous account's
    // local data before loading the new account's cart.
    if (
      currentCart.ownerId !== null &&
      currentCart.ownerId !== authenticatedUserId
    ) {
      currentCart.resetCart();
    }

    async function initialize() {
      try {
        const databaseItems = await loadUserCart(
          authenticatedUserId,
          localItems,
          shouldMerge
        );

        if (cancelled) return;

        useCartStore.getState().replaceCart(
          databaseItems,
          authenticatedUserId
        );

        setReadyUserId(authenticatedUserId);
      } catch (error) {
        console.error(
          "Cart initialization failed:",
          error
        );
      }
    }

    void initialize();

    return () => {
      cancelled = true;
    };
  }, [userId, isAuthLoading]);

  // LIVE SYNCHRONIZATION: persist future cart changes.
  useEffect(() => {
    if (
      !userId ||
      isAuthLoading ||
      readyUserId !== userId ||
      ownerId !== userId
    ) {
      return;
    }

    // Debounce rapid quantity changes.
    const timeout = window.setTimeout(() => {
      syncQueue.current = syncQueue.current
        .catch(() => undefined)
        .then(async () => {
          const currentCart = useCartStore.getState();

          if (currentCart.ownerId !== userId) return;

          const payload = currentCart.items.map((item) => ({
            product_id: item.productId,
            quantity: item.quantity,
          }));

          const { error } = await supabase.rpc(
            "sync_cart",
            {
              p_items: payload,
            }
          );

          if (error) throw error;
        })
        .catch((error) => {
          console.error(
            "Cart synchronization failed:",
            error
          );
        });
    }, 300);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [
    items,
    ownerId,
    userId,
    isAuthLoading,
    readyUserId,
  ]);
}
