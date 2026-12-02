import { useProductsByCategory } from "@/features/products/hooks/useProductsByCategory";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../../../../@/components/ui/carousel";

import { categoryCarouselData } from "./categoryCarouselData";

import ProductCard from "@/features/products/components/ProductCard";

type CarouselCategoryProps = {
  category: string;
};

// Automatically derive valid category names.
type CategoryCarouselSlug = keyof typeof categoryCarouselData;

// Validate the category before accessing the object.
function isCategoryCarouselSlug(
  category: string
): category is CategoryCarouselSlug {
  return Object.prototype.hasOwnProperty.call(
    categoryCarouselData,
    category
  );
}

export function CarouselCategory({
  category,
}: CarouselCategoryProps) {

  // Fetch products.
  const {
    data,
    isPending,
    isError,
    error,
  } = useProductsByCategory(category);

  // Check category configuration.
  if (!isCategoryCarouselSlug(category)) {
    return (
      <p className="my-5 text-sm text-zinc-500">
        Category configuration not found: {category}
      </p>
    );
  }

  // TypeScript now knows category is a valid key.
  const categoryData = categoryCarouselData[category];

if (isPending) {
  return (
    <div className="my-8 flex items-center gap-3">
      <div className="flex items-center gap-1.5">
        {[0, 1, 2].map((dot) => (
          <span
            key={dot}
            className="h-2.5 w-2.5 animate-bounce rounded-full bg-[#2457D6]"
            style={{
              animationDelay: `${dot * 0.15}s`,
            }}
          />
        ))}
      </div>

      <p className="text-sm font-medium text-[#173B8F]">
        در حال بارگذاری {categoryData.title}...
      </p>
    </div>
  );
}

if (isError) {
  return (
    <p className="my-5 rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
      {error.message}
    </p>
  );
}

  const products = data ?? [];

  if (products.length === 0) {
    return null;
  }

  return (
    <div className="
      my-8 shadow-sm
      md:border md:border-gray-200 md:p-5
    ">
      <Carousel dir="rtl"
  opts={{
    direction: "rtl",
    align: "start",
  }}
  className="rounded p-1 lg:p-5">

        <h2 className="flex font-bold text-[#172554]">
          {categoryData.title}
        </h2>

    <CarouselContent className="-ms-1 mt-4">
  {products.map((product) => (
    <CarouselItem
      key={product.id}
      className="
        basis-1/2 ps-1
        md:basis-1/4
        lg:basis-1/6
      "
    >
      <div className="p-1">
        <ProductCard product={product} />
      </div>
    </CarouselItem>
  ))}
</CarouselContent>

<CarouselPrevious
  className="
    bottom-100 left-40 hidden
    translate-y-0 rounded
    border-[#173B8F]
    hover:bg-[#DBEAFE]
    hover:text-gray-900
    [&_svg]:rotate-180
    sm:block
  "
/>

<CarouselNext
  className="
    bottom-100 left-30 right-auto
    hidden rounded
    hover:bg-[#DBEAFE]
    hover:text-gray-900
    [&_svg]:rotate-180
    sm:block
  "
/>


      </Carousel>
    </div>
  );
}