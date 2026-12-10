// ============================================
// TAKE-HOME: TEST SCORES
// Make a list of ten test scores.
// Find the highest, the lowest, the average and how many passed.
// ============================================

console.log("\n============================================");
console.log("TAKE-HOME: TEST SCORES");
console.log("============================================");

const scores = [10, 30, 20, 15, 19, 40, 35, 25, 16, 5];

// Highest score
const highestScore = Math.max(...scores);
console.log("Highest score: " + highestScore);

// Lowest score
const lowestScore = Math.min(...scores);
console.log("Lowest score: " + lowestScore);

// Average score
const scoresTotal = scores.reduce((sum, score) => sum + score, 0);
const scoresAverage = scoresTotal / scores.length;
console.log("Average score: " + scoresAverage);

// How many passed - pass mark is 20
const passed = scores.filter((score) => score >= 20);
console.log("Number who passed: " + passed.length);
console.log("Passed scores: " + passed);


// ALL ARRAY METHODS 
// Simple examples with each method


console.log("\n============================================");
console.log("ALL ARRAY METHODS - SIMPLE EXAMPLES");
console.log("============================================");


const prices = [1200, 850, 2500, 400, 1800, 650, 3200, 950];


// 1. map - changes every item and gives a new list
const inKobo = prices.map((price) => price * 100);
console.log("map - prices in kobo: " + inKobo);

// 2. filter - keeps only items that pass a test
const cheap = prices.filter((price) => price < 1000);
console.log("filter - cheap prices (<1000): " + cheap);

// 3. find - gives back the FIRST item that passes, or undefined
const firstBig = prices.find((price) => price > 1000);
console.log("find - first price > 1000: " + firstBig);

// 4. reduce - boils a list down to one value
const total2 = prices.reduce((sum, price) => sum + price, 0);
console.log("reduce - total: " + total2);

// 5. push - adds an item to the end
let cart = ["rice", "beans"];
cart.push("garri");
console.log("push - added garri to end: " + cart);

// 6. pop - removes the last item
cart.pop();
console.log("pop - removed last item: " + cart);

// 7. shift - removes the first item
let numbers1 = [10, 30, 20];
numbers1.shift();
console.log("shift - removed first item: " + numbers1);

// 8. unshift - adds an item to the start
numbers1.unshift(10);
console.log("unshift - added 10 to start: " + numbers1);

// 9. slice - copies a part, does not change original
const firstThree = prices.slice(0, 3);
console.log("slice - first three prices: " + firstThree);

// 10. splice - removes / replaces items in the middle
let numbers2 = [10, 30, 20, 15];
numbers2.splice(1, 1, 100); // at index 1, remove 1, add 100
console.log("splice - replaced 30 with 100: " + numbers2);

// 11. includes - checks if a value exists, true or false
console.log("includes - does prices have 2500? " + prices.includes(2500));

// 12. indexOf - finds the position (index) of a value
console.log("indexOf - position of 2500: " + prices.indexOf(2500));

// 13. sort - puts a list in order
const sorted = [...prices].sort((a, b) => a - b);
console.log("sort - smallest to biggest: " + sorted);

// 14. reverse - flips the array
const reversed = [...prices].reverse();
console.log("reverse - flipped: " + reversed);

// 15. forEach - runs code for each item, does not return a new array
console.log("forEach - print each price:");
prices.forEach((price) => console.log("Price: ₦" + price));

// 16. join - turns the array into a string
console.log("join - as string: " + prices.join(", "));

// 17. concat - joins two arrays together
const morePrices = [5000, 6000];
const allPrices = prices.concat(morePrices);
console.log("concat - joined arrays: " + allPrices);

// 18. length and indexing - how many items, first and last
console.log("length - how many prices: " + prices.length);
console.log("indexing - prices[0] = " + prices[0] + ", prices[prices.length - 1] = " + prices[prices.length - 1]);