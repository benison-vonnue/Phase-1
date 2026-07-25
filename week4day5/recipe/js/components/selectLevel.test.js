import { SelectLevel } from "./selectLevel.js";
import { filterStore } from "../stores/filter";

describe("Testing select level component", () => {
  test("Testing initial state", () => {
    expect(SelectLevel().className).toBe("level-container");
  });

  test("Testing if active on filter state", () => {
    filterStore.setState("level", "Easy");
    const selectLevelComponent = SelectLevel();
    const levelInput = selectLevelComponent.querySelector(".active");
    expect(levelInput.parentElement.textContent).toBe("Easy");
  });

  test("Testing if click state works", () => {
    const selectLevelComponent = SelectLevel();
    const inputContainers =
      selectLevelComponent.querySelectorAll(".input-container");
    inputContainers[1].click();
    expect(filterStore.getState()["level"]).toBe("Medium");
    inputContainers[1].click();
    expect(filterStore.getState()["level"]).toBe(null);
  });
});
