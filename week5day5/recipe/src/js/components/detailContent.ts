import { AddToFavBtn } from "./addToFavBtn.js";
import { GridContent } from "./gridContent.js";
import { List } from "./list.js";
import { MenuHeading } from "./menuHeading.js";
import { Recipe } from "../types/recipe.js";

export const DetailContent = ({ data }: { data: Recipe }) => {
  const div = document.createElement("div");
  div.classList.add("content");

  const infoDiv = document.createElement("div");
  infoDiv.classList.add("info-grid");

  infoDiv.appendChild(
    GridContent({
      imgSrc: "/images/clock-history.svg",
      content: `${data.prepTimeMinutes} mins`,
    }),
  );

  infoDiv.appendChild(
    GridContent({
      imgSrc: "/images/clock.svg",
      content: `${data.cookTimeMinutes} mins`,
    }),
  );

  infoDiv.appendChild(
    GridContent({
      imgSrc: "/images/fire.svg",
      content: `${data.caloriesPerServing} cal`,
    }),
  );

  div.appendChild(infoDiv);

  div.appendChild(MenuHeading({ content: "Ingredients" }));

  div.appendChild(List({ data: data.ingredients, type: "ul" }));

  div.appendChild(MenuHeading({ content: "Instructions" }));

  div.appendChild(List({ data: data.instructions, type: "ol" }));

  div.appendChild(AddToFavBtn({ id: data.id }));

  return div;
};
