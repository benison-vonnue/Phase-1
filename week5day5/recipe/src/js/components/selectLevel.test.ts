import { SelectLevel } from "./selectLevel.js";
import { filterStore } from "../stores/filter.js";
import { FilterStateInference } from "../types/filter.js";

describe("Testing select level component", () => {
  test("Testing initial state", () => {
    expect(SelectLevel().className).toBe("level-container");
  });

  test("Testing if active on filter state", () => {
    filterStore.setState("level", "Easy");
    const selectLevelComponent = SelectLevel();
    const levelInput = selectLevelComponent.querySelector(".active");
    expect(levelInput?.parentElement?.textContent).toBe("Easy");
  });

  test("Testing if click state works", () => {
    const selectLevelComponent = SelectLevel();
    const inputContainers =
      selectLevelComponent.querySelectorAll(".input-container");
    if (inputContainers[1] instanceof HTMLElement) inputContainers[1].click();
    expect((filterStore.getState() as FilterStateInference)["level"]).toBe(
      "Medium",
    );
    if (inputContainers[1] instanceof HTMLElement) inputContainers[1].click();
    expect((filterStore.getState() as FilterStateInference)["level"]).toBe(
      null,
    );
  });
});
