import { FilterMenu } from "./filterMenu.js";
import { RecipeCardContainer } from "./recipeCardContainer.js";
export const MainContentContainer = () => {
    const section = document.createElement("section");
    section.classList.add("container");
    section.appendChild(FilterMenu());
    section.appendChild(RecipeCardContainer());
    return section;
};
