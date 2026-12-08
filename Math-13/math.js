let favoritesnack = "Chocolate Chip";
let currentAge = 20;
let maximumAge = 65;
let amountperday = 2;
let totalyear;                                     // 45
let totalDays;                                     // 16,425

totalyear = (maximumAge - currentAge);             // 45

totalDays = totalyear * 365;                       // 16,425

let totalAmt = totalDays * amountperday;           // 16,425 multiply by 2

document.write("<h1>The Lifetime Supply Calculator</h1><br><br>");
document.write("Favorite Snack : Chocolate Chip <br>");
document.write("Current Age : 20 <br>");
document.write("Estimated Amount Age : 65 <br>");
document.write("Amount Of Snacks per day : 2 <br>");
document.write("You will need " + totalAmt + " " + favoritesnack + " to last you until the ripe old age of " + maximumAge);






