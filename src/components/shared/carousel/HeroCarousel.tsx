import { slides } from "./slides"
import { HeroSlide } from "./HeroSlide"
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "../../../../@/components/ui/carousel"
import {  useState } from "react";
import CarouselDots from "./CarouselDots";

export function HeroCarousel() {
const [api, setApi] = useState<CarouselApi>()



  return (
    <Carousel className="w-full  mb-20"
  opts={{
    loop: true,
    direction: "rtl"
  }}
  plugins={[
    Autoplay({
      delay: 5000,
    }),
  ]}
  setApi={setApi}
    
    >
      
      <CarouselContent className="h-50 sm:h-64 md:h-80 lg:h-100 ">
        {slides.map((slide) => (
            
          <CarouselItem key={slide.id}>
            <HeroSlide slide={slide} />
          </CarouselItem>
        ))}
      </CarouselContent>

<CarouselDots slides={slides} api={api} classname={''} />

<CarouselPrevious
  className="
    left-80 hidden sm:block
    hover:bg-[#DBEAFE] hover:text-gray-900
    border-[#173B8F] rounded
    top-auto bottom-10 translate-y-0
    [&_svg]:rotate-180
  "
/>

<CarouselNext
  className="
    left-70 right-auto hidden sm:block
    hover:bg-[#DBEAFE] hover:text-gray-900
    border-[#173B8F] rounded
    top-auto bottom-10 translate-y-0
    [&_svg]:rotate-180
  "
/>
    </Carousel>
  )
}


