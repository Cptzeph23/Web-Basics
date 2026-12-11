// //Functions
// // a function is a reusable block of code 

// function greetings() {
//     console.log("Good Evening!");
// }
// greetings()

// //functions with parameters
// function greet(name) {
//     console.log(`Hello, ${name}!`);
// }

// greet("Brian");


// //function to add two numbers

// function add(a, b) {
//     console.log(a+b);
// }
// add(3, 4);

// // return statement
// function multiply(x, y) {
//     return x * y;
// }
// area = multiply(5, 4);

// console.log(area);
// console.log(multiply(2, 3) + 1);

function isEven(number) {
    return number % 2 ===0;
}
console.log(isEven(5))


function evenNo(no) {
    if (no % 2 ===1){
        console.log("Prime Number")
    }
    else {
        console.log("Even Number")
    }
}
console.log(evenNo(5))


const globalVariable = "Global Used Anywhere";

function demo() {
    const localVariable =  "Only Exists inside a demo function";
    console.log(globalVariable);     // works
    console.log(localVariable);     // Works
}
demo();
console.log(localVariable);      // ReferenceError; localVariuable not defined 
