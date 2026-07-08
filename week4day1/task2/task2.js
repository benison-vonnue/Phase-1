// Task 2 (45 min) - EventEmitter - Observer Pattern
// 450. Build EventEmitter with on(event, listener), off(event, listener), emit(event, ...args), once(event,
// listener)
// 451. once must automatically remove the listener after it fires
// 452. Add wildcard: on('*', listener) fires on every event
// 453.Demonstrate: UserStore extends EventEmitter and emits 'userAdded', 'userRemoved',
// 'userUpdated'

class EventEmitter {
  events = {};
  on = (event, listener) => {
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

  off = (event, listener) => {
    if (!(event in this.events)) return;
    this.events[event] = this.events[event].filter((each) => each !== listener);
  };

  emit = (event, ...args) => {
    if (!(event in this.events)) return;
    this.events[event].map((each) => {
      each(...args);
    });
  };

  once = (event, listener) => {
    const wrapper = (...arg) => {
      listener(...arg);
      this.off(event, wrapper);
    };
    if (!(event in this.events)) {
      this.events[event] = [];
    }
    this.events[event].push(wrapper);
  };
}

class UserStore extends EventEmitter {
  constructor() {
    super();
  }
}

const userStore = new UserStore();

function userModified(userId) {
  console.log(`User of user id ${userId} modified`);
}

userStore.on("userAdded", (userId) => {
  console.log(`User of user id ${userId} added`);
});

userStore.on("userRemoved", (userId) => {
  console.log(`User of user id ${userId} removed`);
});

userStore.once("userAdded", (userId) => {
  console.log(`User of user id ${userId} is first user`);
});

userStore.on("userUpdated", (userId) => {
  console.log(`User of user id ${userId} updated`);
});

userStore.on("userUpdated", userModified);
userStore.off("userUpdated", userModified);

userStore.on("*", (userId) => {
  console.log(`User of user id ${userId} notified`);
});

userStore.emit("userAdded", 1);
userStore.emit("userAdded", 2);
userStore.emit("userUpdated", 1);
userStore.emit("userRemoved", 1);
