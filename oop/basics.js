"use strict";
// class User {
//   name: string;
//   age: number;
Object.defineProperty(exports, "__esModule", { value: true });
//   constructor(n: string, a: number) {
//     this.name = n;
//     this.age = a;
//   }
// }
class User {
    name;
    age;
    hobbies = [];
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    greet() {
        console.log("My age: " + this.age);
    }
}
const max = new User("Max", 36);
const fred = new User("Fred", 29);
max.hobbies.push("test");
console.log(max, fred);
//# sourceMappingURL=basics.js.map