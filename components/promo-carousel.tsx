import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function PromoCarousel() {
  const banners = [
    { id: 1, src: "/banners/1.svg", alt: "" },
    { id: 2, src: "/banners/2.svg", alt: "" },
    { id: 3, src: "/banners/3.svg", alt: "" },
  ];

  return (
    <section className="w-full py-8 px-4 xl:px-8 max-w-[1440px] mx-auto relative group">

      <Carousel 
        opts={{ align: "start", loop: true }}
        className="w-full relative"
      >
        <CarouselContent className="-ml-4">
          {banners.map((banner) => (
    
            <CarouselItem key={banner.id} className="pl-4 flex-none">
              <div className="relative w-[540px] h-[312px] overflow-hidden rounded-2xl cursor-pointer">
                <Image
                  src={banner.src}
                  alt={banner.alt}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  sizes="540px"
                  priority={banner.id <= 2} 
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious className="absolute left-4 lg:-left-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-yellow-400 hover:bg-yellow-500 border-none text-black transition-all shadow-md z-10" />
        <CarouselNext className="absolute right-4 lg:-right-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-yellow-400 hover:bg-yellow-500 border-none text-black transition-all shadow-md z-10" />
      </Carousel>
    </section>
  );
}