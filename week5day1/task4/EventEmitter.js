export class EventEmitter {
    events = {};
    on = (event, listener) => {
        if (event === "*") {
            for (const key in this.events) {
                this.events[key].push(listener);
            }
        }
        else {
            if (!(event in this.events)) {
                this.events[event] = [];
            }
            this.events[event].push(listener);
        }
    };
    off = (event, listener) => {
        if (!(event in this.events))
            return;
        this.events[event] = this.events[event].filter((each) => each !== listener);
    };
    emit = (event, ...args) => {
        if (!(event in this.events))
            return;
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
