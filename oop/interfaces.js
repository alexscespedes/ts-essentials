"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function authenticate(user) {
    user.login();
}
// let user: Authenticatable;
// user = {
//   email: "test@example.com",
//   password: "abc1",
//   login() {
//     // create a session
//   },
//   logout() {
//     // clear the session
//   },
// };
class AuthenticatableUser {
    userName;
    email;
    password;
    constructor(userName, email, password) {
        this.userName = userName;
        this.email = email;
        this.password = password;
    }
    login() {
        throw new Error("Method not implemented.");
    }
    logout() {
        throw new Error("Method not implemented.");
    }
}
//# sourceMappingURL=interfaces.js.map