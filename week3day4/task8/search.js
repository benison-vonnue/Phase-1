// Task 8 (45 min) - URL State & Share-able Filters
// 420. Make the services page live search URL-state aware: update query string with
// history.pushState
// 421. On page load, read URL params, pre-fill controls, and apply filters to content
// 422. Listen to popstate - back/forward restore previous search state

const input = document.querySelector("#search-input");
const resetBtn = document.querySelector("#reset");

const article1 = document.querySelector("#article1");
const article2 = document.querySelector("#article2");
const article3 = document.querySelector("#article3");
const sectionContainer = document.querySelector("#services-grid");
const contentNotFound = article3.parentElement.parentElement.lastElementChild;

const article1Content = new String(article1.textContent);
const article2Content = new String(article2.textContent);
const article3Content = new String(article3.textContent);

const searchQuery = () => {
  const re = new RegExp(String(input.value).toLowerCase());
  if (!article1Content.toLowerCase().match(re)) {
    article1.classList.add("none");
  } else {
    article1.classList.remove("none");
  }

  if (!article2Content.toLowerCase().match(re)) {
    article2.classList.add("none");
  } else {
    article2.classList.remove("none");
  }

  if (!article3Content.toLowerCase().match(re)) {
    article3.classList.add("none");
  } else {
    article3.classList.remove("none");
  }

  if (
    article1.classList.contains("none") &&
    article2.classList.contains("none") &&
    article3.classList.contains("none")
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
