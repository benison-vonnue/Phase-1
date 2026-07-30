// Task 5 (55 min) - Convert TypedEventEmitter
// 673. Build TypedEventEmitter<Events extends Record<string, any[]>> with on<K extends keyof
// Events>(event: K, listener: (...args: Events[K]) => void): this
// 674. emit must only accept defined events with correct argument types
// 675. Define UserEvents = { userAdded: [User]; userRemoved: [string]; userUpdated: [string,
// Partial<User>] }
// 676. Show TypeScript catches wrong argument types at compile time. Zero any.
export class TypedEventEmitter {
    events = {};
    on = (event, listener) => {
        // if (event === "*") {
        //   for (const key in this.events) {
        //     this.events[key]!.push(listener);
        //   }
        // } else {
        if (!(event in this.events)) {
            this.events[event] = [];
        }
        this.events[event].push(listener);
        // }
    };
    off = (event, listener) => {
        if (!(event in this.events))
            return;
        const callback = this.events[event];
        if (callback) {
            this.events[event] = callback.filter((each) => each !== listener);
        }
    };
    emit = (event, ...args) => {
        if (!(event in this.events))
            return;
        const callback = this.events[event];
        if (callback) {
            callback.map((each) => {
                each(...args);
            });
        }
    };
    once = (event, listener) => {
        const wrapper = (...arg) => {
            listener(...arg);
            this.off(event, wrapper);
        };
        if (!(event in this.events)) {
            this.events[event] = [];
        }
        const callback = this.events[event];
        if (callback) {
            callback.push(wrapper);
        }
    };
}
const userEmitter = new TypedEventEmitter();
userEmitter.on("userAdded", (payload) => {
    console.log(payload.id);
    console.log(payload.name);
});
userEmitter.on("userRemoved", () => { });
userEmitter.emit("userAdded", { id: "123", name: "Benison" }); // Error!
userEmitter.emit("userRemoved", "123");
