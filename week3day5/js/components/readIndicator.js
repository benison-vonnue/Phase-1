const readIndicator = document.querySelector(".read");
window.addEventListener("scroll", () => {
  readIndicator.style.width = `${(window.scrollY / 4292) * 100}%`;
});
