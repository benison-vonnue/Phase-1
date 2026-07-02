// Task 7 (50 min) - Infinite Scroll Blog Feed
// 416. Fetch posts 10 at a time using ?_start=N&_limit=10. Show first 10 on load.
// 417. IntersectionObserver on a sentinel div at the bottom - fetch next 10 when visible
// 418. Show loading spinner during fetch. Show 'End of feed' after all 100 are loaded.
// 419. Handle mid-scroll fetch errors with a Retry button

let n = 0;

const main = document.querySelector("main");
const loader = document.querySelector(".loader-container");
const error = document.querySelector(".error");
const footer = document.querySelector("footer");

const retryBtn = document.querySelector(".error button");

let target;

const options = {
  root: null,
  rootMargin: "0px",
  scrollMargin: "0px",
  threshold: 1.0,
};

const callback = (entries) => {
  entries.forEach((element) => {
    if (element.isIntersecting) {
      if (n === 100) {
        footer.classList.remove("none");
        return;
      }
      n = n + 10;
      fetchPost(n);
    }
  });
};

const observer = new IntersectionObserver(callback, options);

const fetchPost = async (n) => {
  try {
    loader.classList.remove("none");
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts?_start=${n}&_limit=10`,
    );
    const data = await response.json();
    data.map((each) => {
      const div = document.createElement("div");
      const p = document.createElement("p");
      const h2 = document.createElement("h2");
      h2.textContent = each.title;
      p.textContent = each.body;
      div.appendChild(h2);
      div.appendChild(p);
      main.appendChild(div);
    });

    target = document.querySelector("main div:last-child");

    observer.observe(target);
    loader.classList.add("none");
  } catch (err) {
    loader.classList.add("none");
    error.classList.remove("none");
    error.children[1].textContent = err;
  }
};

fetchPost(n);

retryBtn.addEventListener("click", () => {
  error.classList.add("none");
  fetchPost(n);
});
