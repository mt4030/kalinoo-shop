import { ShieldCheck } from "lucide-react";
import type { CartItem } from "@/features/cart/store/cartStore";

type ShippingOption = {
  label: string;
  price: number;
};

type Props = {
  items: CartItem[];
  subtotal: number;
  selectedShipping: ShippingOption;
  estimatedTotal: number;
};

const formatPrice = (price: number) =>
  `$${price.toLocaleString("fa-IR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export default function PaymentOrderSummary({
  items,
  subtotal,
  selectedShipping,
  estimatedTotal,
}: Props) {
  return (
    <aside className="rounded-xl border border-zinc-200 bg-white p-5 lg:sticky lg:top-24">
      <h2 className="text-base font-bold text-[#172554]">
        خلاصه سفارش
      </h2>

      <div className="mt-5 max-h-64 space-y-4 overflow-y-auto">
        {items.map((item) => {
          const finalPrice =
            item.price * (1 - item.discount_percentage / 100);

          return (
            <div key={item.productId} className="flex items-center gap-3">
              <img
                src={item.thumbnail}
                alt={item.title}
                className="h-14 w-14 shrink-0 rounded-lg bg-zinc-50 object-contain"
              />

              <div className="min-w-0 flex-1">
                <p className="line-clamp-2 text-xs font-medium text-zinc-700">
                  {item.title}
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  تعداد: {item.quantity.toLocaleString("fa-IR")}
                </p>
              </div>

              <span className="shrink-0 text-xs font-bold text-zinc-800">
                {formatPrice(finalPrice * item.quantity)}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-5 space-y-4 border-t border-zinc-100 pt-5 text-sm">
        <div className="flex justify-between gap-3">
          <span className="text-zinc-500">قیمت کالاها</span>
          <span className="font-medium text-zinc-800">{formatPrice(subtotal)}</span>
        </div>

        <div className="flex justify-between gap-3">
          <span className="text-zinc-500">{selectedShipping.label}</span>
          <span className="font-medium text-zinc-800">{formatPrice(selectedShipping.price)}</span>
        </div>

        <div className="flex justify-between gap-3 border-t border-dashed border-zinc-200 pt-4">
          <span className="font-bold text-[#172554]">مبلغ تخمینی قابل پرداخت</span>
          <span className="text-base font-bold text-[#2457D6]">
            {formatPrice(estimatedTotal)}
          </span>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2 text-xs leading-5 text-zinc-500">
        <ShieldCheck size={17} className="shrink-0 text-[#2457D6]" />
        مبلغ نهایی توسط دیتابیس و بر اساس قیمت فعلی محصولات محاسبه می‌شود.
      </div>
    </aside>
  );
}
