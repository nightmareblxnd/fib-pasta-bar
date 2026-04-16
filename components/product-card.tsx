import Image from "next/image";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  id: number;
  name: string;
  description: string;
  price: number;
  imageName: string;
}

export default function ProductCard({ name, description, price, imageName }: ProductCardProps) {
  return (
    <div className="flex flex-col group cursor-pointer">
      <div className="relative w-full aspect-square mb-4 overflow-hidden rounded-2xl bg-gray-50">
        <Image
          src={`/${imageName}`}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105 group-hover:rotate-3"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
      </div>

      <div className="flex flex-col flex-grow">
        <h3 className="text-2xl font-extrabold text-gray-900 mb-2 leading-tight group-hover:text-yellow-500 transition-colors">
          {name}
        </h3>

        <p className="text-sm text-gray-500 mb-6 line-clamp-3 flex-grow">
          {description}
        </p>

        <div className="flex items-center justify-between mt-auto">
          <span className="text-xl font-extrabold text-gray-900">
            от {price} ₽
          </span>
          <Button 
            className="bg-yellow-400 hover:bg-yellow-500 text-white font-bold px-6 rounded-lg transition-all shadow-sm hover:shadow-md"
          >
            В корзину
          </Button>
        </div>
      </div>
    </div>
  );
}