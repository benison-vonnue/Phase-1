import { fetchRecentPosts } from "../utils.js";

const recentPostSection = document.querySelector("#recent-post");
const postContainer = recentPostSection.querySelector(".features-grid");
const postCard = document.querySelector("#post");

const addRecentPost = async () => {
  const data = await fetchRecentPosts();
  data.map((each) => {
    const postCardClone = postCard.cloneNode(true);
    postCardClone.querySelector("h3").textContent = each.title;
    postCardClone.querySelector("p").textContent = each.body;
    postCardClone.removeAttribute("id");
    postCardClone.classList.remove("none");
    postContainer.appendChild(postCardClone);
  });
};

addRecentPost();
