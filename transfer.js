
function transferFee(amount) {
    if (amount <= 5000) {
        return 10;
    } else if (amount <= 50000) {
        return 25;
    } else {
        return 50;
    }
}

function totalDebit(amount) {
    return amount + transferFee(amount);
}

// Calling the functions twice
let feeOne = transferFee(3000);
let feeTwo = transferFee(60000);

let debitOne = totalDebit(3000);
let debitTwo = totalDebit(60000);

console.log(`The transfer fee for ₦3000 is ₦${feeOne}.`);
console.log(`The transfer fee for ₦60000 is ₦${feeTwo}.`);

console.log(`The total debit for ₦3000 is ₦${debitOne}.`);
console.log(`The total debit for ₦60000 is ₦${debitTwo}.`);
