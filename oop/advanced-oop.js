"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    _firstName = "";
    _lastName = "";
    //   constructor(
    //     private firstName: string,
    //     private lastName: string,
    //   ) {}
    // Setters
    set firstName(name) {
        if (name.trim() === "") {
            throw new Error("Invalid name.");
        }
        this._firstName = name;
    }
    set lastName(name) {
        if (name.trim() === "") {
            throw new Error("Invalid name.");
        }
        this._lastName = name;
    }
    // Getters
    get fullName() {
        return this._firstName + " " + this._lastName;
    }
    // STATIC
    static eid = "USER";
    static greet() {
        console.log("Hello!");
    }
}
console.log(User.eid);
User.greet();
// const alex = new User("Alex", "Sencion");
const alex = new User();
alex.firstName = "Alex";
alex.lastName = "SC";
alex.fullName;
console.log(alex.fullName);
class Employee extends User {
    jobTitle;
    constructor(jobTitle) {
        super();
        this.jobTitle = jobTitle;
        // super.firstName = "Max";
    }
    work() {
        // ...
        console.log(this._firstName);
    }
}
class UIElement {
    identifier;
    constructor(identifier) {
        this.identifier = identifier;
    }
    clone(targetLocation) { }
}
// let uiElement = new UIElement();
class SideDrawerElement extends UIElement {
    identifier;
    position;
    constructor(identifier, position) {
        super(identifier);
        this.identifier = identifier;
        this.position = position;
    }
}
//# sourceMappingURL=advanced-oop.js.map