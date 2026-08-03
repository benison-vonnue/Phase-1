import { filterStore } from "../stores/filter.js";
import { FilterMenu } from "./filterMenu.js";
describe("Testing Filter Menu", () => {
    test("Testing Filter Menu h3 content on filter state", () => {
        filterStore.setState("mealType", "some content");
        const filterMenu = FilterMenu();
        expect(filterMenu.querySelector("h3")?.textContent).toBe("some content");
    });
});
