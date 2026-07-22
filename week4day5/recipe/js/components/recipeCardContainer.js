import { filterStore } from "../stores/filter.js";
import { fetchFilterRecipesForCard } from "../utils.js";
import { RecipeCard } from "./recipeCard.js";

export const RecipeCardContainer = () => {
  const div = document.createElement("div");
  div.classList.add("recipe-card-container");

  const callBack = (value) => {
    value.map((each) => {
      div.appendChild(RecipeCard(each));
    });
  };
  fetchFilterRecipesForCard(filterStore.state).then(callBack, (err) =>
    console.error(err),
  );

  filterStore.subscribe(div, RecipeCardContainer);
  return div;
};
