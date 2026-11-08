import { create } from "zustand";
import { persist } from "zustand/middleware";

import { showNotification } from "@/features/notifications/utils/notificationEvents";

type CartProduct = {
  id: number;
  title: string;
  price: number;
  discount_percentage: number;
  thumbnail: string;
};

export type CartItem = {
  productId: number;
  title: string;
  price: number;
  discount_percentage: number;
  thumbnail: string;
  quantity: number;
};

type CartStore = {
  items: CartItem[];

  addItem: (product: CartProduct) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
};

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      // Add a product or increase its quantity
      addItem: (product) => {
        set((state) => {
          const existingItem = state.items.find(
            (item) => item.productId === product.id
          );

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.productId === product.id
                  ? {
                      ...item,
                      quantity: item.quantity + 1,
                    }
                  : item
              ),
            };
          }

          const newItem: CartItem = {
            productId: product.id,
            title: product.title,
            price: product.price,
            discount_percentage: product.discount_percentage,
            thumbnail: product.thumbnail,
            quantity: 1,
          };

          return {
            items: [...state.items, newItem],
          };
        });

        showNotification({
          kind: "success",
          title: "به سبد خرید اضافه شد",
          description: product.title,
          image: product.thumbnail,
        });
      },

      // Completely remove a product
      removeItem: (productId) => {
        const item = get().items.find(
          (item) => item.productId === productId
        );

        if (!item) return;

        set((state) => ({
          items: state.items.filter(
            (item) => item.productId !== productId
          ),
        }));

        showNotification({
          kind: "success",
          title: "محصول از سبد خرید حذف شد",
          description: item.title,
          image: item.thumbnail,
        });
      },

      // Update quantity
      updateQuantity: (productId, quantity) => {
        const safeQuantity = Math.floor(quantity);

        if (!Number.isFinite(safeQuantity) || safeQuantity <= 0) {
          get().removeItem(productId);
          return;
        }

        set((state) => ({
          items: state.items.map((item) =>
            item.productId === productId
              ? { ...item, quantity: safeQuantity }
              : item
          ),
        }));
      },

      // Empty the entire cart
      clearCart: () => {
        const hadItems = get().items.length > 0;

        set({ items: [] });

        if (hadItems) {
          showNotification({
            kind: "success",
            title: "سبد خرید خالی شد",
          });
        }
      },
    }),

    {
      name: "kalinoo-guest-cart",
    }
  )
);