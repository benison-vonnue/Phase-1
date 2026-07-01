// Task 1 (35 min) - Event Loop - Predict 10 Output Orders
// 394. For each of ten code snippets mixing console.log, setTimeout(fn, 0), Promise.resolve().then(),
// and queueMicrotask(), predict the output order before running
// 395. For every wrong prediction, write an explanation using: call stack, microtask queue, task queue
// 396. Write your own event loop puzzle and give it to a pod partner to solve

// After 1 sec printed result value = Promise 1
const promise = new Promise(function (resolve, reject) {
  setTimeout(() => resolve("Promise 1"), 1000);
}).then(
  function (result) {
    console.log(result);
  },
  function (error) {},
);

// After 1 sec printed error on console, Error: Promise 2
const promise = new Promise(function (resolve, reject) {
  setTimeout(() => reject(new Error("Promise 2")), 1000);
}).then(
  function (result) {
    console.log(result);
  },
  function (error) {
    console.error(error);
  },
);

// Finally executes after promise 3
const promise = new Promise(function (resolve, reject) {
  setTimeout(() => resolve("Promise 3"), 1000);
})
  .then(
    function (result) {
      console.log(result);
    },
    function (error) {},
  )
  .finally(() => {
    console.log("After promise 3");
  });

// Finally excecutes before promise 4
const promise = new Promise(function (resolve, reject) {
  setTimeout(() => resolve("Promise 4"), 1000);
})
  .finally(() => {
    console.log("Before promise 4");
  })
  .then(
    function (result) {
      console.log(result);
    },
    function (error) {},
  );

// Executes even if their is error
const promise = new Promise(function (resolve, reject) {
  setTimeout(() => reject(new Error("Promise 5")), 1000);
})
  .then(
    function (result) {
      console.log(result);
    },
    function (error) {
      console.error(error);
    },
  )
  .finally(() => {
    console.log("After promise 5");
  });

// Excecutes even without then
const promise = new Promise(function (resolve, reject) {
  setTimeout(() => reject(new Error("Promise 6")), 1000);
})
  .finally(() => {
    console.log("Before promise 6");
  })
  .catch((err) => console.error(err));

// Resolve(2) is not received
let promise = new Promise(function (resolve, reject) {
  resolve(1);

  setTimeout(() => resolve(2), 1000);
});

promise.then((result) => console.log(result));

// similar result for both sync and async function
function doSomething(action) {
  return Promise.try(action)
    .then((result) => console.log(result))
    .catch((error) => console.error(error))
    .finally(() => console.log("Done"));
}

doSomething(() => "Sync result");

doSomething(() => {
  throw new Error("Sync error");
});

doSomething(async () => "Async result");

doSomething(async () => {
  throw new Error("Async error");
});

// data.txt doesn't exist should show error
const readFilePromise = (path) =>
  new Promise((resolve, reject) => {
    readFile(path, (error, result) => {
      if (error) {
        reject(error);
      } else {
        resolve(result);
      }
    });
  });

readFilePromise("./data.txt")
  .then((result) => console.log(result))
  .catch((error) => console.error("Failed to read data"));

// cant handle error unless used on reject
function myAxiosFunction(url) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", url);
    xhr.onload = () => resolve(xhr.responseText);
    xhr.onerror = () => reject(xhr.statusText);
    xhr.send();
  });
}

const asiosPromise = myAxiosFunction("https://google.com");
asiosPromise.then(
  (value) => console.log(value),
  (error) => console.log(error),
);
