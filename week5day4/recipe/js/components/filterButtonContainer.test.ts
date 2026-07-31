import { filterStore } from "../stores/filter";
import { FilterButtonContainer } from "./filterButtonContainer";

describe("Testing Filter Button Container", () => {
  test("Testing Filter Button Container for active btn during filter state", () => {
    filterStore.setState("mealType", "Lunch");
    const btnContainer = FilterButtonContainer();
    expect(btnContainer.querySelectorAll(".active")).toHaveLength(1);
  });
});
