import { favStore } from "../stores/favStore.js";

export const AddToFavBtn = ({ id }: { id: number }) => {
  const div = document.createElement("div");
  div.classList.add("fav-btn-container");

  const btn = document.createElement("button");
  const img = document.createElement("img");
  img.setAttribute("src", "/images/heart-white.svg");
  const span = document.createElement("span");
  span.textContent = favStore.state.includes(id) ? "Remove" : "Add";
  btn.appendChild(img);
  btn.appendChild(span);

  btn.addEventListener("click", () => {
    favStore.setState(id);
  });

  div.appendChild(btn);

  favStore.subscribe<{ id: number }>(div, AddToFavBtn, { id: id });
  return div;
};
