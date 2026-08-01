import { FilterStateInference } from "./types/filter.js";
import { Recipe } from "./types/recipe.js";

const fetchRecipes = async () => {
  try {
    const res = await fetch("/recipes.json");
    const json = await res.json();
    return json.recipes;
  } catch (err) {}
};

const filterTime: Record<string, (data: Recipe[]) => Recipe[]> = {
  "0 - 10 min": (data) =>
    data.filter(
      (each) => 0 < each.cookTimeMinutes && each.cookTimeMinutes <= 10,
    ),
  "10 - 20 min": (data) =>
    data.filter(
      (each) => 10 < each.cookTimeMinutes && each.cookTimeMinutes <= 20,
    ),

  "20 - 30 min": (data) =>
    data.filter(
      (each) => 20 < each.cookTimeMinutes && each.cookTimeMinutes <= 30,
    ),
  "30 - 60 min": (data) => data.filter((each) => 30 < each.cookTimeMinutes),
};

const filterMeal: Record<string, (data: Recipe[]) => Recipe[]> = {
  Breakfast: (data) =>
    data.filter((each) => each.mealType.includes("Breakfast")),
  Lunch: (data) => data.filter((each) => each.mealType.includes("Lunch")),
  Dinner: (data) => data.filter((each) => each.mealType.includes("Dinner")),
  Snack: (data) => data.filter((each) => each.mealType.includes("Snack")),
  Dessert: (data) => data.filter((each) => each.mealType.includes("Dessert")),
  "Side Dish": (data) =>
    data.filter((each) => each.mealType.includes("Side Dish")),
  Appetizer: (data) =>
    data.filter((each) => each.mealType.includes("Appetizer")),
  Beverage: (data) => data.filter((each) => each.mealType.includes("Beverage")),
};

const filterServing: Record<string, (data: Recipe[]) => Recipe[]> = {
  "1-2 pers": (data) =>
    data.filter((each) => 0 < each.servings && each.servings <= 2),
  "3-6 pers": (data) =>
    data.filter((each) => 2 < each.servings && each.servings <= 6),
  "7-8+ pers": (data) => data.filter((each) => 6 < each.servings),
};

const filterLevel: Record<string, (data: Recipe[]) => Recipe[]> = {
  Easy: (data) => data.filter((each) => each.difficulty === "Easy"),
  Medium: (data) => data.filter((each) => each.difficulty === "Medium"),
  Hard: (data) => data.filter((each) => each.difficulty === "Hard"),
};

export const fetchFilterRecipesForCard = async (
  filterState: FilterStateInference,
) => {
  try {
    let data: Recipe[] = await fetchRecipes();
    const filterKeys = Object.keys(filterState);
    filterKeys.map((key) => {
      if (key === "mealType" && filterState.mealType) {
        data = filterMeal[filterState.mealType](data);
      }
      if (key === "time" && filterState.time) {
        data = filterTime[filterState.time](data);
      }
      if (key === "serving" && filterState.serving) {
        data = filterServing[filterState.serving](data);
      }
      if (key === "level" && filterState.level) {
        data = filterLevel[filterState.level](data);
      }
    });
    return data;
  } catch (e) {
    // console.error(e);
  }
};

export const fetchRecipeOfId = async (
  id: number,
): Promise<Recipe | undefined> => {
  try {
    let data: Recipe[] = await fetchRecipes();
    const recipe = data.find((recipe) => recipe.id === Number(id));
    return recipe;
  } catch (e) {}
};

export const fetchFavRecipes = async (
  favs: number[],
): Promise<Recipe[] | undefined> => {
  try {
    let data: Recipe[] = await fetchRecipes();
    return data.filter((recipe) => favs.includes(recipe.id));
  } catch (e) {}
};
