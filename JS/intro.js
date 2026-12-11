// // First JavaScript code
// console.log("Hello, World!");

// //comments
// //1. Single line comment -- begins with two forward slashes '//'-- used for short explanations or notes about the code.
// //2. Multi-line comment -- begins with '/*' and ends with '*/' -- used for longer explanations or notes about the code that span multiple lines.

// /*
// This is a multi-line comment.
// It can span multiple lines.
// You can write detailed explanations or notes here.
// */


// //Variables and Data Types
// //Variables are used to store data values. In JavaScript, you can declare variables using 'var', 'let', or 'const'.
// //data types in JavaScript include:
// //1. String: Represents textual data enclosed in single or double quotes.
// //2. Number: Represents numeric values, both integers and floating-point numbers.
// //3. Boolean: Represents true or false values.

// var name = "John"; // String
// let age = 30; // integer
// const isStudent = true; // Boolean
// var height = 5.9; // floating-point number

// console.log("Name: " + name);
// console.log("Age: " + age);
// console.log("Is Student: " + isStudent);
// console.log("Height: " + height);


// //Operators
// //Operators are used to perform operations on variables and values. JavaScript has several types of operators, including:
// //1. Arithmetic Operators: Used for mathematical operations like addition, subtraction, multiplication, and division.
// //2. Assignment Operators: Used to assign values to variables.
// //3. Comparison Operators: Used to compare values and return a boolean result (true or false).
// //4. Logical Operators: Used to combine multiple conditions.

// //1. Arithmetic Operators
// var a = 10;
// var b = 4;
// var add = a + b; // Addition
// var sub = a - b; // Subtraction
// var mul = a * b; // Multiplication
// var div = a / b; // Division
// var rem = a % b; // Modulus (remainder)

// console.log("Addition: " + add);
// console.log("Subtraction: " + sub);
// console.log("Multiplication: " + mul);
// console.log("Division: " + div);
// console.log("Modulus: " + rem);



//Comparison Operators
//1. ==== strictly equal to
//2. !== strictly not equal to
//3. > greater than
//4. < less than
//5. >= greater than or equal to
//6. <= less than or equal to


a = 10;
b = 5;
c = 10;

console.log("a === b: " + (a === b)); // false
console.log("a !== b: " + (a !== b)); // true
console.log("a > b: " + (a > b)); // true
console.log("a < b: " + (a < b)); // false
console.log("a >= c: " + (a >= c)); // true
console.log("b <= c: " + (b <= c)); // true

// logical Operators
//1. && logical AND
//2. || logical OR
//3. ! logical NOT

const age = 20;
const hasID = true;

console.log("Can enter club: " + (age >= 18 && hasID)); // true
console.log("Can enter club: " + (age >= 18 || hasID)); // true
console.log("Cannot enter club: " + !(age >= 18 && hasID)); // false


// //Control Flow
// //Control flow statements are used to control the order in which code is executed based on certain conditions. JavaScript provides several control flow statements, including:
// //1. if statement: Executes a block of code if a specified condition is true.
// //2. else statement: Executes a block of code if the condition in the if statement is false.
// //3. else if statement: Specifies a new condition to test if the previous condition was false.
// //4. switch statement: Evaluates an expression and executes code based on matching case values.

// if else statement
const score = -5;
if (score >= 80) {
    console.log("Grade: A");
}
else if (score >= 70) {
    console.log("Grade: B");
}
else if (score >= 60) {    console.log("Grade: C");
}
else if (score >= 50) {
    console.log("Grade: D");
}
else if (score < 50) {
    console.log("Grade: E");
}
else {
    console.log("Invalid score");
}

//combining logical operators with control flow statements

const score2 = 75;
if (score2 >= 80 && score2 <= 100) {
    console.log("Grade: A");
}
else if (score2 >= 70 && score2 < 80) {
    console.log("Grade: B");
}
else if (score2 >= 60 && score2 < 70) {
    console.log("Grade: C");
}
else if (score2 >= 50 && score2 < 60) {
    console.log("Grade: D");
}
else if (score2 < 50 && score2 >= 0) {
    console.log("Grade: E");
}
else {
    console.log("Invalid score");
}

//Assignment
//BMI - calculate the Body Mass Index (BMI) based on weight and height, and determine the BMI category.
//where the formula for BMI is: BMI = weight (kg) / (height (m) * height (m))
// And BMI categories are:
// Underweight: BMI < 18.5
// Normal weight: 18.5 <= BMI < 24.9
// Overweight: 25 <= BMI < 29.9
// Obesity: BMI >= 30






