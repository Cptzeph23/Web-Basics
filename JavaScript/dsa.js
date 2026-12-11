// //1. Arrays


// const fruits = ["Apple", "Banana", "Oranges", "Grapes"];
// const scores = [85, 95, 74, 59];
// const mixed = ["John", 25, true, null];    // arrays can mix datatypes

// //index access
// //to see the first fruit in the list
// console.log(fruits[0]);
// console.log(fruits[1]);
// //the last fruit in the list
// console.log(fruits.at(-1));

// //change an item
// fruits[0] = "Bleberry";
// console.log(fruits);

// const tasks = ["wash", "cook"];

// tasks.push("study");
// tasks.unshift("wake up");
// tasks.pop();
// tasks.shift()

// console.log(tasks)


// // Searching
// const colors = ["Blue", "Green", "Red","Green"]
// console.log(colors.includes("Blue"));   //true
// console.log(colors.indexOf("Green"))// 1 -- first match
// console.log(colors.lastIndexOf("Green"));  //3


// //Looping over arrays
// const fruit = ["Apple", "Banana", "Grapes"]

// for (let i = 0; i < fruit.length; i++) {
//     console.log(fruit);
// }

// // const numbers = [1,2,3,4,5,6,7,8];

// // const evenNumbers = numbers.filter(numbers >= numbers % 2 === 0);
// // console.log(evenNumbers);

// // for(i=0, i < numbers.length; i++) {
// //     if(numbers % 2 ===0){
// //         console.log(numbers);
// //     }
// // }


// const names = ["Kennedy", "Zak", "Chloe", "Onyango", "Allan", "Ben"]
// names.sort();
// console.log(names);


// //Objects
// const students = {
//     Name : "Kennedy",
//     Age : 22,
//     Units : ["Web Development", "Mathematics", "Data Structures"]
// };
// console.log(students);

// console.log(students.Age);
// console.log(students.Name);
// console.log(students.Units);



// students.Name = "Onyango";
// students.Age = 30;

// console.log(students);




// Strings
// const text = "   Learning JavaScript is fun   ";
// console.log(text.trim());      //"Learning JavaScript is fun"
// console.log(text.includes("Java")); //true
// console.log(text.toUpperCase());
// console.log(text.toLowerCase());
// console.log(text.indexOf("fun"));


// //JSON
// const student = {
//     name : "Amina",
//     age : 23,
//     courses : ["Maths", "Physics", "Web Development"]
// };

// const json = JSON.stringify(student);
// console.log(student);
// console.log(typeof json);


// error handling
/* 
1. Syntax error ---> happens before the program runs eg due to a missing bracket or coma,
2. Runtime Error ---> happens while the program runs  eg calling a function that does not exist.
3. Logical errors ---> program runs but give worng answers
*/


// try ---- and catch-----

try {
    const data = JSON.parse("{ Json String }");
    console.log(data);
}catch (error) {
    console.log("Could not read the data");
    console.log(error.name);
    console.log(error.message);
}finally {
    console.log("Success.");
}


