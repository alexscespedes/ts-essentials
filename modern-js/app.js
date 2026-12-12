"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Spread Operators
const hobbies = ["Sports", "Cooking"];
const activeHobbies = ["Hiking"];
activeHobbies.push(...hobbies);
console.log(activeHobbies);
const person = {
    firstName: "Max",
    age: 30,
};
const copiedPerson = { ...person };
// Rest Parameters
const add = (...numbers) => {
    return numbers.reduce((curResult, curValue) => {
        return curResult + curValue;
    }, 0);
};
const addedNumbers = add(5, 10, 2, 3.7);
console.log(addedNumbers);
// Array-Object Destructuring
const [hobby1, hobby2, ...remainingHobbies] = hobbies;
const { firstName: userName, age } = person;
console.log(userName, age);
//# sourceMappingURL=app.js.map