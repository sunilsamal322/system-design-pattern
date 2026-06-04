import { UserBuilder } from "./UserBuilder";

const user = new UserBuilder()
  .setName("John Doe")
  .setEmail("john.doe@example.com")
  .setMobile("1234567890")
  .setAddress("123 Main St")
  .build();
