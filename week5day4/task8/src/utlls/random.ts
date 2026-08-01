import { User } from "../types.js";

export function getRandomKey(user: User): string {
  const key = Object.keys(user);
  return key[Math.floor(Math.random() * key.length)];
}
