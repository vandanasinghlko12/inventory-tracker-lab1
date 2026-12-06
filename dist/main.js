import { PhysicalProduct } from "./models/PhysicalProduct.js";
import { DigitalProduct } from "./models/DigitalProduct.js";
import { calculateTax } from "./utils/taxCalculator.js";
import { sortByName } from "./utils/ProductSorter.js";
const laptop = new PhysicalProduct("PHY001", "HP", 1000, 2.5, 10);
const EBook = new DigitalProduct("DIG001", "TypeScript", 200, 0, 2);
console.log("OriginalPrice:", laptop.price);
console.log("price after discount:", laptop.applyDiscount(10));
const arr = [laptop, EBook];
for (const product of arr) {
    console.log("Product Name:", product.name);
    console.log("Price:", product.price);
    const finalPrice = calculateTax(product);
    console.log("Final Price:", finalPrice);
}
console.log("original :", arr);
console.log("sorted:", sortByName);
console.log("Quantity 3:", laptop.bulkDiscount(3));
console.log("Quantity 5:", laptop.bulkDiscount(5));
console.log("Quantity 10:", laptop.bulkDiscount(10));
//# sourceMappingURL=main.js.map