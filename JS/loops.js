// -- repeating actions
// there are three types of loops in JavaScript: for, while, and do...while

//1. for loop
// The for loop is used to repeat a block of code a specific number of times. It consists of three parts: initialization, condition, and increment/decrement.
for (let i = 0; i <= 10; i++) {
    console.log(i);
}

//fizzbuzz

for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0) {
        console.log("Fizz");
    }
    else if (i % 5 === 0) {
        console.log("FizzBuzz");

    }
    else {
        console.log("Buzz");
    }
}


//2. while loop
// The while loop is used to repeat a block of code as long as a specified condition is true. It consists of a condition and a block of code to execute.
let j = 0;
while (j <= 10) {
    console.log(j);
    j++;
}

// example to find how long it will take to reach a certain amount of money with a given interest rate
let principal = 100000;
let interestRate = 0.05;
let targetAmount = 200000;
let years = 0;

while (principal < targetAmount) {
    principal += principal * interestRate;
    years++;
}
console.log("It will take " + years + " years to reach $" + targetAmount);


//3. do...while loop
// The do...while loop is similar to the while loop, but it guarantees that the block of code will be executed at least once, even if the condition is false. It consists of a block of code to execute and a condition.
let k = 0;
do {
    console.log(k);
    k++;
} while (k <= 10);


//Nested loops
// Nested loops are loops that are placed inside another loop. The inner loop will complete all its iterations for each iteration of the outer loop.
// 1. print a right triangle of asterisks
for (let i = 1; i <= 5; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
        row += "*";
    }
    console.log(row);


}
//print the inverted right triangle of asterisks
for (let i = 5; i >= 1; i--) {
    let row = "";   
    for (let j = 1; j <= i; j++) {
        row += "*";
    }
    console.log(row);
}

// assignment
// write a loop to print an isosceles triangle of asterisks with a height of 5

