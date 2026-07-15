// Task 3 (40 min) - History, URL & Navigation APIs
// 484. Build a client-side router using history.pushState and popstate: navigate between sections
// without reloading
// 485. Synchronise the active nav link with the current route on every URL change
// 486. Read URL search params on load: new URLSearchParams(location.search) - apply stored
// filter values
// 487. Build a breadcrumb component that updates automatically based on the current URL path

const sectionLinks = document.querySelectorAll(".section-link");

sectionLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    history.pushState({}, "", `?article=${link.dataset.article}`);
    document
      .querySelector(`#article-${link.dataset.article}`)
      .scrollIntoView({ behavior: "smooth", block: "center" });
    link.focus();
    document.querySelector("#breadcrumb").textContent =
      `article / ${link.dataset.article}`;
  });
});

window.addEventListener("load", () => {
  const urlSearchParams = new URLSearchParams(location.search);
  if (!urlSearchParams.get("article")) return;
  document
    .querySelector(`#article-${urlSearchParams.get("article")}`)
    .scrollIntoView({ behavior: "smooth", block: "center" });
  document
    .querySelector(`a[data-article='${urlSearchParams.get("article")}']`)
    .focus();
  document.querySelector("#breadcrumb").textContent =
    `article / ${urlSearchParams.get("article")}`;
});
