
import { useParams } from "react-router-dom";

import { useCartStore } from "@/features/cart/store/cartStore";

import MobileProductPurchaseBar from "@/features/products/components/MobileProductPurchaseBar";
import ProductGallery from "@/features/products/components/ProductGallery";
import ProductTopBar from "@/features/products/components/ProductTop";

import ProductInfo from "@/features/products/components/ProductInfo";
import ProductPurchaseCard from "@/features/products/components/ProductPurchaseCard";
import ProductDetails from "@/features/products/components/ProductDetails";

import { useProduct } from "@/features/products/hooks/useProduct";

import { useTrackRecentlyViewed } from "@/features/history/hooks/useTrackRecentlyViewed";
import Reviewsection from "@/features/reviews/components/ReviewSection";

export default function ProductPage() {
  const { id } = useParams();

  const productId = Number(id);

  // Fetch product
  const {
    data,
    isPending,
    isError,
    error,
  } = useProduct(productId);

  // Track recently viewed product
  useTrackRecentlyViewed(data?.id);

  // Zustand cart
  const addItem = useCartStore((state) => state.addItem);

  // Find current product in cart
  const cartItem = useCartStore((state) =>
    state.items.find(
      (item) => item.productId === data?.id
    )
  );

  // Validate URL parameter
  if (!id || !Number.isInteger(productId) || productId <= 0) {
    return (
      <p className="p-6 text-center text-red-600">
        شناسه محصول معتبر نیست.
      </p>
    );
  }


if (isPending) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 p-6">
      <div className="flex items-center gap-2">
        {[0, 1, 2].map((dot) => (
          <span
            key={dot}
            className="h-2.5 w-2.5 animate-bounce rounded-full bg-[#2457D6]"
            style={{ animationDelay: `${dot * 0.15}s` }}
          />
        ))}
      </div>

      <p className="text-sm font-medium text-[#173B8F]">
        در حال بارگذاری محصول...
      </p>
    </div>
  );
}


if (isError) {
  return (
    <div className="mx-auto my-6 max-w-md rounded-xl border border-red-100 bg-red-50 p-5 text-center">
      <p className="text-sm font-medium text-red-600">
        {error.message}
      </p>
    </div>
  );
}

  // Product not found
  if (!data) {
    return (
      <p className="p-6 text-center text-zinc-500">
        محصول پیدا نشد.
      </p>
    );
  }

  // Calculate discounted price
  const discountPercentage = Number(
    data.discount_percentage ?? 0
  );

  const finalPrice =
    Number(data.price ?? 0) *
    (1 - discountPercentage / 100);

  return (
    <div className="mx-auto w-full max-w-360 flex-1 px-4 md:px-6 lg:px-8">

      {/* Mobile product top bar */}
      <ProductTopBar productId={data.id} />

      {/* Mobile purchase bar */}
      <MobileProductPurchaseBar
        data={data}
        finalPrice={finalPrice}
        cartItem={cartItem}
        productId={data.id}
        addItem={addItem}
      />


      <div
        className="
          mt-10 flex flex-col gap-8
          rounded-xl border border-zinc-200
          bg-white p-6 text-right
          sm:flex-row
        "
      >


        <div className="order-1 sm:order-1">
          <ProductGallery images={data.images ?? []} />
        </div>


        <ProductInfo
          brand={data.brand}
          title={data.title}
          rating={data.rating}
          productId={data.id}
        />

  
        <ProductPurchaseCard
          productId={data.id}
          warrantyInformation={data.warranty_information}
          shippingInformation={data.shipping_information}
          price={data.price}
          finalPrice={finalPrice}
          discountPercentage={discountPercentage}
          cartItem={cartItem}
          onAddToCart={() => addItem(data)}
        />

      </div>

   <div className="flex flex-col gap-5">
 <ProductDetails
        description={data.description}
        weight={data.weight} 
        dimensions={data.dimensions} 
        
      />


      <Reviewsection />
  

   </div>
     
     

    </div>
  );
}
