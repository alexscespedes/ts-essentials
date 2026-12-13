class User {
  protected _firstName: string = "";
  protected _lastName: string = "";
  //   constructor(
  //     private firstName: string,
  //     private lastName: string,
  //   ) {}

  // Setters
  set firstName(name: string) {
    if (name.trim() === "") {
      throw new Error("Invalid name.");
    }
    this._firstName = name;
  }

  set lastName(name: string) {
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
  constructor(public jobTitle: string) {
    super();
    // super.firstName = "Max";
  }

  work() {
    // ...
    console.log(this._firstName);
  }
}

abstract class UIElement {
  constructor(public identifier: string) {}

  clone(targetLocation: string) {}
}

// let uiElement = new UIElement();

class SideDrawerElement extends UIElement {
  constructor(
    public identifier: string,
    public position: "left" | "right",
  ) {
    super(identifier);
  }
}
