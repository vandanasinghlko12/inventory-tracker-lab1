## Author Name

Vandana Singh

## How to run the project

Follow these steps to set up and run the Inventory Tracker project locally.

## Prerequisites

Make sure you have the following installed:

- Node.js
- npm(included with Node.js)
- Visual Studio Code

## Installation and Setup

- Clone the repository
  : git clone <https://github.com/vandanasinghlko12/inventory-tracker-lab1.git>
- Navigate to the project folder
  : cd inventory-tracker
- Install project dependencies
  : npm install
- Compile TypeScript files
  : npx tsc
- This compiles the TypeScript files into JavaScript files in the dist folder.
- Run the application
  : node dist/main.js
- View the output
  The application output will be displayed in the terminal.

# Critical Thinking

## How does TypeScript enforce type safety in this object-oriented program?

TypeScript enforces type safety in my Inventory Tracker by defining specific types for class properties, constructor parameters, method arguments, and return values. It uses interfaces to ensure classes follow required structures and inheritance to maintain consistency. This helps catch errors during compilation and makes the application more reliable and maintainable.

## How did inheritance reduce code duplication for PhysicalProduct and DigitalProduct?

Inheritance reduced code duplication by allowing PhysicalProduct and DigitalProduct to share common properties and methods from the parent Product class, such as name, price, SKU, and tax calculations. Each child class only needs to implement its specific functionality, making the code more organized, reusable, and easier to maintain.

## What are the benefits of using encapsulation and access modifiers (public, private, protected) in this context?

Encapsulation and access modifiers help protect the data in my Inventory Tracker and control how it can be accessed or modified. public allows properties and methods to be accessed from anywhere, private restricts access within the same class, and protected allows access within the class and its child classes. This improves data security, prevents unintended changes, and makes the code easier to maintain.

## If you had to add a new type of product (e.g., a SubscriptionProduct), how would polymorphism make this extension straightforward?

Polymorphism would make adding a new SubscriptionProduct straightforward because it could inherit common properties and methods from the parent Product class while implementing its own specific functionality. By overriding methods such as getPriceWithTax(), it could handle subscription pricing differently without changing the existing code or affecting other product types.
