import { Recipe } from "../types/recipe.js";

export const DetailImageContainer = ({ data }: { data: Recipe }) => {
  const imageContainer = document.createElement("div");
  imageContainer.classList.add("image-container");

  const image = document.createElement("img");
  image.setAttribute("src", data.image);
  imageContainer.appendChild(image);

  const div = document.createElement("div");
  div.classList.add("content");

  const difficultyDiv = document.createElement("div");
  difficultyDiv.classList.add("info");
  const levelImage = document.createElement("div");
  levelImage.classList.add("level-svg");
  const levelContent = document.createElement("p");
  levelContent.textContent = data.difficulty;
  difficultyDiv.appendChild(levelImage);
  difficultyDiv.appendChild(levelContent);

  const servingDiv = document.createElement("div");
  servingDiv.classList.add("info");
  const servingImage = document.createElement("img");
  servingImage.setAttribute("src", "/images/people-fill-active.svg");
  const servingContent = document.createElement("p");
  servingContent.textContent = `${data.servings}`;
  servingDiv.appendChild(servingImage);
  servingDiv.appendChild(servingContent);

  const cuisineDiv = document.createElement("div");
  cuisineDiv.classList.add("info");
  const cuisineImage = document.createElement("img");
  cuisineImage.setAttribute("src", "/images/fork-knife.svg");
  const cuisineContent = document.createElement("p");
  cuisineContent.textContent = data.cuisine;
  cuisineDiv.appendChild(cuisineImage);
  cuisineDiv.appendChild(cuisineContent);

  const mealTypeDiv = document.createElement("div");
  mealTypeDiv.classList.add("meals");
  data.mealType.forEach((each) => {
    const meal = document.createElement("div");
    meal.classList.add("meal");
    meal.textContent = each;
    mealTypeDiv.appendChild(meal);
  });

  const tagDiv = document.createElement("div");
  tagDiv.classList.add("tags");
  data.tags.forEach((each) => {
    const tag = document.createElement("div");
    tag.classList.add("tag");
    tag.textContent = each;
    tagDiv.appendChild(tag);
  });

  const starDiv = document.createElement("div");
  starDiv.classList.add("star");
  const starImg = document.createElement("img");
  starImg.setAttribute("src", "/images/star-fill.svg");
  const starContent = document.createElement("p");
  starContent.textContent = `${data.rating}`;
  starDiv.appendChild(starImg);
  starDiv.appendChild(starContent);

  div.appendChild(difficultyDiv);
  div.appendChild(servingDiv);
  div.appendChild(cuisineDiv);
  div.appendChild(mealTypeDiv);
  div.appendChild(tagDiv);
  div.appendChild(starDiv);

  imageContainer.appendChild(div);

  return imageContainer;
};
