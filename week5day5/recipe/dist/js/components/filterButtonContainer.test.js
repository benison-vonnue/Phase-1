import { filterStore } from "../stores/filter.js";
import { FilterButtonContainer } from "./filterButtonContainer.js";
describe("Testing Filter Button Container", () => {
    test("Testing Filter Button Container for active btn during filter state", () => {
        filterStore.setState("mealType", "Lunch");
        const btnContainer = FilterButtonContainer();
        expect(btnContainer.querySelectorAll(".active")).toHaveLength(1);
    });
});
