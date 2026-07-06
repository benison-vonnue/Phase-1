const lighthouse = document.querySelector(".lighthouse");
const img = document.querySelector(".lighthouse img");
const figures = document.querySelectorAll("figure");

figures.forEach((each) => {
  each.addEventListener("click", (event) => {
    const src = event.target.getAttribute("src");
    img.setAttribute("src", src);
    lighthouse.style.zIndex = 10;
    lighthouse.style.opacity = "100%";
  });
});

lighthouse.addEventListener("click", () => {
  lighthouse.style.zIndex = -1;
  lighthouse.style.opacity = "0%";
});

window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    img.setAttribute("src", "https://picsum.photos/800/800");
  }
  if (event.key === "ArrowRight") {
    event.preventDefault();
    img.setAttribute("src", "https://picsum.photos/800/800");
  }
});
