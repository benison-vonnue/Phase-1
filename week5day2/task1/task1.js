"use strict";
// Task 1 (40 min) - Generic Functions & Constraints
// 622. Write identity<T>(arg: T): T. Test with string, number, custom types.
// 623. Write first<T>(arr: T[]): T | undefined returning the first element of any array
// 624. Write fetchData<T>(url: string): Promise<T> that parses the response as T
// 625. Write getProperty<T, K extends keyof T>(obj: T, key: K): T[K] - the typed property accessor
// 626. Build a generic Queue<T> class with enqueue, dequeue, peek, isEmpty
function identity(arg) {
    return arg;
}
console.log(typeof identity(1));
function first(arr) {
    return arr[0];
}
async function fetchData(url) {
    const res = await fetch(url);
    const data = await res.json();
    return data;
}
function getProperty(obj, key) {
    return obj[key];
}
const student = {
    name: "Benison",
    class: "S8 CSE",
    rollNo: "21",
};
console.log(getProperty(student, "name"));
