import { filterStore } from "../stores/filter.js";
import { FilterStateInference } from "../types/filter.js";

export const FilterButton = ({
  btnText,
  isActive,
}: {
  btnText: string;
  isActive: boolean;
}) => {
  const btn = document.createElement("button");
  btn.textContent = btnText;
  btn.classList.add("filter-btn");
  if (isActive) btn.classList.add("active");
  btn.addEventListener("click", () => {
    if ((filterStore.state as FilterStateInference).mealType === btnText) {
      filterStore.setState("mealType", null);
      return;
    }
    filterStore.setState("mealType", btnText);
  });
  return btn;
};
