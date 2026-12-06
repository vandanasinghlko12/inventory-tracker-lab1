import type { Product } from "../models/Product.js";

export function sortByName(products: Product[]): Product[] {
  return products.sort((a, b) => a.name.localeCompare(b.name));
}
