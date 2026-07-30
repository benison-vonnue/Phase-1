"use strict";
// Task 2 (40 min) - Everyday Types
// 592. Annotate 20 variables: string, number, boolean, null, undefined, symbol, bigint, any (then replace with a better type), unknown, never, void, object, array, and tuple
// 593. Write five functions with explicit parameter types and return types. Try omitting the return type -
// verify inference works for simple cases.
// 594. Show const vs let inference: const greeting = 'Hello' is the literal type 'Hello'; let is string
// 595. Write a function accepting string | number - use typeof guards to handle each case differentl
const var1 = null;
const var2 = "beni";
const var3 = 123;
const var6 = 12.3;
const var4 = true;
const var5 = false;
const var7 = {};
let var8;
let var9 = "ebin";
var9 = 123;
const var11 = Symbol("hello");
const var12 = 122231n;
function greet(name = "User") {
    return `Hello, ${name}`;
}
function sum(x, y) {
    return x + y;
}
function returnTotal(...params) {
    return params.reduce((acc, cur) => acc + cur, 0);
}
const var13 = returnTotal(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);
const greeting = "Hello";
function getItem(id) {
    return typeof id === "string" ? parseInt(id) : id;
}
