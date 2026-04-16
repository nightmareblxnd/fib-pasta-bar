import ProductCard from "./product-card";
import Pagination from "./pagination";
import { db } from "@/db";
import { products } from "@/db/schema";
import { eq, count } from "drizzle-orm";

interface CatalogProps {
  currentPage: number;
}

export default async function Catalog({ currentPage }: CatalogProps) {
  const ITEMS_PER_PAGE = 4;
  const offset = (currentPage - 1) * ITEMS_PER_PAGE;

  const totalItemsResult = await db
    .select({ value: count() })
    .from(products)
    .where(eq(products.category, "Пицца"));
    
  const totalItems = totalItemsResult[0].value;
  
  const currentProducts = await db
    .select()
    .from(products)
    .where(eq(products.category, "Пицца"))
    .limit(ITEMS_PER_PAGE)
    .offset(offset);

  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);

  return (
    <section id="catalog" className="w-full py-12 px-4 xl:px-8 max-w-[1440px] mx-auto scroll-mt-20">
      <h2 className="text-4xl font-black mb-10 text-yellow-400">
        Пицца
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
        {currentProducts.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            description={product.description || ""} 
            price={product.price}
            imageName={product.imageName}
          />
        ))}
      </div>

      <Pagination currentPage={currentPage} totalPages={totalPages} />
    </section>
  );
}