export class Queue<T> {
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
