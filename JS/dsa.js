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