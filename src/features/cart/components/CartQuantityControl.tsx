import { useState } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";

import { useCartStore } from "@/features/cart/store/cartStore";

type CartQuantityControlProps = {
  productId: number;
  quantity: number;
};

export default function CartQuantitybtn({
  productId,
  quantity,
}: CartQuantityControlProps) {
  const updateQuantity = useCartStore(
    (state) => state.updateQuantity
  );

  const removeItem = useCartStore(
    (state) => state.removeItem
  );

  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  function handleDecrease() {
    if (quantity <= 1) {
      setIsConfirmOpen(true);
      return;
    }

    updateQuantity(productId, quantity - 1);
  }

  function handleIncrease() {
    updateQuantity(productId, quantity + 1);
  }

  function handleConfirmRemove() {
    removeItem(productId);
    setIsConfirmOpen(false);
  }

  return (
    <>
      <div className="flex items-center gap-3">
        <div className="
          flex w-full items-center justify-between
          rounded-[8px] border border-blue-200
          bg-white p-2
        ">
          <button
            type="button"
            onClick={handleDecrease}
            aria-label={quantity === 1 ? "حذف محصول" : "کاهش تعداد"}
            className="
              flex h-9 w-9 items-center justify-center
              rounded-lg text-zinc-600 transition
              hover:text-red-600
            "
          >
            {quantity === 1 ? (
              <Trash2 size={18} />
            ) : (
              <Minus size={18} />
            )}
          </button>

          <span className="text-lg font-bold text-zinc-800">
            {quantity.toLocaleString("fa-IR")}
          </span>

          <button
            type="button"
            onClick={handleIncrease}
            aria-label="افزایش تعداد"
            className="
              flex h-9 w-9 items-center justify-center
              text-gray-700 transition hover:text-gray-900
            "
          >
            <Plus size={18} />
          </button>
        </div>
      </div>

      {/* Delete Confirmation */}
      {isConfirmOpen && (
        <div
          dir="rtl"
          className="
            fixed inset-0 z-[300]
            flex items-center justify-center
            bg-black/40 p-4 backdrop-blur-[2px]
          "
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setIsConfirmOpen(false);
            }
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-dialog-title"
            aria-describedby="delete-dialog-description"
            className="
              w-full max-w-sm rounded-2xl
              bg-white p-5 shadow-2xl
            "
          >
            <div className="
              mb-4 flex h-12 w-12 items-center
              justify-center rounded-full bg-rose-50
              text-rose-600
            ">
              <Trash2 size={23} />
            </div>

            <h3
              id="delete-dialog-title"
              className="text-base font-bold text-zinc-900"
            >
              حذف محصول از سبد خرید؟
            </h3>

            <p
              id="delete-dialog-description"
              className="mt-2 text-sm leading-7 text-zinc-500"
            >
              آیا مطمئن هستید که می‌خواهید این محصول را
              به طور کامل از سبد خرید حذف کنید؟
            </p>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setIsConfirmOpen(false)}
                className="
                  flex-1 rounded-xl border
                  border-zinc-200 bg-white
                  py-3 text-sm font-semibold
                  text-zinc-700 transition
                  hover:bg-zinc-50
                "
              >
                انصراف
              </button>

              <button
                type="button"
                onClick={handleConfirmRemove}
                className="
                  flex-1 rounded-xl bg-rose-600
                  py-3 text-sm font-semibold
                  text-white transition
                  hover:bg-rose-700
                "
              >
                بله، حذف شود
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}