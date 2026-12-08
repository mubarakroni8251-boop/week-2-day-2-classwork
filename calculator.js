
function addVat(price) {
    return price * 1.075;
}

function costPerGb(price, gb) {
    return price / gb;
}

function airtimeLeft(balance, minutes, rate) {
    return balance - (minutes * rate);
}

console.log(addVat(1000));
console.log(costPerGb(5000, 10));
console.log(airtimeLeft(1000, 5, 20));
