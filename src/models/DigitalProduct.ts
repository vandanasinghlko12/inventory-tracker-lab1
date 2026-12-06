import { Product } from "./Product.js";

export class DigitalProduct extends Product {
  fileSize: number;

  constructor(
    sku: string,
    name: string,
    price: number,
    taxRate: number,
    fileSize: number,
  ) {
    super(sku, name, price, taxRate);
    this.fileSize = fileSize;
  }

  getPriceWithTax(): number {
    let finalPrice = this.price * 0;
    return this.price + finalPrice;
  }

  get formattedSize(): string {
    return `{this.fileSize} MB`;
  }
}
