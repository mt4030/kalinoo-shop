import { useEffect, useState, type FormEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { supabase } from "@/lib/supabase";
import { useCartStore } from "@/features/cart/store/cartStore";
import type { ShippingForm } from "@/features/checkout/components/PaymentShippingForm";
import type { OrderResult } from "@/features/checkout/components/PaymentSuccess";
import PaymentSuccess from "@/features/checkout/components/PaymentSuccess";
import PaymentShippingForm from "@/features/checkout/components/PaymentShippingForm";
import PaymentOrderSummary from "@/features/checkout/components/PaymentOrderSummary";



type ShippingMethod = "standard" | "express";

const shippingOptions: Record<
  ShippingMethod,
  { label: string; price: number }
> = {
  standard: { label: "ارسال استاندارد", price: 5.99 },
  express: { label: "ارسال سریع", price: 12.99 },
};

const initialForm: ShippingForm = {
  fullName: "",
  phone: "",
  city: "",
  postalCode: "",
  address: "",
};

function getErrorMessage(error: unknown) {
  const message =
    typeof error === "object" && error !== null && "message" in error
      ? String(error.message)
      : "";

  if (message.includes("Authentication required")) {
    return "برای ثبت سفارش باید وارد حساب کاربری خود شوید.";
  }
  if (message.includes("Cart is empty")) {
    return "سبد خرید شما خالی است.";
  }
  if (message.includes("Insufficient stock")) {
    return "موجودی یکی از محصولات برای تعداد انتخاب‌شده کافی نیست. سبد خرید خود را بررسی کنید.";
  }
  if (message.includes("no longer exist")) {
    return "یکی از محصولات دیگر در فروشگاه موجود نیست.";
  }
  if (message.includes("Invalid shipping method")) {
    return "روش ارسال انتخاب‌شده معتبر نیست. دوباره به سبد خرید برگردید.";
  }

  return "ثبت سفارش با مشکل مواجه شد. لطفاً دوباره تلاش کنید.";
}

export default function Payment() {
  const [form, setForm] = useState<ShippingForm>(initialForm);
  const [authLoading, setAuthLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [order, setOrder] = useState<OrderResult | null>(null);

  const location = useLocation();
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);

  const locationState = location.state as
    | { shippingMethod?: string }
    | null;

  const shippingMethod: ShippingMethod =
    locationState?.shippingMethod === "express" ? "express" : "standard";

  const selectedShipping = shippingOptions[shippingMethod];

  useEffect(() => {
    let mounted = true;

    const checkAuthentication = async () => {
      const { data, error } = await supabase.auth.getUser();

      if (!mounted) return;

      setIsAuthenticated(!error && Boolean(data.user));
      setAuthLoading(false);
    };

    void checkAuthentication();

    return () => {
      mounted = false;
    };
  }, []);

  // Display estimate only. The database calculates the actual order total.
  const subtotal = items.reduce((sum, item) => {
    const price = Number(item.price);
    const discount = Number(item.discount_percentage) || 0;
    return sum + price * (1 - discount / 100) * item.quantity;
  }, 0);

  const estimatedTotal = subtotal + selectedShipping.price;

  const updateField = (field: keyof ShippingForm, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isAuthenticated || submitting || items.length === 0) return;

    setSubmitting(true);
    setErrorMessage("");

    try {
      const { data, error } = await supabase.rpc("create_order", {
        p_shipping_full_name: form.fullName.trim(),
        p_shipping_phone: form.phone.trim(),
        p_shipping_address: form.address.trim(),
        p_shipping_city: form.city.trim(),
        p_shipping_postal_code: form.postalCode.trim(),
        p_shipping_method: shippingMethod,
      });

      if (error) throw error;

      const result = data as unknown as OrderResult[] | OrderResult | null;
      const createdOrder = Array.isArray(result) ? result[0] : result;

      if (!createdOrder) {
        throw new Error("Order response was empty");
      }

      // The RPC already deleted the database cart.
      // Clear local cart only after successful order creation.
      clearCart();

      setOrder({
        ...createdOrder,
        total: Number(createdOrder.total),
      });
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading) {
    return (
      <main dir="rtl" className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-sm text-zinc-500">در حال بررسی حساب کاربری...</p>
      </main>
    );
  }

  if (!isAuthenticated) {
    return (
      <main dir="rtl" className="mx-auto max-w-3xl px-4 py-16">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center">
          <h1 className="text-lg font-bold text-zinc-900">ورود به حساب کاربری</h1>
          <p className="mt-3 text-sm leading-7 text-zinc-600">
            برای ثبت سفارش باید با حساب کاربری واقعی خود وارد شوید.
            سفارش‌گذاری با حساب مهمان یا حالت دمو امکان‌پذیر نیست.
          </p>
          <Link
            to="/checkout/cart"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#2457D6]"
          >
            <ArrowRight size={16} />
            بازگشت به سبد خرید
          </Link>
        </div>
      </main>
    );
  }

  if (order) {
    return <PaymentSuccess order={order} />;
  }

  if (items.length === 0) {
    return (
      <main dir="rtl" className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-lg font-bold text-zinc-900">سبد خرید شما خالی است</h1>
        <Link to="/checkout/cart" className="mt-4 inline-block text-sm font-semibold text-[#2457D6]">
          بازگشت به سبد خرید
        </Link>
      </main>
    );
  }

  return (
    <main
      dir="rtl"
      className="mx-auto min-h-dvh w-full max-w-screen-xl px-4 py-7 sm:px-6"
    >
      <div className="mb-7">
        <Link
          to="/checkout/cart"
          className="inline-flex items-center gap-2 text-sm text-[#2457D6] hover:text-[#173B8F]"
        >
          <ArrowRight size={16} />
          بازگشت به سبد خرید
        </Link>

        <h1 className="mt-5 text-xl font-bold text-[#172554]">تکمیل سفارش</h1>
        <p className="mt-2 text-sm text-zinc-500">
          اطلاعات ارسال را وارد کنید و سفارش آزمایشی خود را ثبت کنید.
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <PaymentShippingForm
          form={form}
          updateField={updateField}
          errorMessage={errorMessage}
          submitting={submitting}
          onSubmit={handleSubmit}
        />

        <PaymentOrderSummary
          items={items}
          subtotal={subtotal}
          selectedShipping={selectedShipping}
          estimatedTotal={estimatedTotal}
        />
      </div>
    </main>
  );
}
