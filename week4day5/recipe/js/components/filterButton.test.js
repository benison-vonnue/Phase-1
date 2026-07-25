import { filterStore } from "../stores/filter.js";
import { FilterButton } from "./filterButton.js";

describe("Testing Filter Button", () => {
  test("Testing Button active css", () => {
    const btn = FilterButton("some content", true);
    expect(btn.textContent).toBe("some content");
    expect(btn.className).toBe("filter-btn active");
  });

  test("Testing Button Click Event", () => {
    const btn = FilterButton("some content", false);

    expect(filterStore.getState()).toEqual({});

    btn.click();

    expect(filterStore.getState()).toEqual({ mealType: "some content" });

    btn.click();

    expect(filterStore.getState()).toEqual({ mealType: null });
  });
});
