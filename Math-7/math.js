let price1 = 700;
let quantity1 = 3;
let price2 = 200;
let quantity2 = 7;
let shipCharge = 100;
let total;
let priceTotal1;
let priceTotal2;

priceTotal1 = price1 * quantity1;
priceTotal2 = price2 * quantity2;

price1 + price2;

total = priceTotal1 + priceTotal2 + shipCharge;

document.write(`Price of item 1 is ${price1} <br>`);
document.write(`Quantity of item 1 is ${quantity1} <br>`);
document.write(`Price of item 2 is ${price2} <br>`);
document.write(`Quantity of item 2 is ${quantity2} <br>`);
document.write(`Shipping Charge ${shipCharge} <br>`);
document.write(`Total cost of your order is ${total}`);

