import { filterStore } from "../stores/filter.js";
import { FilterStateInference } from "../types/filter.js";

const levelList = ["Easy", "Medium", "Hard"];

export const SelectLevel = () => {
  const inputDivContainer = document.createElement("div");
  inputDivContainer.classList.add("level-container");
  levelList.forEach((each) => {
    const div = document.createElement("div");
    div.classList.add("input-container");
    const input = document.createElement("div");
    input.classList.add("level-input");
    if ((filterStore.state as FilterStateInference).level === each) {
      input.classList.add("active");
    }
    div.appendChild(input);
    const p = document.createElement("p");
    p.textContent = each;
    div.appendChild(p);

    div.addEventListener("click", () => {
      if ((filterStore.state as FilterStateInference).level === each) {
        filterStore.setState("level", null);
        return;
      }
      filterStore.setState("level", each);
    });
    inputDivContainer.appendChild(div);
  });

  return inputDivContainer;
};
