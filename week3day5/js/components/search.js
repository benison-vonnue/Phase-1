// Task 8 (45 min) - URL State & Share-able Filters
// 420. Make the services page live search URL-state aware: update query string with
// history.pushState
// 421. On page load, read URL params, pre-fill controls, and apply filters to content
// 422. Listen to popstate - back/forward restore previous search state

import { fetchAllPosts } from "../utils.js";

const input = document.querySelector("#search-input");
const resetBtn = document.querySelector("#reset");

const sectionContainer = document.querySelector("#services-grid");
const contentNotFound = document.querySelector("#no-result");
const cloneCard = document.querySelector("#clone-card");

const addPost = async () => {
  try {
    const data = await fetchAllPosts();
    data.forEach((each) => {
      const card = cloneCard.cloneNode(true);
      card.querySelector("h2").textContent = each.title;
      card.querySelector(".card-content").textContent = each.body;
      card.classList.remove("none");
      card.removeAttribute("id");
      sectionContainer.appendChild(card);
    });

    const queryString = window.location.search;

    const urlParams = new URLSearchParams(queryString);

    if (urlParams.has("q")) {
      if (urlParams.q === "") return;

      input.value = urlParams.get("q");
      searchQuery();
    }
  } catch (err) {
    console.log(err);
  }
};

const searchQuery = () => {
  const re = new RegExp(String(input.value).toLowerCase());

  const posts = document.querySelectorAll(".post");

  posts.forEach((each) => {
    const content = each.textContent;
    if (!content.toLowerCase().match(re)) {
      each.classList.add("none");
    } else {
      each.classList.remove("none");
    }
  });

  if (
    [...posts].map((each) => each.classList.contains("none")).every(Boolean)
  ) {
    contentNotFound.classList.remove("none");
  } else {
    contentNotFound.classList.add("none");
  }
};

window.addEventListener("popstate", (event) => {
  if (!Object.hasOwn(event.state, "q")) return;
  input.value = event.state.q;
  searchQuery();
});

resetBtn.addEventListener("click", () => {
  input.value = "";
  const keyupEvent = new Event("keyup");
  input.dispatchEvent(keyupEvent);
});

input.addEventListener("keyup", (event) => {
  history.pushState({ q: input.value }, "", `?q=${input.value}`);

  // const searchText = event.target.value;
  // const regex = new RegExp(searchText, "gi");
  // let text = sectionContainer.innerHTML;
  // text = text.replace(/(<mark class="highlight">|<\/mark>)/gim, "");
  // const newText = text.replace(regex, '<span class="highlight">$&</span>');
  // sectionContainer.innerHTML = newText;
  searchQuery();
});

addPost();
