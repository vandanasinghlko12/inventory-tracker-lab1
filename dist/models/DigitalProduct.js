import { Product } from "./Product.js";
export class DigitalProduct extends Product {
    fileSize;
    constructor(sku, name, price, taxRate, fileSize) {
        super(sku, name, price, taxRate);
        this.fileSize = fileSize;
    }
    getPriceWithTax() {
        let finalPrice = this.price * 0;
        return this.price + finalPrice;
    }
    get formattedSize() {
        return `{this.fileSize} MB`;
    }
}
//# sourceMappingURL=DigitalProduct.js.map