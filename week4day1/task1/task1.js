// Task 1 (40 min) - Higher-Order Function Utilities
// 445. Implement pipe(fn1, fn2, ...) - composes left to right: pipe(double, addOne)(5) === 11
// 446. Implement compose(fn1, fn2, ...) - composes right to left
// 447. Implement curry(fn) - converts multi-argument to unary chain: curry((a,b,c) => a+b+c)(1)(2)(3) === 6
// 449. Test all four with at least three examples each
// 448. Implement partial(fn, ...presetArgs) - partially applies arguments

function pipe(...funcs) {
  return (x) => funcs.reduce((acc, cur) => cur(acc), x);
}

function double(x) {
  return x * 2;
}

function addOne(x) {
  return x + 1;
}

console.log(pipe(double, addOne)(5) === 11); // true
console.log(pipe(double, addOne)(2) === 5); // true
console.log(pipe(double, addOne)(11) === 121); // false

function compose(...funcs) {
  return (x) => funcs.reverse().reduce((acc, cur) => cur(acc), x);
}

console.log(compose(double, addOne)(5) === 12); // true
console.log(compose(double, addOne)(6) === 14); // true
console.log(compose(double, addOne)(8) === 16); // false

function curry(func) {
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

console.log(curry((a, b, c) => a + b + c)(1)(2)(3) === 6); // true
console.log(curry((a, b, c) => a + b + c)(2)(4)(6) === 12); // true
console.log(curry((a, b, c) => a + b + c)(3)(6)(9) === 18); // true

function partial(fn, ...presentArgs) {
  return (...remainingArgs) => fn(...presentArgs, ...remainingArgs);
}

function volume(b, l, h) {
  return b * l * h;
}

const getVolume = partial(volume, 2, 3);

console.log(getVolume(1) === 6); // true
console.log(getVolume(2) === 12); // true
console.log(getVolume(3) === 20); // true
