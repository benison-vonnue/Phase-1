import { Recipe } from "../types/recipe.js";
import { DetailContent } from "./detailContent.js";
import { DetailImageContainer } from "./detailImageContainer.js";

export const DetailsContentContainer = ({ data }: { data: Recipe }) => {
  const div = document.createElement("div");

  div.classList.add("content-container");

  div.appendChild(DetailImageContainer({ data: data }));

  div.appendChild(DetailContent({ data: data }));

  return div;
};
