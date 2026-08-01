import { HomePage } from "./components/home.js";
import { getRandomKey } from "./utlls/random.js";
const user = {
    id: "someId",
    name: "Some Name",
    email: "some@email.com",
    address: "some, address",
    avatar: "some url",
};
console.log(getRandomKey(user));
console.log(HomePage());
