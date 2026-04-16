import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (

    <footer className="w-full bg-white pt-16 pb-8 px-4 xl:px-8 border-t border-gray-100 relative overflow-hidden mt-auto">
      <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row justify-between gap-12 relative z-10">
        
     
        <div className="flex flex-col w-full lg:w-1/2">

          <Link href="/" className="mb-10">
            <Image 
              src="/logo.svg" 
              alt="Fibo Pasta Bar" 
              width={90} 
              height={67} 
              className="object-contain"
            />
          </Link>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-4 mb-16">
          
            <Link href="#" className="font-bold text-gray-800 hover:text-yellow-500 transition-colors">
              Калорийность и состав
            </Link>
            <Link href="#" className="font-bold text-gray-800 hover:text-yellow-500 transition-colors">
              Правовая информация
            </Link>

  
            <div>
              <div className="font-bold text-gray-800 mb-3">Мы в соцсетях</div>
              <div className="flex gap-6 text-gray-500 font-medium">
                <Link href="#" className="hover:text-gray-800 transition-colors">ВКонтакте</Link>
                <Link href="#" className="hover:text-gray-800 transition-colors">Max</Link>
              </div>
            </div>

            <div className="text-gray-500 font-medium leading-relaxed">
              Москва ул. Проспект<br />
              Вернадского 86В
            </div>
          </div>

          <div className="text-gray-500 text-sm font-medium mt-auto">
            Все права защищены © 2026
          </div>
        </div>


        <div className="flex flex-col w-full lg:w-1/2 lg:items-end">
          
          <h3 className="font-extrabold text-gray-900 mb-6 text-sm tracking-wide">
            ОСТАЛИСЬ ВОПРОСЫ? А МЫ ВСЕГДА НА СВЯЗИ:
          </h3>

          <div className="flex flex-col w-full lg:w-[360px]">
            

            <div className="grid grid-cols-3 gap-4 mb-4">
              <Link href="#" className="flex justify-center items-center h-[52px] border border-gray-200 rounded-xl hover:border-blue-500 hover:shadow-sm transition-all">
                <Image src="/vk.png" alt="ВКонтакте" width={30} height={30} />
              </Link>
              <Link href="#" className="flex justify-center items-center h-[52px] border border-gray-200 rounded-xl hover:border-gray-400 hover:shadow-sm transition-all">
                <Image src="/email.png" alt="Email" width={30} height={30} />
              </Link>
              <Link href="#" className="flex justify-center items-center h-[52px] border border-gray-200 rounded-xl hover:border-purple-500 hover:shadow-sm transition-all">
                <Image src="/max.png" alt="Max" width={30} height={30} />
              </Link>
            </div>

            <Button variant="outline" className="w-full h-[52px] rounded-xl border-gray-200 text-gray-800 font-bold hover:bg-gray-50 mb-12">
              Написать нам
            </Button>
          </div>

          <div className="flex flex-col lg:items-end">
            <a href="tel:84993918449" className="text-[40px] leading-none font-black text-yellow-400 hover:text-yellow-500 transition-colors mb-6">
              8 499 391-84-49
            </a>
            <Button variant="secondary" className="bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold rounded-full px-8 py-6 w-fit">
              Заказать звонок
            </Button>
          </div>

        </div>
      </div>

      <div className="absolute bottom-[-10px] right-[-20px] lg:bottom-[-20px] lg:right-0 z-0 opacity-20 lg:opacity-100 pointer-events-none">
        <Image 
          src="/footer-decor.svg" 
          alt="" 
          width={405} 
          height={150} 
          className="object-contain"
        />
      </div>
    </footer>
  );
}