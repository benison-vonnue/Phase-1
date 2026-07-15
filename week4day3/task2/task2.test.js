// Task 2 (45 min) - Mock Functions - jest.fn() & jest.spyOn()
// 512. Test EventEmitter: mock listeners with jest.fn(). Verify emit calls each with correct args using
// toHaveBeenCalledWith.
// 513. Use jest.spyOn(global, 'fetch') to mock fetch in tests for fetchJSON - test success path, HTTP
// error (ok = false), network failure (rejects)
// 514. Use jest.fn().mockImplementationOnce() to test retry logic: first call fails, second succeeds

import { EventEmitter, fetchJSON } from "./task2.js";

class UserStore extends EventEmitter {
  constructor() {
    super();
  }
}

const userStore = new UserStore();

test("demonstrate jest.fn", () => {
  const mockCallback = jest.fn();

  userStore.on("userAdded", mockCallback);

  userStore.emit("userAdded", 1);

  expect(mockCallback).toHaveBeenCalledWith(1);
});

test("fetches data from an API endpoint", async () => {
  const mockData = {
    userId: 1,
    id: 1,
    title:
      "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
    body: `quia et suscipit suscipit recusandae consequuntur expedita et cum reprehenderit molestiae ut ut quas totam nostrum rerum est autem sunt rem eveniet architecto`,
  };
  jest.spyOn(global, "fetch").mockResolvedValueOnce({
    json: async () => mockData,
    status: 200,
  });

  const data = await fetchJSON("https://jsonplaceholder.typicode.com/posts/1");

  expect(data).toEqual(mockData);

  expect(fetch).toHaveBeenCalledWith(
    "https://jsonplaceholder.typicode.com/posts/1",
  );
});

test("test mockImplementationOnce", async () => {
  const mockFetchData = jest
    .fn()
    .mockImplementationOnce(() => Promise.reject(new Error("Network Timeout")))
    .mockImplementationOnce(() => Promise.resolve({ data: "Success!" }));

  // Test suite simulation
  await expect(mockFetchData()).rejects.toThrow("Network Timeout"); // Call 1 fails
  await expect(mockFetchData()).resolves.toEqual({ data: "Success!" });
});
