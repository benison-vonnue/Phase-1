"use strict";
// Task 8 (45 min) - Strict Mode Deep Dive
// 618. Enable each strict flag individually and explain what it catches: noImplicitAny, strictNullChecks,
// strictFunctionTypes, noUncheckedIndexedAccess
// 619. Show a real bug strictNullChecks catches: function may return undefined, used without null
// check
// 620. Show a real bug noUncheckedIndexedAccess catches: arr[0] accessed without length check
// 621. Document enabled options and why in TS_DECISIONS.md
const users = [];
function findById(id) {
    return users.find((user) => user.id === id);
}
function findFirst() {
    return users[23];
}
