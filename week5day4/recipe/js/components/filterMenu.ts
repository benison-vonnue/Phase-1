import { filterStore } from "../stores/filter";
import { Divider } from "./divider";
import { MenuHeading } from "./menuHeading";
import { SelectLevel } from "./selectLevel";
import { SelectServing } from "./selectServings";
import { SelectTime } from "./selectTime";
import { FilterStateInference } from "../types/filter";

export const FilterMenu = () => {
  const mainDiv = document.createElement("div");
  mainDiv.classList.add("filter-menu");

  const h3 = document.createElement("h3");
  h3.textContent = (filterStore.state as FilterStateInference).mealType
    ? `${(filterStore.state as FilterStateInference).mealType}`
    : "Recipes";
  h3.classList.add("font-playfair");
  mainDiv.appendChild(h3);

  const headerDiv = document.createElement("div");
  headerDiv.classList.add("header");
  const h5 = document.createElement("h5");
  h5.textContent = "Select Filter";
  headerDiv.appendChild(h5);
  const filterIcon = document.createElement("img");
  filterIcon.setAttribute("src", "/images/filter.svg");
  headerDiv.appendChild(filterIcon);
  mainDiv.appendChild(headerDiv);

  mainDiv.appendChild(MenuHeading("Time"));

  mainDiv.appendChild(Divider());

  mainDiv.appendChild(SelectTime());

  mainDiv.appendChild(MenuHeading("Serving (person)"));

  mainDiv.appendChild(Divider());

  mainDiv.appendChild(SelectServing());

  mainDiv.appendChild(MenuHeading("Level"));

  mainDiv.appendChild(Divider());

  mainDiv.appendChild(SelectLevel());

  filterStore.subscribe(mainDiv, FilterMenu);

  return mainDiv;
};
