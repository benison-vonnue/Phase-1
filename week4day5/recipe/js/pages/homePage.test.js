import { filterStore } from "../stores/filter.js";
import { HomePage } from "./homePage.js";

global.fetch = jest.fn();

beforeEach(() => {
  Element.prototype.render = jest.fn();
  const resJSON = {
    recipes: [
      {
        id: 1,
        name: "Classic Margherita Pizza",
        ingredients: [
          "Pizza dough",
          "Tomato sauce",
          "Fresh mozzarella cheese",
          "Fresh basil leaves",
          "Olive oil",
          "Salt and pepper to taste",
        ],
        instructions: [
          "Preheat the oven to 475°F (245°C).",
          "Roll out the pizza dough and spread tomato sauce evenly.",
          "Top with slices of fresh mozzarella and fresh basil leaves.",
          "Drizzle with olive oil and season with salt and pepper.",
          "Bake in the preheated oven for 12-15 minutes or until the crust is golden brown.",
          "Slice and serve hot.",
        ],
        prepTimeMinutes: 20,
        cookTimeMinutes: 15,
        servings: 4,
        difficulty: "Easy",
        cuisine: "Italian",
        caloriesPerServing: 300,
        tags: ["Pizza", "Italian"],
        userId: 45,
        image: "https://cdn.dummyjson.com/recipe-images/1.webp",
        rating: 4.6,
        reviewCount: 3,
        mealType: ["Dinner"],
      },
    ],
    total: 1,
    skip: 0,
    limit: 1,
  };
  jest.spyOn(global, "fetch").mockResolvedValueOnce({
    status: 200,
    ok: true,
    json: async () => resJSON,
  });
});

describe("Testing Home Page", () => {
  test("Testing Return Type", () => {
    expect(HomePage()).toBeInstanceOf(DocumentFragment);
  });

  test("Testing Escape Key", () => {
    document.body.appendChild(HomePage());
    const escapeEvent = new KeyboardEvent("keydown", {
      key: "Escape",
      code: 27,
    });

    const enterEvent = new KeyboardEvent("keydown", {
      key: "Enter",
      code: 13,
    });

    filterStore.setState("somekey", "somevalue");

    expect(filterStore.getState()).toEqual({ somekey: "somevalue" });

    window.dispatchEvent(enterEvent);

    expect(filterStore.getState()).toEqual({ somekey: "somevalue" });

    window.dispatchEvent(escapeEvent);

    expect(filterStore.getState()).toEqual({ somekey: null });
  });
});
