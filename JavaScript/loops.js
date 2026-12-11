//Loops
//loops are used to repeat a block of code multiple times
// there are different types of loops in JavaScript, including for loops, while loops, and do-while loops.

//for loop
for (let i = 0; i < 5; i++) {
    console.log(i);
}

//countdown from 5 to 0
for (let i = 5; i >= 0; i--) {
    console.log(i);
}

//multiplication table of 5
for (let i = 1; i <= 10; i++) {
    console.log("5 x " + i + " = " + (5 * i));
}


// While Loop
let count = 0;
while (count <=10) {
    console.log(count);
    count++;
}

// Do.. While Loop
let series = 0;
do {
    console.log("Attempts", series +1);
    series++;

} while (series < 5);



//Nested Loops
//A loop inside a loop

for (let row =1; row <=5; row++) {
    let line = "";
    for (let col = 1; col <= row; col++){
        line += "*"
    }
    console.log(line);
}


