// Task 2 (45 min) - Promises from Scratch
// 397. Create five Promises using new Promise((resolve, reject) => { setTimeout(...) }) - mix resolves
// and rejects
// 398. Chain three dependent Promises: getUser → getOrders(userId) → getOrderDetail(orderId).
// Reject getOrders if userId is undefined.
// 399. Demonstrate Promise.all (three parallel calls, time ≈ slowest), Promise.allSettled (one resolves,
// one rejects - both returned), Promise.race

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

const userPromise = new Promise((resolve, reject) => {
  resolve(getUser());
})
  .then(function (result) {
    if (result.id !== undefined) {
      return new Promise((resolve, reject) => {
        reject(new Error("User not found"));
      });
    }
    return getOrder(result.id);
  })
  .then(function (result) {
    return getOrderDetails(result.id);
  });

const promise1 = Promise.resolve(3);
const promise2 = 42;
const promise3 = new Promise((resolve, reject) => {
  setTimeout(resolve, 2000, "foo");
});

Promise.all([promise1, promise2, promise3]).then((values) => {
  console.log(values);
});

const promise4 = Promise.resolve(13);
const promise5 = Promise.reject(new Error("Rejected"));

const promises = [promise4, promise5];

Promise.allSettled(promises).then((results) =>
  results.forEach((result) => console.log(result.status)),
);

const promise6 = new Promise((resolve, reject) => {
  setTimeout(resolve, 500, "one");
});

const promise7 = new Promise((resolve, reject) => {
  setTimeout(resolve, 100, "two");
});

Promise.race([promise6, promise7]).then((value) => {
  console.log(value);
});
