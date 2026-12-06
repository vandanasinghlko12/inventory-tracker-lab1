import { Product } from "./Product.js";
export declare class DigitalProduct extends Product {
    fileSize: number;
    constructor(sku: string, name: string, price: number, taxRate: number, fileSize: number);
    getPriceWithTax(): number;
    get formattedSize(): string;
}
//# sourceMappingURL=DigitalProduct.d.ts.map