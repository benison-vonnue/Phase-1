import { Recipe } from "../types/recipe.js";
import { ImageContainer } from "./imageContainer.js";
import { RecipeCardContent } from "./recipeCardContent.js";

export const RecipeCard = ({ data }: { data: Recipe }) => {
  const div = document.createElement("a");
  div.classList.add("recipe-card");
  div.setAttribute("href", `/recipe/${data.id}`);

  div.appendChild(ImageContainer({ imgSrc: data.image }));

  div.appendChild(RecipeCardContent(data.name, data.reviewCount));

  return div;
};
