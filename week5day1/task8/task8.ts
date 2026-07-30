// Task 8 (45 min) - Strict Mode Deep Dive
// 618. Enable each strict flag individually and explain what it catches: noImplicitAny, strictNullChecks,
// strictFunctionTypes, noUncheckedIndexedAccess
// 619. Show a real bug strictNullChecks catches: function may return undefined, used without null
// check
// 620. Show a real bug noUncheckedIndexedAccess catches: arr[0] accessed without length check
// 621. Document enabled options and why in TS_DECISIONS.md

interface User {
  id: string;
  name: string;
  age: number;
}

const users: Array<User> = [];

function findById(id: string): User {
  return users.find((user: User) => user.id === id);
}

function findFirst(): User {
  return users[23];
}
