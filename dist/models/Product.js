export class Product {
    sku;
    name;
    price;
    taxRate;
    constructor(sku, name, price, taxRate) {
        this.sku = sku;
        this.name = name;
        this.price = price;
        this.taxRate = taxRate;
    }
    displayDetails() {
        return `${this.name}(SKU:${this.sku}) price is ${this.price}`;
    }
    getPriceWithTax() {
        let tax = this.price * (this.taxRate / 100);
        return this.price + tax;
    }
}
//# sourceMappingURL=Product.js.map