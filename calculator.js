
function addVat(price) {
    return price + (price * 0.075);
}

function costPerGb(price, gb) {
    return price / gb;
}

function airtimeLeft(balance, minutes, rate) {
    return balance - (minutes * rate);
}

// Calling each function twice
let vatOne = addVat(5000);
let vatTwo = addVat(10000);

let gbOne = costPerGb(2000, 5);
let gbTwo = costPerGb(5000, 10);

let airtimeOne = airtimeLeft(1000, 5, 20);
let airtimeTwo = airtimeLeft(2000, 10, 15);

console.log(`The price including VAT is ₦${vatOne}.`);
console.log(`The second price including VAT is ₦${vatTwo}.`);

console.log(`The cost per GB is ₦${gbOne}.`);
console.log(`The second cost per GB is ₦${gbTwo}.`);

console.log(`The airtime balance left is ₦${airtimeOne}.`);
console.log(`The second airtime balance left is ₦${airtimeTwo}.`);
