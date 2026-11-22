import type { FormEvent } from "react";
import { CreditCard } from "lucide-react";

export type ShippingForm = {
  fullName: string;
  phone: string;
  city: string;
  postalCode: string;
  address: string;
};

type Props = {
  form: ShippingForm;
  updateField: (field: keyof ShippingForm, value: string) => void;
  errorMessage: string;
  submitting: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

const inputClassName = `
  h-11 w-full rounded-lg border border-zinc-200
  bg-white px-3 text-sm text-zinc-800 outline-none
  transition placeholder:text-zinc-400
  focus:border-[#2457D6] focus:ring-2 focus:ring-[#DBEAFE]
`;

export default function PaymentShippingForm({
  form,
  updateField,
  errorMessage,
  submitting,
  onSubmit,
}: Props) {
  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-5 sm:p-7">
      <h2 className="text-base font-bold text-[#172554]">
        اطلاعات گیرنده و آدرس
      </h2>

      <form onSubmit={onSubmit} className="mt-6 space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className="mb-2 block text-sm font-medium text-zinc-700">
              نام و نام خانوادگی
            </label>
            <input
              id="fullName"
              required
              maxLength={120}
              autoComplete="name"
              value={form.fullName}
              onChange={(event) => updateField("fullName", event.target.value)}
              placeholder="نام گیرنده"
              className={inputClassName}
            />
          </div>

          <div>
            <label htmlFor="phone" className="mb-2 block text-sm font-medium text-zinc-700">
              شماره تماس
            </label>
            <input
              id="phone"
              required
              maxLength={40}
              autoComplete="tel"
              type="tel"
              value={form.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              placeholder="شماره تماس گیرنده"
              className={inputClassName}
            />
          </div>

          <div>
            <label htmlFor="city" className="mb-2 block text-sm font-medium text-zinc-700">
              شهر
            </label>
            <input
              id="city"
              required
              maxLength={100}
              autoComplete="address-level2"
              value={form.city}
              onChange={(event) => updateField("city", event.target.value)}
              placeholder="شهر"
              className={inputClassName}
            />
          </div>

          <div>
            <label htmlFor="postalCode" className="mb-2 block text-sm font-medium text-zinc-700">
              کد پستی
            </label>
            <input
              id="postalCode"
              maxLength={30}
              autoComplete="postal-code"
              value={form.postalCode}
              onChange={(event) => updateField("postalCode", event.target.value)}
              placeholder="کد پستی (اختیاری)"
              className={inputClassName}
            />
          </div>
        </div>

        <div>
          <label htmlFor="address" className="mb-2 block text-sm font-medium text-zinc-700">
            آدرس کامل
          </label>
          <textarea
            id="address"
            required
            maxLength={500}
            rows={4}
            autoComplete="street-address"
            value={form.address}
            onChange={(event) => updateField("address", event.target.value)}
            placeholder="استان، خیابان، کوچه، پلاک و واحد..."
            className="
              w-full resize-y rounded-lg border border-zinc-200
              bg-white p-3 text-sm text-zinc-800 outline-none
              placeholder:text-zinc-400 focus:border-[#2457D6]
              focus:ring-2 focus:ring-[#DBEAFE]
            "
          />
        </div>

        {errorMessage && (
          <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm leading-6 text-red-700">
            {errorMessage}
          </div>
        )}

        <div className="rounded-lg bg-[#EFF6FF] p-4 text-xs leading-6 text-[#173B8F]">
          این پروژه از درگاه بانکی واقعی استفاده نمی‌کند.
          با فشردن دکمه ثبت سفارش، فقط یک پرداخت آزمایشی در دیتابیس ثبت می‌شود.
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="
            flex h-12 w-full items-center justify-center gap-2
            rounded-lg bg-[#2457D6] text-sm font-bold text-white
            transition hover:bg-[#173B8F]
            disabled:cursor-not-allowed disabled:opacity-60
          "
        >
          <CreditCard size={18} />
          {submitting ? "در حال ثبت سفارش..." : "پرداخت آزمایشی و ثبت سفارش"}
        </button>
      </form>
    </section>
  );
}
