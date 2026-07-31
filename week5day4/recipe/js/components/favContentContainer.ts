import { RecipeCardContainer } from "./recipeCardContainer";

export const FavContentContainer = () => {
  const section = document.createElement("section");
  section.classList.add("fav-container");

  section.appendChild(RecipeCardContainer(true));

  return section;
};
