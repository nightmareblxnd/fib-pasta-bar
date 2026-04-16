import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";

export const products = sqliteTable("products", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  description: text("description"),
  price: integer("price").notNull(), 
  weight: integer("weight"), 
  imageName: text("image_name").notNull(), 
  category: text("category").notNull(), 
});