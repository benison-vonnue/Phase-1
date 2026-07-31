import { Queue } from "./queue";

describe("Testing Queue Class Created", () => {
  const queue = new Queue<string>();
  test("Testing Enqueue and Peek", () => {
    expect(queue.isEmpty()).toBeTruthy();
    queue.enqueue("Task 1");
    expect(queue.peek()).toBe("Task 1");
  });
  test("Testing Dequeue", () => {
    queue.enqueue("Task 2");
    expect(queue.dequeue()).toBe("Task 1");
    expect(queue.peek()).toBe("Task 2");
  });
});
