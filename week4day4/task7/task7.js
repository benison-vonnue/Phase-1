// Task 7 (50 min) - Proxy & Reactive State
// 559. Build a reactive state object using Proxy: any property set auto-calls registered view functions
// 560. Proxy handler intercepts set, get, deleteProperty
// 561. Build a reactive form: two inputs bound to state.name and state.email - changing either updates a live preview paragraph automatically

const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");

const nameSpan = document.querySelector("#name");
const emailSpan = document.querySelector("#email");

const state = new Proxy(
  {
    name: "Benison",
    email: "benison@example.com",
  },
  {
    get(target, property) {
      return target[property];
    },
    set(obj, prop, newVal) {
      if (prop === "name") {
        nameSpan.textContent = newVal;
      }
      if (prop === "email") {
        emailSpan.textContent = newVal;
      }
      obj[prop] = newVal;

      return true;
    },
    deleteProperty(target, prop) {
      if (prop in target) {
        delete target[prop];
      }
    },
  },
);

nameInput.addEventListener("input", () => {
  state.name = nameInput.value;
});

emailInput.addEventListener("input", () => {
  state.email = emailInput.value;
});
