"use strict";
// Task 7 (50 min) - Conditional & Infer Types
// 648. Write IsArray<T> = T extends any[] ? true : false
// 649. Write Flatten<T> = T extends Array<infer Item> ? Item : T
// 650. Write Awaited<T> = T extends Promise<infer U> ? Awaited<U> : T - recursive Promise
// unwrapping
// 652. Find TypeScript's built-in lib.es5.d.ts in node_modules and read five utility type definitions
// 651. Implement Parameters<T> and ReturnType<T> from scratch using infer
let isDummyArr = true;
console.log(isDummyArr);
const dummyNestedArr = [[1, 2, 3, 4]];
const secondDummy = dummyNestedArr.flat();
console.log(secondDummy);
