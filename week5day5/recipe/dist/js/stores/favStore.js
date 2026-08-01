function getFavourite() {
    const val = localStorage.getItem("fav");
    return val ?? `[]`;
}
export const favStore = {
    state: JSON.parse(getFavourite()),
    getState: () => JSON.parse(getFavourite()),
    listener: [],
    setState(val) {
        if (this.state.includes(val)) {
            this.state = this.state.filter((each) => each !== val);
        }
        else {
            this.state.push(val);
        }
        localStorage.setItem("fav", JSON.stringify(this.state));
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
    subscribe(el, func, ...params) {
        el.renderFunction = func;
        el.renderFunctionParams = params;
        this.listener.push(el);
    },
};
