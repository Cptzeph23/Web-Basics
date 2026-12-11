// //The math object
// //The Math object allows you to perform mathematical tasks on numbers.

// console.log("Math.PI:", Math.PI); // Returns the value of PI
// console.log("Math.round(4.7):", Math.round(4.7)); // Returns the value of 4.7 rounded to the nearest integer
// console.log("Math.floor(4.7):", Math.floor(4.7)); // Returns the value of 4.7 rounded down to the nearest integer
// console.log("Math.ceil(4.7):", Math.ceil(4.7)); // Returns the value of 4.7 rounded up to the nearest integer
// console.log("Math.sqrt(16):", Math.sqrt(16)); // Returns the square root of 16
// console.log("Math.abs(-5):", Math.abs(-5)); // Returns the absolute value of -5
// console.log("Math.pow(2, 3):", Math.pow(2, 3)); // Returns the value of 2 raised to the power of 3
// console.log("Math.max(5, 10):", Math.max(5, 10)); // Returns the maximum value between 5 and 10
// console.log("Math.min(5, 10):", Math.min(5, 10)); // Returns the minimum value between 5 and 10


// // Decision making
// //The IF statment.
// //The if statement executes a block of code if a specified condition is true.
// const age = 20;
// if (age >= 18) {
//     console.log("You are an adult.");
// }

// //else and else if statements
const grade = 56;
if (grade <= 80) {
    console.log("A");
} else if (grade >= 70) {
    console.log("B");
} else if (grade >= 60) {
    console.log("C");
} else if (grade >= 50) {
    console.log("D");
} else if (grade < 50) {
    console.log("E");
// } else {
    console.log("Invalid grade.");
}

// //Combining conditions with logical operators
const marks = 68;
if (marks <= 80 && marks <= 100 ) {
    console.log("A");
}
else if (marks >= 70 && marks < 80) {
    console.log("B");
}
else if (marks >= 60 && marks < 70) {
    console.log("C");
}
else if (marks >= 50 && marks < 60) {
    console.log("D");
}
else if (marks < 50 && marks >= 0) {
    console.log("E");
}
else {
    console.log("Invalid marks.");
}


// //Assignment 
// //Create a BMI calculator that takes weight and height as input and calculates the BMI using the formula: BMI = weight / (height * height). Then, use if-else statements to categorize the BMI into different ranges (e.g., underweight, normal weight, overweight, obese) and display the result. 1. Underweight: BMI less than 18.5 2. Normal weight: BMI between 18.5 and 24.9 3. Overweight: BMI between 25 and 29.9 4. Obese: BMI 30 or greater.

// height = 1.75; // in meters
// weight = 70; // in kilograms
// const bmi = weight / (height * height);

// if (bmi < 18.5) {
//     console.log("Underweight");
// }
// else if (bmi >= 18.5 && bmi <= 24.9) {
//     console.log("Normal weight");
// }
// else if (bmi >= 25 && bmi <= 29.9) {
//     console.log("Overweight");
// }
// else {
//     console.log("Obese");
// }


// //Ternary operator
// const age1 = 20;
// const status = (age1 >= 18) ? "adult." : "not adult.";
// console.log(status);

// //Switch statement
// const day = 3;
// switch (day) {
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//         console.log("Wednesday");
//         break;
//     case 4:
//         console.log("Thursday");
//         break;
//     case 5:
//         console.log("Friday");
//         break;
//     case 6:
//         console.log("Saturday");
//         break;
//     case 7:
//         console.log("Sunday");
//         break;
//     default:
//         console.log("Invalid day");
// }

// //User input
const userInput = prompt("Enter your name:");
console.log("Hello, " + userInput + "!");