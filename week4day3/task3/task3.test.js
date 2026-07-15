// Task 3 (45 min) - Async Tests & Timer Mocks
// 515. Write async tests with async/await: fetchJSON resolves with data, rejects with HttpError on
// non-200
// 516. Use jest.useFakeTimers() to test debounce: call 10 times rapidly, verify underlying function
// called once after the delay
// 517. Test memoize: verify wrapped function called once for repeated input, twice for two different
// inputs
// 518. Test AbortController timeout fires after configured duration using jest.advanceTimersByTime()

import { fetchJSON, debounce, memoize } from "./task3.js";

jest.useFakeTimers();
jest.spyOn(global, "setTimeout");

const mockData = { id: 1, name: "Example" };
test("mock fetch function success", async () => {
  jest.spyOn(global, "fetch").mockResolvedValueOnce({
    json: async () => mockData,
    ok: true,
  });
  const data = await fetchJSON("/example");
  expect(data).toEqual(mockData);
});
test("mock fetch http error", async () => {
  jest.spyOn(global, "fetch").mockResolvedValueOnce({
    json: async () => mockData,
    ok: false,
  });
  await expect(fetchJSON("/example")).rejects.toThrow("HTTP Error");
});

test("execute just once", () => {
  const func = jest.fn(() => console.log("hello"));
  let debouncedFunc = debounce(func);
  for (let i = 0; i < 10; i++) {
    debouncedFunc();
  }
  jest.runAllTimers();
  expect(func).toHaveBeenCalledTimes(1);
});

const func = jest.fn((x) => console.log(x));
memoizedFunc = memoize(func);
test("calling with same arguments", () => {
  memoizedFunc(10);
  memoizedFunc(10);
  expect(func).toHaveBeenCalledTimes(1);
});
test("calling with different Arguments", () => {
  memoizedFunc(11);
  memoizedFunc(12);
  expect(func).toHaveBeenCalledTimes(3);
});

test("timeout fires", async () => {
  let delay = 2000;
  let url = "https://jsonplaceholder.typicode.com/posts";
  const controller = new AbortController();
  let response = fetchJSON(url, {
    signal: controller.signal,
  });
  setTimeout(() => {
    controller.abort();
  }, delay);
  jest.advanceTimersByTime(delay);
  await expect(response).rejects.toThrow();
});
