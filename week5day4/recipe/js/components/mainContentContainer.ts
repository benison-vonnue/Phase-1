import { FilterMenu } from "./filterMenu";
import { RecipeCardContainer } from "./recipeCardContainer";

export const MainContentContainer = () => {
  const section = document.createElement("section");
  section.classList.add("container");

  section.appendChild(FilterMenu());

  section.appendChild(RecipeCardContainer());

  return section;
};
