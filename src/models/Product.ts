export class Product {
  sku: string;
  name: string;
  price: number;
  taxRate: number;

  constructor(sku: string, name: string, price: number, taxRate: number) {
    this.sku = sku;
    this.name = name;
    this.price = price;
    this.taxRate = taxRate;
  }

  displayDetails(): string {
    return `${this.name}(SKU:${this.sku}) price is ${this.price}`;
  }

  getPriceWithTax(): number {
    let tax: number = this.price * (this.taxRate / 100);
    return this.price + tax;
  }
}
