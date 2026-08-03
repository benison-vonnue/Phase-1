import { filterStore } from "../stores/filter.js";
export const FilterButton = ({ btnText, isActive, }) => {
    const btn = document.createElement("button");
    btn.textContent = btnText;
    btn.classList.add("filter-btn");
    if (isActive)
        btn.classList.add("active");
    btn.addEventListener("click", () => {
        if (filterStore.state.mealType === btnText) {
            filterStore.setState("mealType", null);
            return;
        }
        filterStore.setState("mealType", btnText);
    });
    return btn;
};
