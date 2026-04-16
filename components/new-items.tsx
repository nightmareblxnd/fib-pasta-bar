import Image from "next/image";

export default async function NewItems() {
  const newProducts = [
    { id: 1, name: "Карбонара", price: 120, imageName: "pizza-carbonara.svg" },
    { id: 2, name: "Карбонара", price: 120, imageName: "pizza-carbonara.svg" },
    { id: 3, name: "Карбонара", price: 120, imageName: "pizza-carbonara.svg" },
    { id: 4, name: "Карбонара", price: 120, imageName: "pizza-carbonara.svg" },
  ];

  return (
    <section className="w-full py-8 px-4 xl:px-8 max-w-[1440px] mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-gray-900">
        Новинки
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-6">
        {newProducts.map((product) => (
          <div 
            key={product.id} 
            className="flex flex-row items-center p-5 bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.12)] border border-transparent hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
          >
      
            <div className="relative w-[71px] h-[71px] flex-shrink-0">
              <Image
                src={`/${product.imageName}`}
                alt={product.name}
                width={71}
                height={71}
                className="rounded-full object-cover transition-transform duration-500 group-hover:rotate-6"
              />
            </div>

    
            <div className="ml-5 flex flex-col justify-center">

              <h3 className="text-xl font-bold text-gray-900 leading-tight mb-1 group-hover:text-yellow-500 transition-colors">
                {product.name}
              </h3>

              <p className="text-lg text-yellow-400 font-bold">
                от {product.price} ₽
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}