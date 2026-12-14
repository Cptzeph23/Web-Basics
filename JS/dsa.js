// Data structures
//Linear Data Structure -- Arrays, Lists, Linked-List, Stacks, Queues
// Non-linear data structures -- Trees and Graphs
//1. Arrays -- is a linear data structure that can store any datatype  using indexing where the first item is index 0

const fruits = ["Apple", "Mango", "Banana", "Grapes"];
const scores = [85, 90, 76, 69, 80];
const mixed = ["Amina", 25, true, null];
const empty = [];

console.log(fruits);
console.log(fruits.length);


//Index Access
console.log(fruits[0]);   // the first item 
console.log(fruits[3])   // the 4th item
console.log(fruits[fruits.length - 1]) // the last item


// to change an item
fruits[2] = "Guava";
console.log(fruits)


// to add an item to the end of the arrya -- push() method
// to remove the last item -- pop() method
// to add to the start of the array -- unshift() method

fruits.push("Banana");
console.log(fruits);
fruits.unshift("BlueBerries");
console.log(fruits);
fruits.pop();
console.log(fruits);

//looing through the array
for (let i = 0; i< fruits.length; i++) {
    console.log(i, fruits[i]);
}

// sorting an arrya -- aranging
fruits.sort();
console.log(fruits);



// Array mapping --- transformation
const prices = [100, 180, 350];
prices[1] = 250;

const withTax = prices.map(prices => prices * 1.16);
console.log(withTax);

//change fruits to upper case
const fruitCase = fruits.map(fruits => fruits.toUpperCase());
console.log(fruitCase);

// to lower case
const fruitLower = fruits.map(fruits => fruits.toLowerCase());
console.log(fruitLower);


//Objects
const student = {
    name : "Amina",
    age : 23,
    gender : "Female",
    isEnrolled : true,
    units : ["Web Development", "Data Analysis", "Mathematics"]
};
console.log(student);
//Using the dot notation to read and change properties of objects

console.log(student.name);
console.log(student.gender);
student.email = "amina23@gmail.com";

console.log(student);

const person = {
    firstName : "Moses",
    lastName : "Omollo",
    fullName() {
        return `${this.firstName} ${this.lastName}`;
    }
};
console.log(person.fullName());

//Nested Objects
const user = {
    name : "Brian",
    address : {
        city : "Nairobi",
        Country : "Kenya"
    }
};

console.log(user.address.city);
console.log(user.address.phone);


// Strings, Set, Map & JSON
const text = "     JavaScript Programming    ";

console.log(text);

console.log(text.trim());
console.log(text.trim().toLowerCase());
console.log(text.trim().toUpperCase());
console.log(text.indexOf("JavaScript"));
console.log(text.trim().replace("Programming", "Language"));


// JSON
console.log(typeof student);
const student1 = {name: "Kelvin", age : 20, courses : ["Math", "English", "Computer"]};
const json = JSON.stringify(student1);
console.log(student1);
console.log(typeof json);


//Exception Handling
//Try and Catch
// const data1 = JSON.parse("{ this is not a valid Json ");
// console.log(data1);
try {
    const data = JSON.parse("{ this is not a valid Json ");
    console.log(data);
} catch (error) {
    console.log("could not read the data");
    console.log(error.name);
    console.log(error.message);
} finally {
    console.log("This always runs successfully");
}







