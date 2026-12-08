
// 1. Convert Naira to Kobo
function nairaToKobo(naira) {
    return naira * 100;
}

// 2. Check if a person is an adult
function isAdult(age) {
    return age >= 18;
}

// 3. Find the larger of two numbers
function largerOf(a, b) {
    return a > b ? a : b;
}

// 4. Calculate pay per day
function payPerDay(monthlyPay) {
    return monthlyPay / 30;
}

// 5. Calculate the area of a rectangle
function rectangleArea(length, width) {
    return length * width;
}

// 6. Convert hours to minutes
function hoursToMinutes(hours) {
    return hours * 60;
}

// 7. Check if a number is even
function isEven(number) {
    return number % 2 === 0;
}

// 8. Calculate discount
function discount(price, percentage) {
    return price * percentage / 100;
}

// 9. Convert Celsius to Fahrenheit
function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

// 10. Calculate the square of a number
function square(number) {
    return number * number;
}

// Call each function
console.log(`Naira to Kobo: ${nairaToKobo(500)}`);
console.log(`Is adult: ${isAdult(25)}`);
console.log(`Larger number: ${largerOf(20, 15)}`);
console.log(`Pay per day: ₦${payPerDay(90000)}`);
console.log(`Rectangle area: ${rectangleArea(10, 5)}`);
console.log(`Minutes: ${hoursToMinutes(2)}`);
console.log(`Is even: ${isEven(8)}`);
console.log(`Discount: ₦${discount(10000, 10)}`);
console.log(`Fahrenheit: ${celsiusToFahrenheit(30)}`);
console.log(`Square: ${square(6)}`);
