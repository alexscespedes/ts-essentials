interface Authenticatable {
  email: string;
  password: string;

  login(): void;
  logout(): void;
}

function authenticate(user: Authenticatable) {
  user.login();
}

interface AuthenticatableAdmin extends Authenticatable {
  role: "admin" | "superadmin";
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

class AuthenticatableUser implements Authenticatable {
  constructor(
    public userName: string,
    public email: string,
    public password: string,
  ) {}
  login(): void {
    throw new Error("Method not implemented.");
  }
  logout(): void {
    throw new Error("Method not implemented.");
  }
}
