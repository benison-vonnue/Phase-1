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

afterEach(() => {
  jest.restoreAllMocks();
});

test("testing userStore on, off and emit", () => {
  const mockCallback = jest.fn();

  userStore.on("userAdded", mockCallback);

  expect(userStore.events.userAdded).toEqual([mockCallback]);

  userStore.emit("userAdded", 1);

  expect(mockCallback).toHaveBeenCalledWith(1);

  userStore.off("userAdded", mockCallback);

  expect(userStore.events.userAdded).not.toEqual([mockCallback]);
});

test("testing userStore * function", () => {
  const mockCallBack = jest.fn();

  const userRemoved = () => "User Removed";
  userStore.on("userUpdated", () => "User Updated");
  // userStore.on("userUpdated", () => "User Modified");
  userStore.once("userRemoved", userRemoved);
  // userStore.once("userAdded", () => "User Added");

  userStore.on("*", mockCallBack);

  userStore.emit("userUpdated", 1);
  userStore.emit("userRemoved", 2);

  userStore.emit("userModified", 1);
  userStore.off("userModified", 2);

  expect(mockCallBack.mock.calls).toHaveLength(2);

  expect(userStore.events.userRemoved).not.toEqual([userRemoved, mockCallBack]);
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

test("fetch returns with status code not 200 causes error", async () => {
  jest.spyOn(global, "fetch").mockResolvedValueOnce({
    status: 404,
  });

  await expect(
    fetchJSON("https://jsonplaceholder.typicode.com/posts/1"),
  ).rejects.toThrow("Not 200");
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
