import Link from "next/link";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Header() {
  const navLinks = [
    "Пицца", "Паста", "Супы", "Салаты", "Напитки", 
    "Десерты", "Бакалея", "Антипасти", "Акции", "Комбо", "Контакты"
  ];

  return (
    <header className="w-full bg-white">
      <div className="max-w-[1440px] mx-auto px-4 xl:px-8 py-4">
        

        <div className="flex items-center justify-between mb-6">
  
          <div className="flex items-center gap-10">
     
            <Link href="/" className="flex items-center group">
              <Image 
                src="/logo.svg" 
                alt="Fib Pasta Bar"  
                width={80}         
                height={60}            
                className="object-contain" 
              />
            </Link>

            <div className="hidden lg:flex flex-col gap-1.5 text-sm">
              <div className="flex items-center gap-1 font-semibold text-gray-900">
                Доставка пасты <span className="text-yellow-500">Москва</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-gray-900">
                <span className="flex items-center gap-1 px-1.5 py-0.5">
                  <Image
                    src="/yaneda.png"
                    alt="eda"
                    width={18}
                    height={18}
                    className="object-contain"
                  />
                  Яндекс еда
                </span>
                <span className="text-gray-300">•</span>
                <span className="flex items-center gap-0.5">
                  4.8 <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                </span>
                <span className="text-gray-300">•</span>
                <span>Время доставки</span>
                <span className="text-red-500">•</span>
                <span>от 31 мин</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <Button 
              variant="secondary" 
              className="rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 font-semibold px-6 hidden sm:flex"
            >
              Заказать звонок
            </Button>
            <a 
              href="tel:84993918449" 
              className="text-2xl font-bold text-yellow-500 hover:text-yellow-400 transition-colors whitespace-nowrap"
            >
              8 499 391-84-49
            </a>
          </div>
        </div>

        <nav className="flex items-center justify-between font-semibold text-gray-900 overflow-x-auto no-scrollbar pb-2">
          <ul className="flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <li key={link}>
                <Link 
                  href={`#${link.toLowerCase()}`} 
                  className="hover:text-yellow-500 transition-colors whitespace-nowrap"
                >
                  {link}
                </Link>
              </li>
            ))}
          </ul>
          <Link 
            href="/login" 
            className="text-gray-400 hover:text-gray-600 transition-colors ml-8 font-semibold"
          >
            Войти
          </Link>
        </nav>

      </div>
    </header>
  );
}