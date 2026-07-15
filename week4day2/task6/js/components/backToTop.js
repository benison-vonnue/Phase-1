export const init = () => {
  const topBtn = document.querySelector(".top");

  window.addEventListener("scroll", () => {
    if (window.scrollY + 2 * (window.innerHeight / 3) > window.innerHeight) {
      topBtn.classList.add("opacity-1");
    } else {
      topBtn.classList.remove("opacity-1");
    }
  });

  topBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
};
