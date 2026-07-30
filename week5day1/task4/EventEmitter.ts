export class EventEmitter {
  events: Record<string, Array<Function>> = {};
  on = (event: string, listener: Function): void => {
    if (event === "*") {
      for (const key in this.events) {
        this.events[key].push(listener);
      }
    } else {
      if (!(event in this.events)) {
        this.events[event] = [];
      }
      this.events[event].push(listener);
    }
  };

  off = (event: string, listener: Function): void => {
    if (!(event in this.events)) return;
    this.events[event] = this.events[event].filter((each) => each !== listener);
  };

  emit = (event: string, ...args: Array<unknown>): void => {
    if (!(event in this.events)) return;
    this.events[event].map((each) => {
      each(...args);
    });
  };

  once = (event: string, listener: Function): void => {
    const wrapper: Function = (...arg: Array<unknown>) => {
      listener(...arg);
      this.off(event, wrapper);
    };
    if (!(event in this.events)) {
      this.events[event] = [];
    }
    this.events[event].push(wrapper);
  };
}
