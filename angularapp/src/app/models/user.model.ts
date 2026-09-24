// class (not interface) so we can do "new User()" in the registration form
export class User {
  userId?: number;
  email: string = '';
  password: string = '';
  username: string = '';
  mobileNumber: string = '';
  userRole: string = '';   // "ADMIN" or "USER"
}
