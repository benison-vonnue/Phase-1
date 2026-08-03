export const filterStore = {
    state: {},
    getState() {
        return this.state;
    },
    listener: [],
    setState(key, val) {
        this.state[key] = val;
        const reRendered = [];
        this.listener.forEach((each, i) => {
            if (each)
                each.render();
            reRendered.push(i);
        });
        reRendered.forEach((i) => {
            this.listener[i] = null;
        });
        this.listener = this.listener.filter((each) => each);
    },
    subscribe(el, func) {
        el.renderFunction = func;
        this.listener.push(el);
    },
};
