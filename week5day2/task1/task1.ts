// Task 1 (40 min) - Generic Functions & Constraints
// 622. Write identity<T>(arg: T): T. Test with string, number, custom types.
// 623. Write first<T>(arr: T[]): T | undefined returning the first element of any array
// 624. Write fetchData<T>(url: string): Promise<T> that parses the response as T
// 625. Write getProperty<T, K extends keyof T>(obj: T, key: K): T[K] - the typed property accessor
// 626. Build a generic Queue<T> class with enqueue, dequeue, peek, isEmpty

function identity<T>(arg: T): T {
  return arg;
}

console.log(typeof identity<number>(1));

function first<T>(arr: T[]): T | undefined {
  return arr[0];
}

async function fetchData<T>(url: string): Promise<T> {
  const res = await fetch(url);
  const data: T = await res.json();
  return data;
}

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

type Student = {
  name: string;
  class: string;
  rollNo: string;
};

const student: Student = {
  name: "Benison",
  class: "S8 CSE",
  rollNo: "21",
};

console.log(getProperty(student, "name"));

class Queue<T> {
  container: Array<T> = [];
  enqueue(item: T) {
    this.container.push(item);
  }
  dequeue(): T | undefined {
    return this.container.shift();
  }
  peek(): T | undefined {
    return this.container[0];
  }
  isEmpty(): boolean {
    return this.container.length === 0;
  }
}
