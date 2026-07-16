// Task 1 (40 min) - First Tests - Matchers & Assertions
// 508. Install Jest (npm install --save-dev jest). Run npx jest --init to scaffold config.
// 509. Write tests for pure utilities from Week 3: chunk, zip, groupBy, pipe, compose, curry, partial - at
// least three tests each (happy path, edge case, error case)
// 510. Use: toBe, toEqual, toThrow, toBeTruthy, toBeFalsy, toContain, toHaveLength, toBeCloseTo
// 511. Aim for 100% coverage on utils before moving to mocks

export function pipe(...funcs) {
  return (x) => funcs.reduce((acc, cur) => cur(acc), x);
}
//
// function double(x) {
//   return x * 2;
// }
//
// function addOne(x) {
//   return x + 1;
// }
//
// console.log(pipe(double, addOne)(5) === 11); // true
// console.log(pipe(double, addOne)(2) === 5); // true
// console.log(pipe(double, addOne)(11) === 121); // false
//
export function compose(...funcs) {
  return (x) => funcs.reverse().reduce((acc, cur) => cur(acc), x);
}
//
// console.log(compose(double, addOne)(5) === 12); // true
// console.log(compose(double, addOne)(6) === 14); // true
// console.log(compose(double, addOne)(8) === 16); // false
//
export function curry(func) {
  return function curried(...args) {
    if (args.length >= func.length) {
      return func.apply(this, args);
    } else {
      return function (...args2) {
        return curried.apply(this, args.concat(args2));
      };
    }
  };
}
//
// console.log(curry((a, b, c) => a + b + c)(1)(2)(3) === 6); // true
// console.log(curry((a, b, c) => a + b + c)(2)(4)(6) === 12); // true
// console.log(curry((a, b, c) => a + b + c)(3)(6)(9) === 18); // true
//
export function partial(fn, ...presentArgs) {
  return (...remainingArgs) => fn(...presentArgs, ...remainingArgs);
}
//
// function volume(b, l, h) {
//   return b * l * h;
// }
//
// const getVolume = partial(volume, 2, 3);
//
// console.log(getVolume(1) === 6); // true
// console.log(getVolume(2) === 12); // true
// console.log(getVolume(3) === 20); // true

// orders = [
//   { orderId: 1, items: ["item1", "item2", "item3"] },
//   { orderId: 2, items: ["item4", "item2", "item5", "item6"] },
//   { orderId: 3, items: ["item8", "item7", "item9"] },
// ];
//
// const flattedOrders = orders.flatMap((order) => {
//   return order.items.map((item) => {
//     return {
//       orderId: order.orderId,
//       item: item,
//     };
//   });
// });
//
// console.log(flattedOrders);
//
// logs = ["error: log1", "log: log2", "log: log3", "error: log4", "log: log5"];
//
// const errorLog = logs.findLast((log) => log.startsWith("error"));
// const errorIndex = logs.findLastIndex((log) => log.startsWith("error"));

// console.log(errorLog, errorIndex);

export const chunk = (array, size) => {
  return Array.from({ length: Math.ceil(array.length / size) }, (_, i) =>
    array.slice(i * size, i * size + size),
  );
};
export const zip = (...arrays) => {
  const minLength = Math.min(...arrays.map((arr) => arr.length));
  return Array.from({ length: minLength }, (_, i) =>
    arrays.map((arr) => arr[i]),
  );
};

export const groupBy = (arr, keyFn) => {
  const result = {};
  arr.map((each) => {
    const fncResult = keyFn(each);
    result[fncResult] = Object.hasOwn(result, fncResult)
      ? [...result[fncResult], each]
      : [each];
  });
  return result;
};

export const returnsHello = () => {
  return "Hello, Benison";
};
//
// const groupedResult = groupBy(logs, (each) =>
//   each.startsWith("error") ? "error" : "log",
// );
//
// console.log(groupedResult);
