
const transferFee = (amount) => {
    if (amount <= 5000) {
        return 10;
    } else if (amount <= 50000) {
        return 25;
    } else {
        return 50;
    }
};

function isRushHour(hour) {
    return (hour >= 7 && hour <= 9) ||
           (hour >= 16 && hour <= 18);
}

console.log(`Is 8 AM rush hour? ${isRushHour(8)}.`);
console.log(`Is 2 PM rush hour? ${isRushHour(14)}.`);
