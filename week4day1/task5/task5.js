// Task 5 (50 min) - IntersectionObserver - Advanced
// 461. Lazy image loader: all img start with data-src - add src when they enter the viewport
// 462. Sticky section header: when a section scrolls above viewport, show its title in a fixed
// mini-header using rootMargin
// 463. Count-up animations: when a stats section enters viewport, count from 0 to target in 2 seconds
// with requestAnimationFrame

const images = document.querySelectorAll(".image-container img");

const callback = (entries) => {
  entries.forEach((each) => {
    if (each.isIntersecting) {
      if (each.target.getAttribute("src") !== "") return;
      each.target.setAttribute("src", each.target.dataset.src);
    }
  });
};

const observer = new IntersectionObserver(callback, {
  root: null,
  threshold: 1,
  rootMargin: "0px",
  scrollMargin: "0px",
});

images.forEach((target) => {
  observer.observe(target);
});

const h2s = document.querySelectorAll("h2");
const h1Span = document.querySelector("h1 span");

const callbackh2 = (entries) => {
  entries.forEach((each) => {
    if (each.isIntersecting) {
      h1Span.textContent = each.target.textContent;
    }
  });
};

const h2Observer = new IntersectionObserver(callbackh2, {
  root: null,
  threshold: 1,
  rootMargin: "100% 0px -100% 0px",
  scrollMargin: "0px",
});

h2s.forEach((target) => {
  h2Observer.observe(target);
});

const h3 = document.querySelector("h3");
const target = 2300;
let timeElapsed = 0;

const animation = () => {
  if (h3.textContent >= target) return;
  timeElapsed = timeElapsed + 1;
  if (timeElapsed >= 120) return;
  h3.textContent = Math.min(parseInt(h3.textContent) + 1 * timeElapsed, target);
  requestAnimationFrame(animation);
};

const callbackh3 = (entries) => {
  entries.forEach((each) => {
    if (each.isIntersecting) {
      requestAnimationFrame(animation);
    }
  });
};

const statObserver = new IntersectionObserver(callbackh3, {
  threshold: 1,
});

statObserver.observe(h3);
