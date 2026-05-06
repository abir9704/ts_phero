"use strict";
// class User {
//   name: string;
//   age: number;
//   constructor(name: string, age: number) {
//     this.name = name;
//     this.age = age;
//   }
//   greet(): string {
//     return `Hello, my name is ${this.name}`;
//   }
// }
class User {
    name;
    age;
    //   name: string;
    //   age: number;
    constructor(name, age) {
        this.name = name;
        this.age = age;
        this.name = name;
        this.age = age;
    }
    greet() {
        return `Hello, my name is ${this.name}`;
    }
}
const user1 = new User("Abir", 25);
const user2 = new User("andrew", 27);
console.log(user2.name);
console.log(user1.name);
console.log(user1.greet());
