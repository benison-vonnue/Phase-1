"use strict";
// Task 4 (50 min) - Mapped Types
// 636. Implement Readonly<T> from scratch: type MyReadonly<T> = { readonly [K in keyof T]: T[K] }
// 637. Implement Partial<T> from scratch
// 638. Build a DeepPartial<T> type that makes all nested properties optional using recursion
// 639. Use keyof and typeof in combination to type a safe object property accessor
const user = {
    id: "some id",
    name: "some name",
    createdAt: "today",
    avatar: "some url",
};
function getProperty(obj, key) {
    return obj[key];
}
console.log(getProperty(user, "id"));
