// Task 7 (50 min) - Conditional & Infer Types
// 648. Write IsArray<T> = T extends any[] ? true : false
// 649. Write Flatten<T> = T extends Array<infer Item> ? Item : T
// 650. Write Awaited<T> = T extends Promise<infer U> ? Awaited<U> : T - recursive Promise
// unwrapping
// 652. Find TypeScript's built-in lib.es5.d.ts in node_modules and read five utility type definitions
// 651. Implement Parameters<T> and ReturnType<T> from scratch using infer

type IsArray<T> = T extends any[] ? true : false;

type TestArray = IsArray<string[]>;

let isDummyArr: TestArray = true;

console.log(isDummyArr);

type Flatten<T> = T extends Array<infer Item> ? Item : T;

type DummyNestedArr = Array<Array<number>>;

const dummyNestedArr: DummyNestedArr = [[1, 2, 3, 4]];

const secondDummy: Flatten<DummyNestedArr> = dummyNestedArr.flat();

console.log(secondDummy);

type MyAwaited<T> = T extends Promise<infer U> ? MyAwaited<U> : T;

type MyParameters<T> = T extends (...arg: infer Params) => any ? Params : never;

type MyReturnType<T> = T extends (...arg: never[]) => infer Return
  ? Return
  : never;

type Callback = (a: number, b: string) => boolean;

type CallbackParams = MyParameters<Callback>;

type CallbackReturns = MyReturnType<Callback>;

const params: CallbackParams = [12, "string"];

const returns: CallbackReturns = true;
