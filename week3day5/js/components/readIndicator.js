const readIndicator = document.querySelector(".read");
window.addEventListener("scroll", () => {
  readIndicator.style.width = `${(window.scrollY / (document.body.offsetHeight - window.innerHeight)) * 100}%`;
});
