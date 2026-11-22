import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";

export type OrderResult = {
  order_id: number;
  order_number: string;
  total: number | string;
};

type Props = {
  order: OrderResult;
};

const formatPrice = (price: number) =>
  `$${price.toLocaleString("fa-IR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export default function PaymentSuccess({ order }: Props) {
  return (
    <main dir="rtl" className="mx-auto min-h-dvh w-full max-w-3xl px-4 py-12">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 text-center shadow-sm sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
          <CheckCircle2 size={36} className="text-emerald-600" />
        </div>

        <h1 className="mt-5 text-xl font-bold text-zinc-900">
          سفارش شما با موفقیت ثبت شد
        </h1>

        <p className="mt-3 text-sm leading-7 text-zinc-500">
          پرداخت این پروژه آزمایشی است و هیچ مبلغ واقعی دریافت نشده است.
        </p>

        <div className="mt-8 space-y-4 rounded-xl bg-zinc-50 p-5 text-sm">
          <div className="flex items-center justify-between gap-4">
            <span className="text-zinc-500">شماره سفارش</span>
            <span className="font-bold text-[#173B8F]" dir="ltr">
              {order.order_number}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-zinc-500">مبلغ سفارش</span>
            <span className="font-bold text-zinc-900">
              {formatPrice(Number(order.total))}
            </span>
          </div>
        </div>

        <Link
          to="/"
          className="
            mt-7 inline-flex h-11 items-center justify-center
            rounded-lg bg-[#2457D6] px-7 text-sm font-bold
            text-white transition hover:bg-[#173B8F]
          "
        >
          بازگشت به فروشگاه
        </Link>
      </div>
    </main>
  );
}
