import { DetailContent } from "./detailContent.js";
import { DetailImageContainer } from "./detailImageContainer.js";

export const DetailsContentContainer = (data) => {
  const div = document.createElement("div");

  div.classList.add("content-container");

  div.appendChild(DetailImageContainer(data));

  div.appendChild(DetailContent(data));

  return div;
};
