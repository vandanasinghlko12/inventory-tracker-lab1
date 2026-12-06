import { Product } from "./Product.js";
export declare class PhysicalProduct extends Product {
    weight: number;
    constructor(sku: string, name: string, price: number, weight: number, taxRate: number);
    getPriceWithTax(): number;
    get getWeight(): string;
    applyDiscount(discountPercentage: number): number;
    bulkDiscount(quantity: number): number;
}
//# sourceMappingURL=PhysicalProduct.d.ts.map