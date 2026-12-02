import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useCartStore } from "@/features/cart/store/cartStore";
import CartQuantitybtn from "./cartbtn";

type CartLinkProps = {
  variant?: "header" | "mobile";
};

function formatPrice(price: number) {
  return Math.round(price).toLocaleString("fa-IR");
}

export default function CartLink({
  variant = "header",
}: CartLinkProps) {
  const items = useCartStore((state) => state.items);
const location = useLocation();

const isCartPage = location.pathname.startsWith("/checkout/cart");
  const isMobile = variant === "mobile";

  const totalQuantity = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = items.reduce(
    (total, item) =>
      total +
      item.price *
        (1 - item.discount_percentage / 100) *
        item.quantity,
    0
  );

  return (
    <div
      dir="rtl"
      className={isMobile ? "relative" : "group relative"}
    >
      {/* Cart Icon */}
      <Link
        to="/checkout/cart"
        aria-label={`سبد خرید، ${totalQuantity} کالا`}
        className={
          isMobile
            ? "relative flex min-w-16 flex-col items-center gap-1 text-zinc-600 transition hover:text-[#2457D6]"
            : `
              relative flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-[12px] border border-[#DBEAFE]
              bg-[#EFF6FF] text-[#2457D6]
              transition-colors duration-200
              hover:border-[#2457D6]
              hover:bg-[#DBEAFE]
              hover:text-[#173B8F]
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-[#2457D6]
              focus-visible:ring-offset-2
              sm:h-11 sm:w-11
            `
        }
      >
        <ShoppingCart size={isMobile ? 22 : 20} />

        {isMobile && (
          <span className="text-xs font-medium">
            سبد خرید
          </span>
        )}

        {/* Red notification dot */}
        {items.length > 0 && (
          <span
            className="
              absolute -right-0.5 -top-0.5
              h-2.5 w-2.5 rounded-full
              border-2 border-white bg-rose-600
            "
          />
        )}
      </Link>

      {/* Desktop Cart Preview */}
      {!isMobile && !isCartPage && (
        <div
          className="
            invisible pointer-events-none
            absolute left-0 top-full z-[60]
            w-[420px] max-w-[calc(100vw-24px)]
            pt-3 translate-y-2 opacity-0
            transition-all duration-200
            group-hover:visible group-hover:pointer-events-auto
            group-hover:translate-y-0 group-hover:opacity-100
            group-focus-within:visible
            group-focus-within:pointer-events-auto
            group-focus-within:translate-y-0
            group-focus-within:opacity-100
          "
        >
          <div className="rounded-2xl border border-zinc-100 bg-white p-4 shadow-xl">

            {/* Header */}
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-bold text-zinc-900">
                خلاصه سبد خرید شما
              </h3>

              <span className="text-xs text-zinc-500">
                {totalQuantity.toLocaleString("fa-IR")} کالا
              </span>
            </div>

            {/* Empty Cart */}
            {items.length === 0 ? (
              <div className="py-8 text-center text-sm text-zinc-500">
                سبد خرید شما خالی است.
              </div>
            ) : (
              <>
                {/* Products */}
                <div className="max-h-72 space-y-4 overflow-y-auto">
                  {items.map((item) => {
                    const finalPrice =
                      item.price *
                      (1 - item.discount_percentage / 100);

                    return (
                      <div
                        key={item.productId}
                        className="
                          flex items-center gap-3
                          border-b border-zinc-100
                          pb-4 last:border-0 last:pb-0
                        "
                      >
                        {/* Product Image */}
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          className="
                            h-16 w-16 shrink-0
                            rounded-xl bg-zinc-50
                            object-contain
                          "
                        />

                        {/* Product Details */}
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-2 text-sm font-medium text-zinc-800">
                            {item.title}
                          </p>

                          <div className="mt-1 flex flex-wrap items-center gap-2">
                            {item.discount_percentage > 0 && (
                              <span className="text-xs text-zinc-400 line-through">
                                {formatPrice(item.price)}
                              </span>
                            )}

                            <span className="text-sm font-bold text-zinc-900">
                              {formatPrice(finalPrice)} تومان
                            </span>
                          </div>

                          {/* Reuse existing quantity component */}
                          <div className="mt-2 max-w-36">
                            <CartQuantitybtn
                              productId={item.productId}
                              quantity={item.quantity}
                            />
                          </div>
                        </div>

                        {/* Discount */}
                        {item.discount_percentage > 0 && (
                          <span className="
                            shrink-0 self-start
                            rounded-full bg-rose-50
                            px-2 py-1 text-xs font-bold
                            text-rose-600
                          ">
                            ٪{item.discount_percentage}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Total */}
                <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-4">
                  <span className="text-sm font-medium text-zinc-600">
                    مبلغ قابل پرداخت
                  </span>

                  <span className="text-base font-bold text-zinc-900">
                    {formatPrice(totalPrice)} تومان
                  </span>
                </div>

                {/* Checkout */}
                <Link
                  to="/checkout/cart"
                  className="
                    mt-4 flex h-12 items-center
                    justify-center rounded-xl
                    bg-rose-600 text-sm font-bold
                    text-white transition hover:bg-rose-700
                  "
                >
                  ثبت سفارش
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}