const navBtn = document.querySelector(".hamburger");
const navContainer = document.querySelector(".nav-mobile .nav-container");

let isOpen = false;

navBtn.addEventListener("click", () => {
  if (!isOpen) {
    navContainer.classList.add("open");
    navContainer.setAttribute("aria-expanded", "true");
    isOpen = !isOpen;
  } else {
    navContainer.classList.remove("open");
    navContainer.setAttribute("aria-expanded", "false");
    isOpen = !isOpen;
  }
});

const focusableElement = navContainer.querySelectorAll("a[href]", "button");

const firstElement = focusableElement[0];
const lastElement = focusableElement[focusableElement.length - 1];

navContainer.addEventListener("keydown", (event) => {
  if (event.key !== "tab") return;

  if (event.shiftKey) {
    event.preventDefault();
    firstElement.focus();
  }
});
