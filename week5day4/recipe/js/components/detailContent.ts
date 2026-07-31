import { AddToFavBtn } from "./addToFavBtn";
import { GridContent } from "./gridContent";
import { List } from "./list";
import { MenuHeading } from "./menuHeading";
import { Recipe } from "../types/recipe";

export const DetailContent = (data: Recipe) => {
  const div = document.createElement("div");
  div.classList.add("content");

  const infoDiv = document.createElement("div");
  infoDiv.classList.add("info-grid");

  infoDiv.appendChild(
    GridContent("/images/clock-history.svg", `${data.prepTimeMinutes} mins`),
  );

  infoDiv.appendChild(
    GridContent("/images/clock.svg", `${data.cookTimeMinutes} mins`),
  );

  infoDiv.appendChild(
    GridContent("/images/fire.svg", `${data.caloriesPerServing} cal`),
  );

  div.appendChild(infoDiv);

  div.appendChild(MenuHeading("Ingredients"));

  div.appendChild(List(data.ingredients, "ul"));

  div.appendChild(MenuHeading("Instructions"));

  div.appendChild(List(data.instructions, "ol"));

  div.appendChild(AddToFavBtn(data.id));

  return div;
};
