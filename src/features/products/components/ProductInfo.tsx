
import ProductFavoriteButton from "@/features/favorites/components/ProductFavoriteButton";

type ProductInfoProps = {
  brand: string | null | undefined;
  title: string;
  rating: number | string | null | undefined;
  productId: number;
};

export default function ProductInfo({
  brand,
  title,
  rating,
  productId,
}: ProductInfoProps) {
  return (
    <div className="order-2 flex flex-1 flex-col justify-start pt-3 text-right sm:order-2">

  
      <div className="mb-3 text-sm font-medium text-[#172554]">
        {brand}
      </div>


      <div className="mb-5 flex items-start justify-between gap-3">
        <h1 className="text-lg font-bold leading-relaxed text-zinc-900 sm:text-xl">
          {title}
        </h1>

   
        <div className="hidden shrink-0 sm:block">
          <ProductFavoriteButton productId={productId} />
        </div>
      </div>

      <div className="pb-5">
        <span className="me-5 px-3 py-1 text-sm font-bold text-gray-700">
          امتیاز خریداران
        </span>

        <span className="rounded-xl bg-yellow-50 px-3 py-1 text-sm font-bold text-yellow-700">
          {rating ?? "بدون امتیاز"} از ۵
        </span>
      </div>

    </div>
  );
}
