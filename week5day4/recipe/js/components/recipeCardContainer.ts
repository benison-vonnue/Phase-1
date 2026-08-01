import { favStore } from "../stores/favStore";
import { filterStore } from "../stores/filter";
import { Recipe } from "../types/recipe";
import { fetchFavRecipes, fetchFilterRecipesForCard } from "../utils";
import { RecipeCard } from "./recipeCard";

export const RecipeCardContainer = (isFav = false) => {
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
      div.appendChild(RecipeCard(each));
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
