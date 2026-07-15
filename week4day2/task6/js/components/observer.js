export const init = () => {
  const items = document.querySelectorAll(".animate");

  const callback = (entries) => {
    entries.forEach((each) => {
      if (each.isIntersecting) {
        each.target.classList.add("fade");
        each.target.classList.remove("animate");
      }
    });
  };

  const observer = new IntersectionObserver(callback, {
    root: null,
    rootMargin: "0px",
    scrollMargin: "0px",
    threshold: 0.5,
  });

  items.forEach((each) => {
    observer.observe(each);
  });
};
