import { FilterButton } from "./filterButton.js";

const mealTypes = [
  "Breakfast",
  "Lunch",
  "Dinner",
  "Snack",
  "Dessert",
  "Side Dish",
  "Appetizer",
  "Beverage",
];

import { filterStore } from "../stores/filter.js";

export const FilterButtonContainer = () => {
  const nav = document.createElement("nav");
  mealTypes.forEach((each) => {
    nav.appendChild(
      FilterButton(
        each,
        "mealType" in filterStore.state
          ? filterStore.state.mealType === each
          : false,
      ),
    );
  });
  filterStore.subscribe(nav, FilterButtonContainer);
  return nav;
};
