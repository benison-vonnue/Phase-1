import { fetchFavRecipes, fetchFilterRecipesForCard, fetchRecipeOfId, } from "./utils.js";
global.fetch = jest.fn();
let fetchSpy;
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
    total: 100,
    skip: 0,
    limit: 30,
};
beforeEach(() => {
    fetchSpy = jest.spyOn(global, "fetch");
});
afterEach(() => {
    jest.restoreAllMocks();
});
describe("Testing Util Functions", () => {
    test("Testing all recipes with no filters", async () => {
        fetchSpy.mockResolvedValueOnce({
            status: 200,
            ok: true,
            json: async () => resJSON,
        });
        const data = await fetchFilterRecipesForCard({});
        expect(data).toBe(resJSON.recipes);
    });
    test("Testing filtered recipes - filterTime - '0 - 10 min'", async () => {
        fetchSpy.mockResolvedValueOnce({
            status: 200,
            ok: true,
            json: async () => resJSON,
        });
        const data = await fetchFilterRecipesForCard({ time: "0 - 10 min" });
        expect(data).toEqual([]);
    });
    test("Testing filtered recipes - filterTime - '10 - 20 min'", async () => {
        fetchSpy.mockResolvedValueOnce({
            status: 200,
            ok: true,
            json: async () => resJSON,
        });
        const data = await fetchFilterRecipesForCard({ time: "10 - 20 min" });
        expect(data).toEqual(resJSON.recipes);
    });
    test("Testing filtered recipes - filterTime - '20 - 30 min'", async () => {
        fetchSpy.mockResolvedValueOnce({
            status: 200,
            ok: true,
            json: async () => resJSON,
        });
        const data = await fetchFilterRecipesForCard({ time: "20 - 30 min" });
        expect(data).toEqual([]);
    });
    test("Testing filtered recipes - filterTime - '30 - 60 min'", async () => {
        fetchSpy.mockResolvedValueOnce({
            status: 200,
            ok: true,
            json: async () => resJSON,
        });
        const data = await fetchFilterRecipesForCard({ time: "30 - 60 min" });
        expect(data).toEqual([]);
    });
    test("Testing filtered recipes - filterMeal - Breakfast", async () => {
        fetchSpy.mockResolvedValueOnce({
            status: 200,
            ok: true,
            json: async () => resJSON,
        });
        const data = await fetchFilterRecipesForCard({ mealType: "Breakfast" });
        expect(data).toEqual([]);
    });
    test("Testing filtered recipes - filterMeal - Lunch", async () => {
        fetchSpy.mockResolvedValueOnce({
            status: 200,
            ok: true,
            json: async () => resJSON,
        });
        const data = await fetchFilterRecipesForCard({ mealType: "Lunch" });
        expect(data).toEqual([]);
    });
    test("Testing filtered recipes - filterMeal - Dinner", async () => {
        fetchSpy.mockResolvedValueOnce({
            status: 200,
            ok: true,
            json: async () => resJSON,
        });
        const data = await fetchFilterRecipesForCard({ mealType: "Dinner" });
        expect(data).toEqual(resJSON.recipes);
    });
    test("Testing filtered recipes - filterMeal - Snack", async () => {
        fetchSpy.mockResolvedValueOnce({
            status: 200,
            ok: true,
            json: async () => resJSON,
        });
        const data = await fetchFilterRecipesForCard({ mealType: "Snack" });
        expect(data).toEqual([]);
    });
    test("Testing filtered recipes - filterMeal - Dessert", async () => {
        fetchSpy.mockResolvedValueOnce({
            status: 200,
            ok: true,
            json: async () => resJSON,
        });
        const data = await fetchFilterRecipesForCard({ mealType: "Dessert" });
        expect(data).toEqual([]);
    });
    test("Testing filtered recipes - filterMeal - Side Dish", async () => {
        fetchSpy.mockResolvedValueOnce({
            status: 200,
            ok: true,
            json: async () => resJSON,
        });
        const data = await fetchFilterRecipesForCard({ mealType: "Side Dish" });
        expect(data).toEqual([]);
    });
    test("Testing filtered recipes - filterMeal - Appetizer", async () => {
        fetchSpy.mockResolvedValueOnce({
            status: 200,
            ok: true,
            json: async () => resJSON,
        });
        const data = await fetchFilterRecipesForCard({ mealType: "Appetizer" });
        expect(data).toEqual([]);
    });
    test("Testing filtered recipes - filterMeal - Beverage", async () => {
        fetchSpy.mockResolvedValueOnce({
            status: 200,
            ok: true,
            json: async () => resJSON,
        });
        const data = await fetchFilterRecipesForCard({ mealType: "Beverage" });
        expect(data).toEqual([]);
    });
    test("Testing filtered recipes - filterServing 1-2 pers", async () => {
        fetchSpy.mockResolvedValueOnce({
            status: 200,
            ok: true,
            json: async () => resJSON,
        });
        const data = await fetchFilterRecipesForCard({ serving: "1-2 pers" });
        expect(data).toEqual([]);
    });
    test("Testing filtered recipes - filterServing 3-6 pers", async () => {
        fetchSpy.mockResolvedValueOnce({
            status: 200,
            ok: true,
            json: async () => resJSON,
        });
        const data = await fetchFilterRecipesForCard({ serving: "3-6 pers" });
        expect(data).toEqual(resJSON.recipes);
    });
    test("Testing filtered recipes - filterServing 7-8+ pers", async () => {
        fetchSpy.mockResolvedValueOnce({
            status: 200,
            ok: true,
            json: async () => resJSON,
        });
        const data = await fetchFilterRecipesForCard({ serving: "7-8+ pers" });
        expect(data).toEqual([]);
    });
    test("Testing filtered recipes - filterLevel - Easy", async () => {
        fetchSpy.mockResolvedValueOnce({
            status: 200,
            ok: true,
            json: async () => resJSON,
        });
        const data = await fetchFilterRecipesForCard({ level: "Easy" });
        expect(data).toEqual(resJSON.recipes);
    });
    test("Testing filtered recipes - filterLevel - Medium", async () => {
        fetchSpy.mockResolvedValueOnce({
            status: 200,
            ok: true,
            json: async () => resJSON,
        });
        const data = await fetchFilterRecipesForCard({ level: "Medium" });
        expect(data).toEqual([]);
    });
    test("Testing filtered recipes - filterLevel - Hard", async () => {
        fetchSpy.mockResolvedValueOnce({
            status: 200,
            ok: true,
            json: async () => resJSON,
        });
        const data = await fetchFilterRecipesForCard({ level: "Hard" });
        expect(data).toEqual([]);
    });
    test("Testing fetch by id", async () => {
        fetchSpy.mockResolvedValueOnce({
            status: 200,
            ok: true,
            json: async () => resJSON,
        });
        const data = await fetchRecipeOfId(1);
        expect(data).toEqual(resJSON.recipes[0]);
    });
    test("Testing fetch by fav", async () => {
        fetchSpy.mockResolvedValueOnce({
            status: 200,
            ok: true,
            json: async () => resJSON,
        });
        const data = await fetchFavRecipes([2]);
        expect(data).toEqual([]);
    });
});
