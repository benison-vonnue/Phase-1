import { usersData } from "../utils.js";

const containers = document.querySelectorAll("#engineering, #operations");
const teamCard = document.querySelector("#team-card");

const lighthouse = document.querySelector(".lighthouse");
const img = document.querySelector(".lighthouse img");

let index = null;

containers.forEach((each) => {
  each.addEventListener("click", (event) => {
    if (event.target.tagName.toLowerCase() !== "img") return;
    const src = event.target.getAttribute("src");
    img.setAttribute("src", src);
    index = event.target.dataset.id;
    lighthouse.style.zIndex = 10;
    lighthouse.style.opacity = "100%";
  });
});

containers.forEach((each) => {
  const h2 = each.querySelector("h2");
  const teamContainer = each.querySelector(".team");
  h2.addEventListener("click", () => {
    teamContainer.classList.toggle("none");
  });
  h2.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      teamContainer.classList.toggle("none");
    }
  });
});

lighthouse.addEventListener("click", () => {
  lighthouse.style.zIndex = -1;
  lighthouse.style.opacity = "0%";
});

window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    index = (((index - 1) % 10) + 10) % 10;
    const prevImg = document.querySelector(`[data-id="${index}"]`);
    img.setAttribute("src", prevImg.getAttribute("src"));
  }
  if (event.key === "ArrowRight") {
    event.preventDefault();
    index = (((index + 1) % 10) + 10) % 10;
    const prevImg = document.querySelector(`[data-id="${index}"]`);
    img.setAttribute("src", prevImg.getAttribute("src"));
  }
  if (event.key === "Escape") {
    event.preventDefault();
    lighthouse.style.zIndex = -1;
    lighthouse.style.opacity = "0%";
  }
});

const addUsers = async () => {
  const data = await usersData();
  const engineers = data.slice(0, 5);
  const operations = data.slice(5);

  containers.forEach((each) => {
    const teamContainer = each.querySelector(".team");
    if (each.getAttribute("id") === "engineering") {
      engineers.forEach((user) => {
        const teamCardClone = teamCard.cloneNode(true);
        teamCardClone.querySelector("img").setAttribute("src", user.imgSrc);
        teamCardClone.querySelector("img").setAttribute("data-id", user.id - 1);
        teamCardClone.querySelector("figcaption").textContent = user.name;
        teamCardClone.querySelector("p").textContent = user.username;
        teamCardClone.classList.remove("none");
        teamCardClone.removeAttribute("id");
        teamContainer.appendChild(teamCardClone);
      });
    } else {
      operations.forEach((user) => {
        const teamCardClone = teamCard.cloneNode(true);
        teamCardClone.querySelector("img").setAttribute("src", user.imgSrc);
        teamCardClone.querySelector("img").setAttribute("data-id", user.id - 1);
        teamCardClone.querySelector("figcaption").textContent = user.name;
        teamCardClone.querySelector("p").textContent = user.username;
        teamCardClone.classList.remove("none");
        teamCardClone.removeAttribute("id");
        teamContainer.appendChild(teamCardClone);
      });
    }
  });
};

addUsers();
