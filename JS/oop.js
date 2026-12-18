//Object Oriented Programming

//OOP organizes code around objects and bundle data(properties) and behavior(methods) together.
// properties of OOP
/*
1. Class - a blueprint ---eg design of a house
2. Object (instance) - a thing made from the blueprint(class) -- eg Your specific house
3. Property - Data an object holds eg color of the house, number of floors etc
4. Method - An action an object can do  eg Doors open
*/

const dog = {
    name : "Bosco",
    speak() {
        console.log(`${this.name} is barking`);
    }
};

const cat = {
    name: "Misky",
    speak: dog.speak     //borrowing the same function
};

dog.speak();
cat.speak();

// Classes
// A constructor - a special function that gives attribute to the class
// 'this' keyword is used to initialize the object in a constructor

class Player {
    constructor(name) {
        this.name = name;  // Initialization
        this.health = 100; 
    }
    hit(damage){
        this.health -= damage;
        console.log(`${this.name} now has ${this.health} health`);
    }
    isAlive() {
        return this.health > 0;
    }
}
const p1 = new Player("Brian");
const p2 = new Player("Hassan");

p1.hit(40);
console.log(p1.isAlive());
console.log(p2.health);
console.log(p1 instanceof Player)

// example of a bank trnasaction
class BankAccount {
    constructor(owner, balnce = 0) {
        this.owner = owner;
        this.balance = balnce;
        this.transactions = [];
    }
    deposit(amount) {
        if (amount <= 0) {
            throw new Error("Deposit must be positive");
        }
        this.balance += amount;
        this.transactions.push({ type: "deposit", amount});
        return this;  // method chaining
    }
    withdraw(amount) {
        if (amount > this.balance) {
            throw new Error("Insufficient funds");
        }
        this.balance -= amount;
        this.transactions.push({ type : "withdraw", amount });
    }
    summary() {
        return `${this.owner}: balance ${this.balance}`;
    }

}
const account = new BankAccount("Moses", 1000);
account.deposit(500);
account.withdraw(200);
account.deposit(100);

console.log(account.summary());
console.log(account.transactions.length);


// Pilars of OOP
/*
1. Inheritance
2. Abstraction
3. Encapsulation
4. Polymorphism
*/

// GETTERS AND SETTERS

// is a property of class from outside but runs code when you read or write

class Temperature {
    constructor(celsius) {
        this.celsius = celsius;
    }
    get farenheit() {                     // read temperature
        return this.celsius * 9/5 + 32;
    }
    set farenheit(value) {                // write temperature
        this.celsius = (value - 32) *5/9 
    }
}
const temp = new Temperature(25);
console.log(temp.farenheit);
temp.farenheit = 212;
console.log(temp.celsius);


// !. Inheritance
// inheritance is an attribute of OOP that allows the properties of a child class inherit the properties of a parent class
// keyword 'extends' defines inheritance 
// keword 'super' initializes attributes of the parent

class Animal {
    constructor(name) {
        this.name = name;
    }
    eat() {
        console.log(`${this.name} is eating!`);

    }
    speak() {
        console.log(`${this.name} makes a sound`);
    }
}
class Dog extends Animal {
    constructor(name, breed){
        super(name);
        this.breed = breed
    }
    fetch() {
        console.log(`${this.name} fetches the ball`);
    }
}
const rex = new Dog("Rex", "German Shephered");
rex.eat();
rex.speak();
rex.fetch();

//Method Overriding
// this is having the same exact methods of a parent class as a child class but giving the different attribute in the child class

class Dog1 extends Animal{
    speak() {
        console.log(`${this.name} is barking: woof! woof!`);

    }

}
class Cat extends Animal {
    speak() {
        super.speak();          // will run the parent version
        console.log(`${this.name} meows!`); // will overite the parent and give its own
    }
}
 new Dog1("Bosco").speak();
 new Cat("Misky").speak();



 //Polymorphism 
 // - this means many forms  - diffrent classes respond to the same method call in their own way. 
class Shape {
    area() {
        throw new Error("subclasses MUST implement area()");
    }
    describe() {
        return `${this.constructor.name} with area ${this.area().toFixed(2)}`;
    }
 }
class Circle extends Shape {
    constructor(radius) {
        super();
        this.radius = radius;
    }
    area(){
        return Math.PI * this.radius * this.radius;
    }
 }
 class Rectangle extends Shape {
    constructor(width, height) {
        super();
        this.width = width;
        this.height = height;
    }
    area() {
        return this.width * this.height;
    }
 }
class Square extends Rectangle {
    constructor(side){
        super(side, side);
    }
}
const shapes = [new Circle(3), new Rectangle(4,5), new Square(6)];

for (const shape of shapes) {
    console.log(shape.describe());
}
const totalArea = shapes.reduce((sum, s) => sum + s.area(), 0);
console.log(totalArea.toFixed(2));





//Encapsultion
// Encapsulation means keeping an object's internal data hidden, and allowing access only through well-defined methods. 
// example: -- Think of a car you can use pedal wheels, not the fuel injectors. 

// Private fields 
// in OOP a name beginning with # means it is private. 
class SafeAccount {
    #balance = 0;
    #history = []; 
    constructor(owner, inital = 0) {

        this.owner = owner;
        if (inital > 0) this.deposit(inital);
    }
    deposit(amount) {
        if (amount <= 0) throw new Error("Deposit amount MUST be positive");
        this.#balance += amount;
        this.#record("deposit", amount);
    }
    withdraw(amount) {
        if (amount <= 0) throw new Error("Withdrawal must be positive");
        if (amount > this.#balance) throw new Error("Insufficient funds");
        
        this.#balance -= amount;
        this.#record("withdraw", amount);
    }
    get balance() {
        return this.#balance;
    }
    get history() {
        return [...this.#history];
    }
    #record(type, amount) {
        this.#history.push({ type, amount });
    }
}
const acc = new SafeAccount("Michael Ouma", 5000)
acc.deposit(200);
acc.withdraw(800);
console.log(acc.balance);
console.log(acc.history);

acc.balance = 2000
console.log(acc.balance)


// Abstraction 
// this means exposing a simple interface and hiding the complicated details. (Data Hiding). 
// This helps split code accross files. 

export class SafeAccount {
    #balance = 0;

    constructor(owner) {
        this.owner = owner

    }
    deposit(amount) {
        if (amount <= 0) throw new Error("Deposit must be positive");
        this.#balance += amount;
    }
    withdraw(amount) {
        if (amount > this.#balance) throw new Error("Insufficient Funds");
        this.#balance -= amount;
    }
    get balance() {
        return this.#balance;
    }
}
export const BANK_NAME = "ABC Bank";






