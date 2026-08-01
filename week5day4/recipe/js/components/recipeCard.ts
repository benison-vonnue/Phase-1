import { Recipe } from "../types/recipe";
import { ImageContainer } from "./imageContainer";
import { RecipeCardContent } from "./recipeCardContent";

export const RecipeCard = (data: Recipe) => {
  const div = document.createElement("a");
  div.classList.add("recipe-card");
  div.setAttribute("href", `/recipe/${data.id}`);

  div.appendChild(ImageContainer(data.image));

  div.appendChild(RecipeCardContent(data.name, data.reviewCount));

  return div;
};
