import CartQuantityControl from "@/features/cart/components/CartQuantityControl";
import { ShoppingCart } from "lucide-react";

import type { MobileProductPurchaseBarBaseProps } from "@/types";
import { useCartStore } from "@/features/cart/store/cartStore";
import { Link } from "react-router-dom";

type MobileProductPurchaseBarProps =
  MobileProductPurchaseBarBaseProps & {
    addItem: ReturnType<typeof useCartStore.getState>["addItem"];
  };

export default function MobileProductPurchaseBar({
  data,
  finalPrice,
  cartItem,
  productId,
  addItem,
}: MobileProductPurchaseBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-zinc-200 bg-white p-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] sm:hidden">
      <div className="flex items-center gap-3">
        {/* Price: 1/2 */}
        <div className="flex w-1/2 min-w-0 flex-col gap-1">
          {data.discount_percentage > 0 && (
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[11px] font-bold text-rose-600">
                {data.discount_percentage}% تخفیف
              </span>

              <span className="text-xs text-zinc-400 line-through">
                {data.price.toLocaleString()}
              </span>
            </div>
          )}

          <div className="flex items-baseline gap-1">
            <span className="text-lg font-extrabold tracking-tight text-zinc-900">
              {Number(finalPrice).toLocaleString()}
            </span>
            <span className="text-xs font-medium text-zinc-500">
              تومان
            </span>
          </div>
        </div>

        {/* Cart: 1/2 */}
        <div className="w-1/2 min-w-0">
          {cartItem ? (
            <div className="flex items-center gap-2">
              {/* Quantity controls: 2/3 */}
              <div className="w-2/3 min-w-0">
                <CartQuantityControl
                  productId={productId}
                  quantity={cartItem.quantity}
                />
              </div>

              {/* Cart icon: 1/3 */}
              <div className="flex w-1/3 shrink-0 items-center justify-center rounded-xl bg-blue-100 py-3 text-[#2457D6]">
              <Link to={'/checkout/cart'}>  <ShoppingCart size={23} strokeWidth={2} />
              </Link></div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => addItem(data)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2457D6] px-3 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#173B8F] active:scale-[0.98]"
            >
              <Link to={'/checkout/cart'}>
              <ShoppingCart size={19} /></Link>
              افزودن به سبد خرید
            </button>
          )}
        </div>
      </div>
    </div>
  );
}