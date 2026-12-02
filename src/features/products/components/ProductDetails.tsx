
type ProductDetailsProps = {
  description: unknown;
  weight: unknown;
  dimensions?: {
    width?: unknown;
    height?: unknown;
    depth?: unknown;
  } | null;
};

export default function ProductDetails({
  description,
  weight,
  dimensions,
}: ProductDetailsProps) {
  const formatValue = (value: unknown) => {
    if (value === null || value === undefined || value === "") {
      return "ثبت نشده";
    }

    return String(value);
  };

  return (
    <div className="mt-10 space-y-8 text-right">

      {/* Description */}
      <section>
        <h2 className="mb-3 text-lg font-bold text-zinc-900">
          معرفی محصول
        </h2>

        <p className="text-sm leading-8 text-zinc-600">
          {formatValue(description)}
        </p>
      </section>


      <section>
        <h2 className="mb-4 text-lg font-bold text-zinc-900">
          ویژگی‌های محصول
        </h2>

        <div className="grid grid-cols-3 gap-3">

    
          <div className="col-span-3 rounded-xl bg-zinc-100 p-4">
            <span className="mb-2 block text-xs font-medium text-zinc-500">
              وزن محصول
            </span>

            <span className="text-base font-bold text-zinc-800">
              {formatValue(weight)}
            </span>
          </div>

      
          <div className="rounded-xl bg-zinc-100 p-3">
            <span className="mb-2 block text-xs text-zinc-500">
              عرض
            </span>

            <span className="text-sm font-bold text-zinc-800">
              {formatValue(dimensions?.width)}
            </span>
          </div>

       
          <div className="rounded-xl bg-zinc-100 p-3">
            <span className="mb-2 block text-xs text-zinc-500">
              ارتفاع
            </span>

            <span className="text-sm font-bold text-zinc-800">
              {formatValue(dimensions?.height)}
            </span>
          </div>

     
          <div className="rounded-xl bg-zinc-100 p-3">
            <span className="mb-2 block text-xs text-zinc-500">
              عمق
            </span>

            <span className="text-sm font-bold text-zinc-800">
              {formatValue(dimensions?.depth)}
            </span>
          </div>

        </div>
      </section>

    </div>
  );
}
