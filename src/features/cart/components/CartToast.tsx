import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, X } from "lucide-react";

import {
  subscribeToCartAdded,
  type CartToastProduct,
} from "@/features/cart/utils/cartToastEvents";

type ToastState = {
  product: CartToastProduct;
  id: number;
};

export default function CartToast() {
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastId = useRef(0);

  useEffect(() => {
    const unsubscribe = subscribeToCartAdded((product) => {
      toastId.current += 1;

      setToast({
        product,
        id: toastId.current,
      });
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!toast) return;

    const timeout = window.setTimeout(() => {
      setToast(null);
    }, 3000);

    return () => window.clearTimeout(timeout);
  }, [toast]);

  if (!toast) return null;

  return (
    <div
      dir="rtl"
      role="status"
      aria-live="polite"
      className="
        fixed bottom-24 right-4 z-[100]
        flex w-[calc(100%-32px)] max-w-sm
        items-center gap-3
        rounded-2xl border border-zinc-100
        bg-white p-4 shadow-xl
        animate-in slide-in-from-bottom-3 fade-in duration-200
        sm:bottom-6
      "
    >
      {/* Product image */}
      <img
        src={toast.product.thumbnail}
        alt={toast.product.title}
        className="h-14 w-14 shrink-0 rounded-xl bg-zinc-50 object-contain"
      />

      {/* Message */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5 text-sm font-bold text-green-600">
          <CheckCircle2 size={17} />
          <span>به سبد خرید اضافه شد</span>
        </div>

        <p className="mt-1 line-clamp-1 text-xs text-zinc-600">
          {toast.product.title}
        </p>

        <Link
          to="/checkout/cart"
          className="mt-2 inline-block text-xs font-bold text-[#2457D6] hover:underline"
        >
          مشاهده سبد خرید
        </Link>
      </div>

      {/* Close */}
      <button
        type="button"
        aria-label="بستن اعلان"
        onClick={() => setToast(null)}
        className="self-start rounded-lg p-1 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-700"
      >
        <X size={18} />
      </button>
    </div>
  );
}