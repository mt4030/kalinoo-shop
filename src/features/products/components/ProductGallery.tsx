
import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "../../../../@/components/ui/carousel";
import CarouselDots from "@/components/shared/carousel/CarouselDots";
import NotAvailable from "../../../assets/images/NotAvailable.jpg"; 

type ProductGalleryProps = {
  images: string[];
};

export default function ProductGallery({ images }: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState("");
  const [api, setApi] = useState<CarouselApi>();

  // Main image states
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);


  const [thumbnailStates, setThumbnailStates] = useState<
    Record<number, { loading: boolean; error: boolean }>
  >({});

useEffect(() => {
  const firstImage = images?.[0] ?? "";

  setSelectedImage(firstImage);
  setImageLoading(Boolean(firstImage));
  setImageError(!firstImage);
  setThumbnailStates({});
}, [images]);


  useEffect(() => {
  if (!selectedImage || !imageLoading) return;

  const timeout = setTimeout(() => {
    setImageLoading(false);
    setImageError(true);
  }, 10000);

  return () => clearTimeout(timeout);
}, [selectedImage, imageLoading]);

  return (
    <div className="w-full sm:w-100">
      <div className="hidden h-100 w-full items-center justify-center rounded-[12px] border border-zinc-200 bg-white p-5 sm:flex">
    
        {selectedImage && imageLoading && !imageError && (
          <div className="absolute flex items-center justify-center">
            <div className="h-9 w-9 rounded-full border-[3px] border-[#DBEAFE] border-t-[#2457D6] animate-spin" />
          </div>
        )}

     
        {selectedImage && !imageError ? (
          <img
            src={selectedImage}
            alt="Product"
            className={`h-full w-full object-contain transition-opacity duration-300 ${
              imageLoading ? "opacity-0" : "opacity-100"
            }`}
            onLoad={() => setImageLoading(false)}
            onError={() => {
              setImageLoading(false);
              setImageError(true);
            }}
          />
        ) : (
          <img
            src={NotAvailable}
            alt="تصویر موجود نیست"
            className="h-full w-full object-contain"
          />
        )}
      </div>

      <div className="relative mt-4 sm:px-10">
        <Carousel
          setApi={setApi}
          dir="rtl"
          opts={{
            direction: "rtl",
            align: "start",
          }}
        >
          <CarouselContent className="-ml-2">
            {images.map((image, index) => {
              const thumbnailLoading =
                thumbnailStates[index]?.loading ?? Boolean(image);

              const thumbnailError =
                thumbnailStates[index]?.error ?? !image;

              return (
                <CarouselItem
                  key={`${image}-${index}`}
                  className="basis-full pl-2 sm:basis-1/4"
                  onClick={() => {
                    setSelectedImage(image);
                    setImageLoading(Boolean(image));
                    setImageError(!image);
                  }}
                >
                  <div
                    className={`flex cursor-pointer  items-center justify-center rounded-[12px]  p-2 transition sm:h-20 ${
                      selectedImage === image
                        ? " sm:border-8   border-blue-500/20  "
                        : "border-none sm:border-zinc-200 sm:hover:border-zinc-400"
                    }`}
                  >
                  
                    {image && thumbnailLoading && !thumbnailError && (
                      <div className="absolute flex items-center justify-center">
                        <div className="h-6 w-6 rounded-full border-[3px] border-[#DBEAFE] border-t-[#2457D6] animate-spin" />
                      </div>
                    )}

              
                    {image && !thumbnailError ? (
                      <img
                        src={image}
                        alt="Product"
                        className={`h-full w-full object-contain transition-opacity duration-300 ${
                          thumbnailLoading ? "opacity-0" : "opacity-100"
                        }`}
                        loading="lazy"
                        onLoad={() =>
                          setThumbnailStates((prev) => ({
                            ...prev,
                            [index]: { loading: false, error: false },
                          }))
                        }
                        onError={() =>
                          setThumbnailStates((prev) => ({
                            ...prev,
                            [index]: { loading: false, error: true },
                          }))
                        }
                      />
                    ) : (
                      <img
                        src={NotAvailable}
                        alt="تصویر موجود نیست"
                        className="h-full w-full object-contain"
                      />
                    )}
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>

          <CarouselDots
            classname="sm:hidden"
            slides={images}
            api={api}
          />
        </Carousel>
      </div>
    </div>
  );
}
