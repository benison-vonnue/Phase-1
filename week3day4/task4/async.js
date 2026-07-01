// Task 4 (50 min) - Async/Await - Full Patterns
// 404. Convert the three-chained Promise exercise to async/await. Compare side by side.
// 405.Write loadDashboard(userId) that fetches user, posts, and todos in parallel (Promise.all), then fetches the first post's comments.
// 	Handle errors at each step.
// 406. Demonstrate the sequential vs parallel bug: time both approaches
// 407. Show the forEach async bug - it doesn't await. Fix with for...of and with Promise.all(arr.map(async fn)).

const userPromise = async () => {
  try {
    const user = await getUser();
    if (user.id !== undefined) {
      throw new Error("user not found");
    }
    const order = await getOrder(user.id);
    const orderDetails = await getOrderDetails(order.id);
  } catch (err) {
    console.error(err);
  }
};

const loadDashboard = async (userId) => {
  try {
    const userPromise = fetch(
      `https://jsonplaceholder.typicode.com/users/${userId}`,
    );
    const postsPromise = fetch(
      `https://jsonplaceholder.typicode.com/posts?userId=${userId}`,
    );
    const todosPromise = fetch(
      `https://jsonplaceholder.typicode.com/todos?userId=${userId}`,
    );

    const [userResponse, postsResponse, todosResponse] = await Promise.all([
      userPromise,
      postsPromise,
      todosPromise,
    ]);

    const [user, posts, todos] = await Promise.all([
      userResponse.json(),
      postsResponse.json(),
      todosResponse.json(),
    ]);

    const commentsResponse = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${posts[0].id}/comments`,
    );

    const comments = await commentsResponse.json();

    console.log(user);
    console.log(posts);
    console.log(todos);
    console.log(comments);
  } catch (err) {
    console.error(err);
  }
};

loadDashboard(2);

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const numbers = [1, 2, 3];

async function runBuggyLoop() {
  console.log("Starting...");

  // The Bug: forEach does NOT pause for await
  numbers.forEach(async (num) => {
    await delay(1000);
    console.log(`Finished number: ${num}`);
  });

  console.log("All done!");
}

runBuggyLoop();

async function fixedBuggyLoop() {
  console.log("Starting...");

  const promises = numbers.map(async (num) => {
    await delay(1000);
    console.log(`Finished number: ${num}`);
  });

  await Promise.all(promises);

  console.log("All done!");
}

fixedBuggyLoop();
