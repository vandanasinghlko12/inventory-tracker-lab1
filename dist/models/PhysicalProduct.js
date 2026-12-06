import { Product } from "./Product.js";
export class PhysicalProduct extends Product {
    weight;
    constructor(sku, name, price, weight, taxRate) {
        super(sku, name, price, taxRate);
        this.weight = weight;
    }
    getPriceWithTax() {
        let finalPrice = this.price * (10 / 100);
        return this.price + finalPrice;
    }
    get getWeight() {
        return `{this.weight}kg`;
    }
    applyDiscount(discountPercentage) {
        const discount = this.price * (discountPercentage / 100);
        return this.price - discount;
    }
    bulkDiscount(quantity) {
        if (quantity >= 10) {
            return this.applyDiscount(15);
        }
        else if (quantity >= 5) {
            return this.applyDiscount(10);
        }
        else {
            return this.price;
        }
    }
}
//# sourceMappingURL=PhysicalProduct.js.map