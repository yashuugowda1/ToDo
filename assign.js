let prices = [100, 200, 300, 400, 500];
let r2 = prices.filter(n => n > 400).forEach(p => console.log(p));
let sum = prices.reduce((total, n) => total + n, 0);

console.log("Sum:", sum);