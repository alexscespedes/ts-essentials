// class User {
//   name: string;
//   age: number;

//   constructor(n: string, a: number) {
//     this.name = n;
//     this.age = a;
//   }
// }

class User {
  readonly hobbies: string[] = [];
  constructor(
    public name: string,
    public age: number,
  ) {}

  greet() {
    console.log("My age: " + this.age);
  }
}

const max = new User("Max", 36);
const fred = new User("Fred", 29);

max.hobbies.push("test");

console.log(max, fred);
