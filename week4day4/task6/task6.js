let arr = null;

const main = document.querySelector("main");
const sortBtn = document.querySelector("#sort");
const addBtn = document.querySelector("#add");

const callBack = (each) => {
  const p = document.createElement("p");
  p.textContent = each;
  main.appendChild(p);
};

addBtn.addEventListener("click", () => {
  arr = Array.from({ length: 100000 }, () => {
    return Math.floor(Math.random() * 100000);
  });
  arr.forEach(callBack);
});

const worker = new Worker("./worker.js");

sortBtn.addEventListener("click", () => {
  if (!arr.length) return;
  worker.postMessage(arr);
});

worker.onmessage = (e) => {
  const data = e.data;
  main.replaceChildren();
  data.forEach(callBack);
};
