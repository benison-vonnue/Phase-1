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
    const divLeft = document.createElement("div");
    divLeft.classList.add("filter-btn-container");
    mealTypes.forEach((each) => {
        divLeft.appendChild(FilterButton({
            btnText: each,
            isActive: "mealType" in filterStore.state
                ? filterStore.state.mealType === each
                : false,
        }));
    });
    const divRight = document.createElement("a");
    divRight.classList.add("fav-btn");
    divRight.textContent = "Your Favourites";
    divRight.setAttribute("href", "/favs");
    nav.appendChild(divLeft);
    nav.appendChild(divRight);
    filterStore.subscribe(nav, FilterButtonContainer);
    return nav;
};
