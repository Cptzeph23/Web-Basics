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
+- n