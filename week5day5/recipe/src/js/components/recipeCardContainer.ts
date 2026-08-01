import { favStore } from "../stores/favStore.js";
import { filterStore } from "../stores/filter.js";
import { Recipe } from "../types/recipe.js";
import { fetchFavRecipes, fetchFilterRecipesForCard } from "../utils.js";
import { RecipeCard } from "./recipeCard.js";

export const RecipeCardContainer = ({
  isFav = false,
}: { isFav?: boolean } = {}) => {
  const div = document.createElement("div");
  div.classList.add("recipe-card-container");
  const p = document.createElement("p");
  p.classList.add("not-found");
  p.textContent = isFav
    ? "No favourites Added"
    : "Working on adding more recipes";

  const callBack = (value: Recipe[] | undefined) => {
    if (!value?.length) {
      div.appendChild(p);
    }
    value?.map((each) => {
      div.appendChild(RecipeCard({ data: each }));
    });
  };

  if (isFav) {
    fetchFavRecipes(favStore.state).then(callBack, (err) => console.error(err));
    return div;
  }

  fetchFilterRecipesForCard(filterStore.state).then(callBack, (err) =>
    console.error(err),
  );

  filterStore.subscribe(div, RecipeCardContainer);
  return div;
};
