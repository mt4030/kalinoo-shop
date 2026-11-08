import { ArrowRight, ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";

import ProductFavoriteButton from "@/features/favorites/components/ProductFavoriteButton";
import { useCartStore } from "@/features/cart/store/cartStore";

type ProductTopBarProps = {
  productId: number;
};

export default function ProductTopBar({
  productId,
}: ProductTopBarProps) {
  const navigate = useNavigate();

  // Get cart items from Zustand
  const items = useCartStore((state) => state.items);

  // Check whether the cart has at least one product
  const hasCartItems = items.length > 0;

  function handleBack() {
    navigate(-1);
  }

  return (
    <div className="
      fixed left-0 right-0 top-0 z-50
      border-b border-zinc-200 bg-white
      sm:hidden
    ">
      <div className="
        mx-auto flex h-14 max-w-7xl
        items-center justify-between px-4
      ">

        {/* Product Actions */}
        <div className="flex items-center gap-2">

          {/* Cart */}
          <button
            type="button"
            onClick={() => navigate("/checkout/cart")}
            className="
              relative flex h-10 w-10
              items-center justify-center
              rounded-xl text-zinc-700
              transition hover:bg-zinc-100
            "
            aria-label={
              hasCartItems
                ? "سبد خرید، دارای محصول"
                : "سبد خرید خالی است"
            }
          >
            <ShoppingCart size={22} />

            {/* Red notification dot */}
            {hasCartItems && (
              <span
                className="
                  absolute right-1 top-1
                  h-2.5 w-2.5
                  rounded-full
                  border-2 border-white
                  bg-red-600
                "
              />
            )}
          </button>

          {/* Favorites */}
          <ProductFavoriteButton productId={productId} />

        </div>

        {/* Page Title */}
        <p className="text-sm font-medium text-zinc-800">
          جزئیات کالا
        </p>

        {/* Back Button */}
        <button
          type="button"
          onClick={handleBack}
          className="
            flex h-10 w-10 items-center
            justify-center rounded-xl
            text-zinc-700 transition
            hover:bg-zinc-100
          "
          aria-label="بازگشت"
        >
          <ArrowRight size={22} />
        </button>

      </div>
    </div>
  );
}