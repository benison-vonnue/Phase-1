import { filterStore } from "../stores/filter.js";
import { FilterStateInference } from "../types/filter.js";

const timeSpans = ["0 - 10 min", "10 - 20 min", "20 - 30 min", "30 - 60 min"];

export const SelectTime = () => {
  const inputDivContainer = document.createElement("div");
  inputDivContainer.classList.add("time-container");
  timeSpans.forEach((each) => {
    const div = document.createElement("div");
    div.classList.add("input-container");
    const input = document.createElement("div");
    input.classList.add("time-input");
    if ((filterStore.state as FilterStateInference).time === each) {
      input.classList.add("active");
    }
    div.appendChild(input);
    const p = document.createElement("p");
    p.textContent = each;
    div.appendChild(p);

    div.addEventListener("click", () => {
      if ((filterStore.state as FilterStateInference).time === each) {
        filterStore.setState("time", null);
        return;
      }
      filterStore.setState("time", each);
    });
    inputDivContainer.appendChild(div);
  });

  return inputDivContainer;
};
