// Task 3 (45 min) - Fetch API - Full Pattern
// 400. Fetch posts from https://jsonplaceholder.typicode.com/posts. Log the response status and
// headers.
// 401. Write fetchJSON(url, options) - wrapper that throws HttpError (custom class) if response.ok is
// false
// 402. POST a new post with correct Content-Type header. Log the created resource.
// 403. Add timeout with AbortController: abort after 5 seconds, show a friendly timeout message

class HttpError extends Error {}

async function fetchJSON(url, options) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new HttpError("Data not found");
    }
    const result = await response.json();
    console.log(result);
  } catch (err) {
    console.error(err);
  }
}

fetchJSON("https://jsonplaceholder.typicode.com/posts");

function post(url, options) {
  fetch(url, options)
    .then((response) => response.json())
    .then((json) => console.log(json));
}

post("https://jsonplaceholder.typicode.com/todos", {
  method: "POST",
  body: JSON.stringify({
    userId: 1,
    title: "Fix my bugs",
    completed: false,
  }),
  headers: {
    "Content-type": "application/json; charset=UTF-8",
  },
});

const url = "https://lorem.video/720p";

try {
  const res = await fetch(url, { signal: AbortSignal.timeout(5000) });
  const result = await res.blob();
} catch (err) {
  if (err.name === "TimeoutError") {
    console.error("Timeout: It took more than 5 seconds to get the result!");
  } else if (err.name === "AbortError") {
    console.error(
      "Fetch aborted by user action (browser stop button, closing tab, etc.)",
    );
  } else {
    console.error(`Error: type: ${err.name}, message: ${err.message}`);
  }
}
