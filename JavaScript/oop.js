// // // OOP
// // const dog = {
// //     name: 'Rex',
// //     speak() {
// //         console.log(`${this.name} says woof!`);
// //     }

// // }
// // dog.speak(); // Output: "Rex says woof!"


// // // Using a constructor function
// // //a constructor function is a special type of function that is used to create and initialize objects. It is called with the 'new' keyword, which creates a new instance of the object and sets the context of 'this' to that new instance.
// // function Dog(name) {
// //     this.name = name;
// // }

// // const myDog = new Dog('Buddy');
// // myDog.speak(); // Output: "Buddy says woof!"

// // //object.create() - a method that creates a new object with the specified prototype object and properties. It allows you to create objects that inherit from other objects, enabling you to create a prototype chain and share properties and methods between objects.
// // const dogPrototype = {
// //     speak() {
// //         console.log(`${this.name} says woof!`);
// //     }
// // };
// // const myDogPrototype = Object.create(dogPrototype);
// // myDogPrototype.name = 'Buddy';
// // myDogPrototype.speak(); // Output: "Buddy says woof!"


// // //class - a class is a blueprint for creating objects with shared properties and methods. It provides a more structured and organized way to define objects compared to constructor functions.
// // // Object-oriented programming (OOP) is a programming paradigm that uses objects to represent data and methods to manipulate that data. In JavaScript, classes are a way to create objects with shared properties and methods.
// // //an object is an instance of a class, which means it is created based on the blueprint defined by the class. Each object can have its own unique values for the properties defined in the class, while still sharing the same methods.
// // // A methosd is a function that is associated with an object or class. In JavaScript, methods are defined within the class or object and can be called on instances of that class or object.
// // class DogClass {
// //     constructor(name) {
// //         this.name = name;
// //     }
// //     speak() {
// //         console.log(`${this.name} says woof!`);
// //     }
// // }
// // const myDogClass = new DogClass('Buddy');   
// // myDogClass.speak(); // Output: "Buddy says woof!"   


// // class Animal {
// //     constructor(name) {
// //         this.name = name;
// //     }
// //     speak() {
// //         console.log(`${this.name} makes a sound.`);
// //     }
// //     move() {
// //         console.log(`${this.name} is moving.`);
// //     }
// //     eat() {
// //         console.log(`${this.name} is eating.`);
// //     }
// // }
// // const myAnimal = new Animal('Generic Animal');
// // myAnimal.speak(); // Output: "Generic Animal makes a sound."
// // myAnimal.move(); // Output: "Generic Animal is moving."
// // myAnimal.eat(); // Output: "Generic Animal is eating."

// // // simple bank

// class BankAccount {
//     constructor(owner, balance = 0) {
//         this.owner = owner;
//         this.balance = balance;
//         this.transactionHistory = [];
//     }
//     deposit(amount) {
//         if (amount <= 0) {
//             throw new Error('Deposit amount must be positive.');
//         }
//         this.balance += amount;
//         this.transactionHistory.push({ type: 'deposit', amount });
//         return this     //allow method chaining by returning the instance of the class itself.
//     }
//     withdraw(amount) {
//         if (amount > this.balance) {
//             throw new Error('Insufficient funds.');
//         }
//         this.balance -= amount;
//         this.transactionHistory.push({ type: 'withdrawal', amount });
//         return this;     //allow method chaining by returning the instance of the class itself.
//     }
//     summary() {
//        return `Account owner: ${this.owner}, Balance: Ksh.${this.balance}`;
//     }
// }
// const myAccount = new BankAccount('John Doe', 1000);
// myAccount.deposit(500).withdraw(200);
// console.log(myAccount.summary());
// myAccount.deposit(200); // Throws an error: "Deposit amount must be positive."
// myAccount.withdraw(1000); // Throws an error: "Insufficient funds."



// //Getters and Setters
// // Getters and setters are special methods in JavaScript classes that allow you to define how to access and modify the properties of an object. They provide a way to encapsulate the internal state of an object and control how it is accessed or modified.
// // A getter is a method that retrieves the value of a property, while a setter is a method that sets the value of a property. Getters and setters are defined using the 'get' and 'set' keywords, respectively.


// class Temperature {
//     constructor(celsius) {
//         this.celsius = celsius;
//     }
//     get fahrenheit() {
//         return this.celsius * 9 / 5 + 32;
//     }
//     set fahrenheit(value) {
//         this.celsius = (value - 32) * 5 / 9;
//     }
// }
// const temp = new Temperature(100);
// console.log(temp.fahrenheit); // Output: 212
// temp.fahrenheit = 86;
// console.log(temp.celsius); // Output: 30



//Inheritance
// Parent class and the child class
// the 'extends' keyword will be used to show inheritance

class Animal {
    constructor (name) {
        this.name = name;

    }
    eat() {
        console.log(`${this.name} is eating.`);
    }
    speak() {
        console.log(`${this.name} makes a sound.`);
    }
}
class Dog extends Animal {
    constructor(name, breed) {
        super(name); // Call the parent class constructor
        this.breed = breed;
    }
    speak() {
        console.log(`${this.name} barks.`);
    }
}

const bosco = new Dog('Bosco', 'German Shepherd');
bosco.eat(); // Output: "Bosco is eating."
bosco.speak(); // Output: "Bosco barks."

//method overriding - when a child class provides a specific implementation of a method that is already defined in its parent class. The child class method overrides the parent class method, allowing the child class to provide its own behavior while still inheriting the properties and methods of the parent class.

class Cat extends Animal {
    constructor(name, color) {
        super(name); // Call the parent class constructor
        this.color = color;
    }
    speak() {
        console.log(`${this.name} meows.`);
    }
}

const whiskers = new Cat('Whiskers', 'Gray');
whiskers.eat(); // Output: "Whiskers is eating."
whiskers.speak(); // Output: "Whiskers meows."


//Polymorphism
// polymorphism means many forms 
class Shape {
    area() {
        throw new Error('Method "area()" must be implemented.');
    }
    describe() {
        return `${this.constructor.name} with area: ${this.area()}`;
    }
}
class Circle extends Shape {
    constructor(radius) {
        super();
        this.radius = radius;
    }
    area() {
        return Math.PI * this.radius ** 2;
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
    constructor(side) {
        super(side, side);
    }   

}
const shapes = [new Circle(5), new Rectangle(4, 6), new Square(3)];
shapes.forEach(shape => {
console.log(shape.describe());
});




// Encapsulation
// Encapsulation is the concept of bundling data (properties) and methods (functions) that operate on that data into a single unit, typically a class. It restricts direct access to some of an object's components, which can prevent the accidental modification of data. In JavaScript, encapsulation can be achieved using private fields and methods.

class BankAccountEncapsulated {
    constructor(balance) {
        this._balance = balance; // Private property (conventionally indicated by an underscore)
    }
}
const account = new BankAccountEncapsulated(1000);

account._balance = -500; // Attempt to set a negative balance
console.log(account._       .
    balance); // Output: 1000 (balance remains unchanged due to encapsulation)