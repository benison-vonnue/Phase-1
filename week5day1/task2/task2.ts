// Task 2 (40 min) - Everyday Types
// 592. Annotate 20 variables: string, number, boolean, null, undefined, symbol, bigint, any (then replace with a better type), unknown, never, void, object, array, and tuple
// 593. Write five functions with explicit parameter types and return types. Try omitting the return type -
// verify inference works for simple cases.
// 594. Show const vs let inference: const greeting = 'Hello' is the literal type 'Hello'; let is string
// 595. Write a function accepting string | number - use typeof guards to handle each case differentl

const var1: null = null;

const var2: string = "beni";

const var3: number = 123;

const var6: number = 12.3;

const var4: boolean = true;

const var5: boolean = false;

const var7: object = {};

let var8: undefined;

let var9: string | number = "ebin";

var9 = 123;

const var11: symbol = Symbol("hello");

const var12: bigint = 122231n;

function greet(name: string = "User"): string {
  return `Hello, ${name}`;
}

function sum(x: number, y: number) {
  return x + y;
}

function returnTotal(...params: Array<number>): number {
  return params.reduce((acc, cur) => acc + cur, 0);
}

const var13: number = returnTotal(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

const greeting = "Hello";

function getItem(id: number | string) {
  return typeof id === "string" ? parseInt(id) : id;
}
