// WEEK 2 DAY 3 - 

// LAB: 
const prices = [1200, 850, 2500, 400, 1800, 650, 3200, 950];

// 1. Print how many there are, the first and the last
console.log("--- LAB 1: How many, first and last ---");
console.log("How many prices: " + prices.length);
console.log("First price: " + prices[0]);
console.log("Last price: " + prices[prices.length - 1]);

// 2. Print the cheapest and the most expensive price
console.log("\n--- LAB 2: Cheapest and most expensive ---");
console.log("Cheapest price: " + Math.min(...prices));
console.log("Most expensive price: " + Math.max(...prices));

// 3. Print the total of all the prices, then the average price
console.log("\n--- LAB 3: Total and average ---");
const total = prices.reduce((sum, price) => sum + price, 0);
const average = total / prices.length;
console.log("Total: ₦" + total);
console.log("Average: ₦" + average);

// Tasks 2 and 3 wrapped in functions that take any list
function getCheapest(list) {
  return Math.min(...list);
}
function getMostExpensive(list) {
  return Math.max(...list);
}
function getTotal(list) {
  return list.reduce((sum, item) => sum + item, 0);
}
function getAverage(list) {
  return getTotal(list) / list.length;
}
console.log("Using functions - Cheapest: " + getCheapest(prices));
console.log("Using functions - Most expensive: " + getMostExpensive(prices));
console.log("Using functions - Total: " + getTotal(prices));
console.log("Using functions - Average: " + getAverage(prices));

// 4. Print the prices that fit a ₦1,000 budget, and the first price above ₦2,000
console.log("\n--- LAB 4: Budget and first big price ---");
const budgetPrices = prices.filter((price) => price <= 1000);
console.log("Prices that fit ₦1,000 budget: " + budgetPrices);
const firstAbove2000 = prices.find((price) => price > 2000);
console.log("First price above ₦2,000: " + firstAbove2000);

// 5. Print a new list with a 10% discount on every price
console.log("\n--- LAB 5: 10% discount ---");
const discounted = prices.map((price) => price * 0.9);
console.log("Discounted prices (10% off): " + discounted);
console.log("Original prices unchanged: " + prices);

