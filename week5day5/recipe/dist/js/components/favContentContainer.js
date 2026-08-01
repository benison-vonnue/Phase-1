import { RecipeCardContainer } from "./recipeCardContainer.js";
export const FavContentContainer = () => {
    const section = document.createElement("section");
    section.classList.add("fav-container");
    section.appendChild(RecipeCardContainer({ isFav: true }));
    return section;
};
