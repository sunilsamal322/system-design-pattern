import { User } from "./User";

export class UserBuilder {
  private name!: string;
  private email?: string;
  private mobile?: string;
  private address?: string;

  setName(name: string): UserBuilder {
    this.name = name;
    return this;
  }

  setEmail(email: string): UserBuilder {
    this.email = email;
    return this;
  }

  setMobile(mobile: string): UserBuilder {
    this.mobile = mobile;
    return this;
  }

  setAddress(address: string): UserBuilder {
    this.address = address;
    return this;
  }

  build(): User {
    return new User(this.name, this.email, this.mobile, this.address);
  }
}
