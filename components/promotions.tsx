import Image from "next/image";
import { Button } from "@/components/ui/button"; 

export default function Promotions() {
  const smallPromos = [
    { id: 1, src: "/tort2.png", alt: "" },
    { id: 2, src: "/tort2.png", alt: "" },
    { id: 3, src: "/tort2.png", alt: "" },
    { id: 4, src: "/tort2.png", alt: "" },
  ];

  return (
    <section className="w-full py-12 px-4 xl:px-8 max-w-[1440px] mx-auto">

      <h2 className="text-4xl font-black mb-10 text-center text-gray-900">
        Наши акции
      </h2>

      <div className="flex flex-col lg:flex-row gap-5 xl:gap-6">
        
      
        <div className="relative w-full lg:w-[540px] h-[300px] sm:h-[400px] rounded-2xl overflow-hidden cursor-pointer group flex-shrink-0 shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.1)] transition-all duration-300">
          <Image
            src="/tort.png"
            alt=""
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 540px"
          />
        </div>

    
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 xl:gap-6 flex-1">
          {smallPromos.map((promo) => (
            <div 
              key={promo.id} 
              className="relative w-full h-[190px] rounded-2xl overflow-hidden cursor-pointer group shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.1)] transition-all duration-300"
            >
              <Image
                src={promo.src}
                alt={promo.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 250px"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center mt-10">
        <Button 
          className="bg-yellow-400 hover:bg-yellow-500 text-white font-bold px-10 py-6 rounded-4xl text-lg transition-all shadow-sm hover:shadow-md"
        >
          Все акции
        </Button>
      </div>
    </section>
  );
}