export const favStore = {
  state: JSON.parse(
    localStorage.getItem("fav") ? localStorage.getItem("fav") : `[]`,
  ),
  getState: () =>
    JSON.parse(
      localStorage.getItem("fav") ? localStorage.getItem("fav") : `[]`,
    ),
  listener: [],
  setState(val) {
    if (this.state.includes(val)) {
      this.state = this.state.filter((each) => each !== val);
    } else {
      this.state.push(val);
    }
    localStorage.setItem("fav", JSON.stringify(this.state));
    const reRendered = [];
    this.listener.forEach((each, i) => {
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
