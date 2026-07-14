import {
  zip,
  chunk,
  groupBy,
  pipe,
  compose,
  curry,
  partial,
  returnsHello,
} from "./task1.js";

test("chuck function test", () => {
  expect(chunk([1, 2, 3, 4, 5, 6, 7], 2)).toEqual([
    [1, 2],
    [3, 4],
    [5, 6],
    [7],
  ]);
});

test("zip function test", () => {
  expect(zip(["a", "b"], [1, 2])).toHaveLength(2);
});

test("group by function test", () => {
  expect(
    groupBy(
      ["error: log1", "log: log2", "log: log3", "error: log4", "log: log5"],
      (each) => (each.startsWith("error") ? "error" : "log"),
    ),
  ).toEqual({
    error: ["error: log1", "error: log4"],
    log: ["log: log2", "log: log3", "log: log5"],
  });
});

function double(x) {
  return x * 2;
}

function addOne(x) {
  return x + 1;
}

test("pipe function test", () => {
  expect(pipe(double, addOne)(5)).toBe(11);
});

test("compose function test", () => {
  expect(compose(double, addOne)(5) === 11).toBeFalsy();
});

test("curry function test", () => {
  expect(curry((a, b, c) => a + b + c)(1)(2)(3) === 6).toBeTruthy();
});

function volume(b, l, h) {
  return b * l * h;
}

test("partial function test", () => {
  expect(partial(volume, 2, 3)(1)).toBeCloseTo(6);
});

test("test contains", () => {
  expect(returnsHello()).toContain("Hello");
});
