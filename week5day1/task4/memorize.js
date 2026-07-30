"use strict";
const memoize = (func) => {
    const map = new Map();
    return (...args) => {
        let key = args.join(",");
        if (!map.has(key)) {
            let value = func(...args);
            map.set(key, value);
        }
        return map.get(key);
    };
};
const testing = memoize((a, b) => {
    console.log(a + b);
    return a + b;
});
testing(1, 2);
testing(1, 2);
