// //Introduction To JavaScript Programming
// //JavaScript is a programming language that is commonly used to create interactive effects within web browsers. It allows developers to implement complex features on web pages, such as dynamic content updates, form validation, animations, and more. JavaScript can be used both on the client-side (in the browser) and on the server-side (using environments like Node.js).

// //first program
// console.log("Hello, World!");

// //comments
// //One-line comments are used to add brief explanations or notes about the code. They are ignored by the JavaScript engine during execution.

// /* Multi-line comments can be used to provide explanations or notes about the code. They are ignored by the JavaScript engine during execution. 
// */

// //VAriables and Data Types
// //Variables are used to store data values. In JavaScript, you can declare variables using the var, let, or const keywords.

// var name = "John"; // String
// let age = 30; // integer    
// const isStudent = true; // boolean
// const PI = 3.14; // float

// console.log("Name:", name);
// console.log("Age:", age);
// console.log("Is Student:", isStudent);
// console.log("Value of PI:", PI);


// //Arithmetic operations
// var x = 5;
// var y = 12;

// var sum = x + y;
// var difference = y - x;
// var product = x * y;
// var quotient = y / x;
// var remainder = y % x;

// console.log("Sum:", sum);
// console.log("Difference:", difference);
// console.log("Product:", product);
// console.log("Quotient:", quotient);
// console.log("Remainder:", remainder);


// //Strings
// const firstName = "Hassan";
// const lastName = "Omar";
// const fullName = firstName + " " + lastName;
// console.log("Full Name:", fullName);

// //String methods and operations
// const message = "Hello, World!";
// console.log("Message Length:", message.length);
// console.log("Uppercase Message:", message.toUpperCase());
// console.log("Lowercase Message:", message.toLowerCase());


// // Numbers
// const price = 19.99;
// const quantity = 3;
// const totalCost = price * quantity;
// console.log("Total Cost:", totalCost);
// console.log(0.1 + 0.2);




//Booleans, Undefined, and Null

const isTrue = true;
const isFalse = false;
const isUndefined = undefined   ;
const isNull = null;

console.log("Boolean Values:", isTrue, isFalse);
console.log("Undefined Value:", isUndefined);
console.log("Null Value:", isNull);


//Assignment shotcuts
let a = 10;
a += 5;  //same as a = a + 5
a -= 3;  //same as a = a - 3
a *= 2;  //same as a = a * 2
a /= 4;  //same as a = a / 4
console.log("Value of a:", a);

//COmparison operators
let m =  8;
console.log( m == 8.0); // true
console.log( m != 8); // true
console.log( m > 8); // true
console.log( m < 8); // true
console.log( m >= 8); // true
console.log( m <= 8); // true
console.log( m === 8.0); // true
console.log( m !== 8); // false


//Logical operators
const isAdult = true;
const hasId = false;
console.log("Is Adult:", isAdult);
console.log("Has ID:", hasId);
console.log("Is Adult and Has ID:", isAdult && hasId);
console.log("Is Adult or Has ID:", isAdult || hasId);
console.log("Not Has ID:", !hasId);