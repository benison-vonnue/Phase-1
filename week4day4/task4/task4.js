// Task 4 (45 min) - WeakMap & Memory Management
// 549. Demonstrate memory leak: Map holding DOM references prevents GC after nodes are
// removed
// 550. Fix with WeakMap: verify GC is possible by checking heap in DevTools Memory panel
// 551. Build private class data using WeakMap keyed by the instance

const someDiv = document.querySelector(".some-class");
// const map = new Map();

// fixing using Weak Map
const map = new WeakMap();

// map.set("div", someDiv);

map.set(window, someDiv);

function remove() {
  someDiv.remove();
}

function get() {
  // console.log(map.get("div"));
  console.log(map.get(window));
}

class WeakObject {
  #data = new WeakSet();

  set = (value) => {
    return this.#data.set(this, value);
  };
  get = () => {
    return this.#data.get(this);
  };
}

const weakObject = new WeakObject();
