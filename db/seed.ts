import { db } from "./index";
import { products } from "./schema";
import { mockPizzas } from "../lib/mock-data"; 

async function main() {
  console.log("загрузка товаров в бд");

  try {
    await db.delete(products);
    console.log("удалено");

    await db.insert(products).values(mockPizzas);
    
    console.log("добавлено");
    process.exit(0); 
  } catch (error) {
    console.error("ошибка", error);
    process.exit(1);
  }
}

main();