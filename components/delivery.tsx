import { CreditCard, Truck, Laptop, Clock } from "lucide-react";

export default function Delivery() {
  const features = [
    { 
      id: 1, 
      icon: CreditCard, 
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit" 
    },
    { 
      id: 2, 
      icon: Truck, 
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit" 
    },
    { 
      id: 3, 
      icon: Laptop, 
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit" 
    },
    { 
      id: 4, 
      icon: Clock, 
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit" 
    },
  ];

  return (
    <section className="w-full bg-[#EFF3F6] py-16 px-4 xl:px-8 mt-12">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center">

        <h2 className="text-4xl font-black mb-16 text-center text-yellow-400">
          Оплата и доставка
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 w-full max-w-[1110px] mb-12">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div 
                key={feature.id} 
                className="relative bg-white rounded-2xl p-6 pt-10 text-center shadow-sm"
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white rounded-t-4xl px-4 py-3 flex justify-center items-center">
                  <Icon className="w-8 h-8 text-pink-500 stroke-[1.5]" />
                </div>
                
                <p className="text-gray-800 font-bold text-sm leading-relaxed">
                  {feature.text}
                </p>
              </div>
            );
          })}
        </div>

        <div className="w-full max-w-[1110px] h-[322px] rounded-2xl overflow-hidden shadow-md bg-gray-200">
          <iframe 
            src="https://yandex.ru/map-widget/v1/?text=Ростов-на-Дону,+Эстонская+улица,+49" 
            width="100%" 
            height="100%" 
            allowFullScreen={true}
            style={{ border: 0 }}
            title="Мы на карте: Ростов-на-Дону, Эстонская ул. 49"
          ></iframe>
        </div>

      </div>
    </section>
  );
}