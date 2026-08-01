import { SelectTime } from "./selectTime.js";
import { filterStore } from "../stores/filter.js";
import { FilterStateInference } from "../types/filter.js";

describe("Testing select time component", () => {
  test("Testing initial state", () => {
    expect(SelectTime().className).toBe("time-container");
  });

  test("Testing if active on filter state", () => {
    filterStore.setState("time", "0 - 10 min");
    const selectTimeComponent = SelectTime();
    const timeInput = selectTimeComponent.querySelector(".active");
    expect(timeInput?.parentElement?.textContent).toBe("0 - 10 min");
  });

  test("Testing if click state works", () => {
    const selectTimeComponent = SelectTime();
    const inputContainers =
      selectTimeComponent.querySelectorAll(".input-container");
    if (inputContainers[1] instanceof HTMLElement) inputContainers[1].click();
    expect((filterStore.getState() as FilterStateInference)["time"]).toBe(
      "10 - 20 min",
    );
    if (inputContainers[1] instanceof HTMLElement) inputContainers[1].click();
    expect((filterStore.getState() as FilterStateInference)["time"]).toBe(null);
  });
});
