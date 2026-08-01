import { filterStore } from "../stores/filter";
import { FilterStateInference } from "../types/filter";

export const FilterButton = (btnText: string, isActive: boolean) => {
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
