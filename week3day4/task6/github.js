// Task 6 (50 min) - GitHub Profile Viewer
// 412. Add to About page: enter a username, fetch from api.github.com/users/{username} and /repos
// 413. Show avatar, name, bio, location, followers, following. Top 6 repos by stars with name,
// description, language badge, star count.
// 415. Cancel previous requests with AbortController when a new username is typed
// 414. Handle 404 (user not found) and 403/429 (rate limited) with specific friendly messages

const input = document.querySelector("#user-input");
const btn = document.querySelector(".input-container button");

const main = document.querySelector("main");
const userImg = document.querySelector(".user img");
const userNameH2 = document.querySelector(".name");
const userBioContent = document.querySelector(".bio");
const locationSpan = document.querySelector(".location span");
const followersSpan = document.querySelector(".followers span");
const followingSpan = document.querySelector(".following span");

const repoCard = document.querySelector(".repo");
const repoContainer = document.querySelector(".repos");

const errorCode = document.querySelector(".error-code");
const errorMessage = document.querySelector(".error-message");
const errorContainer = document.querySelector(".error");

const controller = new AbortController();

const fetchUser = async (username) => {
  try {
    const response = await fetch(`https://api.github.com/users/${username}`, {
      signal: controller.signal,
    });
    // const data = await response.json()
    // const response = await fetch("./user.json");

    if (!response.ok) {
      if (response.status === 404) {
        errorCode.textContent = 404;
        errorMessage.textContent = "User not found";
        errorContainer.classList.remove("none");
      }
      if (response.status === 403 || response.status === 429) {
        errorCode.textContent = response.status;
        errorMessage.textContent = "Rate Limit Exceeded";
        errorContainer.classList.remove("none");
      }
    }
    const data = await response.json();
    return data;
  } catch (err) {
    // console.error(err);
  }
};

const addUserDetails = (user) => {
  const { avatar_url, name, bio, location, followers, following } = user;
  userImg.setAttribute("src", avatar_url);
  userNameH2.textContent = name;
  userBioContent.textContent = bio;
  locationSpan.textContent = location;
  followersSpan.textContent = followers;
  followingSpan.textContent = following;
};

const fetchPosts = async (username) => {
  try {
    const response = await fetch(
      `https://api.github.com/users/${username}/repos`,
      { signal: controller.signal },
    );
    // const data = await response.json()
    // const response = await fetch("./repos.json");
    const data = await response.json();
    return data;
  } catch (err) {
    // console.error(err);
  }
};

const addUserRepos = (repos) => {
  repoContainer.replaceChildren();
  const filteredRepos = repos
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .splice(0, 6);
  filteredRepos.map((repo) => {
    const cloneRepoCard = repoCard.cloneNode(true);
    const aTag = cloneRepoCard.querySelector(".header a");
    aTag.setAttribute("href", repo.html_url);
    aTag.textContent = repo.name;
    cloneRepoCard.querySelector(".description").textContent = repo.description;
    cloneRepoCard.querySelector(".language").textContent = repo.language;
    cloneRepoCard.querySelector(".stars span").textContent =
      repo.stargazers_count;
    cloneRepoCard.classList.remove("none");
    repoContainer.appendChild(cloneRepoCard);
  });
};

btn.addEventListener("click", async () => {
  if (input.value === "") return;
  const username = input.value;
  //   controller.abort();
  errorContainer.classList.add("none");
  try {
    const userDetails = await fetchUser(username);
    await addUserDetails(userDetails);
    const userRepos = await fetchPosts(username);
    await addUserRepos(userRepos);
    if (main.classList.contains("none")) {
      main.classList.toggle("none");
    }

    input.value = "";
  } catch (err) {
    // console.error(err);
  }
});
