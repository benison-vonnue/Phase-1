import { Recipe } from "../types/recipe";
import { DetailContent } from "./detailContent";
import { DetailImageContainer } from "./detailImageContainer";

export const DetailsContentContainer = (data: Recipe) => {
  const div = document.createElement("div");

  div.classList.add("content-container");

  div.appendChild(DetailImageContainer(data));

  div.appendChild(DetailContent(data));

  return div;
};
