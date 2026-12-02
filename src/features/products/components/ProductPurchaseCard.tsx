
import CartQuantityControl from "@/features/cart/components/CartQuantityControl";

type ProductPurchaseCardProps = {
  productId: number;
  warrantyInformation: string | null | undefined;
  shippingInformation: string | null | undefined;
  price: number | string | null | undefined;
  finalPrice: number;
  discountPercentage: number;
  cartItem: { quantity: number } | undefined;
  onAddToCart: () => void;
};

export default function ProductPurchaseCard({
  productId,
  warrantyInformation,
  shippingInformation,
  price,
  finalPrice,
  discountPercentage,
  cartItem,
  onAddToCart,
}: ProductPurchaseCardProps) {
  return (
    <div
      className="
        z-10 order-3 hidden w-full flex-col
        rounded-xl border border-zinc-200
        p-5 sm:flex sm:w-64
      "
    >


      <div className="mb-4 border-b border-zinc-200 pb-4">
        <span className="text-sm text-zinc-500">
          گارانتی
        </span>

        <div className="mt-1 text-sm font-medium text-zinc-800">
          {warrantyInformation || "اطلاعاتی ثبت نشده"}
        </div>
      </div>


      <div className="mb-6">
        <span className="text-sm text-zinc-500">
          ارسال
        </span>

        <div className="mt-1 text-sm font-medium text-zinc-800">
          {shippingInformation || "اطلاعاتی ثبت نشده"}
        </div>
      </div>


      <div className="mt-auto border-t border-zinc-200 pt-5">

        <div className="mb-4 flex flex-col gap-2">

  
          {discountPercentage > 0 && (
            <div className="flex items-center gap-2">

              <span className="rounded-full bg-rose-100 px-2.5 py-1 text-xs font-bold text-rose-600">
                {discountPercentage}% تخفیف
              </span>

              <span className="text-sm text-zinc-400 line-through">
                {Number(price ?? 0).toLocaleString("fa-IR")}
              </span>

            </div>
          )}

     
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-extrabold tracking-tight text-zinc-900">
              {finalPrice.toLocaleString("fa-IR")}
            </span>

            <span className="text-xs font-medium text-zinc-500">
              تومان
            </span>
          </div>

        </div>


        {cartItem ? (
          <CartQuantityControl
            productId={productId}
            quantity={cartItem.quantity}
          />
        ) : (
          <button
            type="button"
            onClick={onAddToCart}
            className="
              w-full rounded-xl
              bg-[#2457D6] py-3
              text-sm font-bold text-white
              transition hover:bg-[#173B8F]
            "
          >
            افزودن به سبد خرید
          </button>
        )}

      </div>
    </div>
  );
}
