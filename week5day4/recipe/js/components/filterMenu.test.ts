import { filterStore } from "../stores/filter";
import { FilterMenu } from "./filterMenu";

describe("Testing Filter Menu", () => {
  test("Testing Filter Menu h3 content on filter state", () => {
    filterStore.setState("mealType", "some content");
    const filterMenu = FilterMenu();
    expect(filterMenu.querySelector("h3")?.textContent).toBe("some content");
  });
});
