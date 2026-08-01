import { SelectServing } from "./selectServings.js";
import { filterStore } from "../stores/filter.js";
import { FilterStateInference } from "../types/filter.js";

describe("Testing select servings component", () => {
  test("Testing initial state", () => {
    expect(SelectServing().className).toBe("serving-container");
  });

  test("Testing if active on filter state", () => {
    filterStore.setState("serving", "1-2 pers");
    const selectServingComponent = SelectServing();
    const servingInput = selectServingComponent.querySelector("img");
    expect(servingInput?.getAttribute("src")).toBe(
      "/images/people-fill-active.svg",
    );
  });

  test("Testing if click state works", () => {
    const selectServingComponent = SelectServing();
    const inputContainers =
      selectServingComponent.querySelectorAll(".input-container");
    if (inputContainers[1] instanceof HTMLElement) inputContainers[1].click();
    expect((filterStore.getState() as FilterStateInference)["serving"]).toBe(
      "3-6 pers",
    );
    if (inputContainers[1] instanceof HTMLElement) inputContainers[1].click();
    expect((filterStore.getState() as FilterStateInference)["serving"]).toBe(
      null,
    );
  });
});
