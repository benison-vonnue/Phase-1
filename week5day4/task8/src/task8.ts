import { HomePage } from "@components/home.js";
import { User } from "./types.js";
import { getRandomKey } from "@utils/random.js";

const user: User = {
  id: "someId",
  name: "Some Name",
  email: "some@email.com",
  address: "some, address",
  avatar: "some url",
};

console.log(getRandomKey(user));

console.log(HomePage());
