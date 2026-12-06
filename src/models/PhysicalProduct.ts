import { Product } from "./Product.js";
import type { DiscountableProduct } from "./DiscountableProduct.js";

export class PhysicalProduct extends Product {
  weight: number;

  constructor(
    sku: string,
    name: string,
    price: number,
    weight: number,
    taxRate: number,
  ) {
    super(sku, name, price, taxRate);
    this.weight = weight;
  }

  override getPriceWithTax(): number {
    let finalPrice: number = this.price * (10 / 100);
    return this.price + finalPrice;
  }

  get getWeight(): string {
    return `{this.weight}kg`;
  }

  applyDiscount(discountPercentage: number): number {
    const discount = this.price * (discountPercentage / 100);
    return this.price - discount;
  }
}
