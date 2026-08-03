/*
 * All Types of Difficulties Defined Here
 * */
export type DifficultType = "Easy" | "Medium" | "Hard";

/*
 * All Meal Types are Defined Here
 * */

export type MealType =
  | "Breakfast"
  | "Lunch"
  | "Dinner"
  | "Snack"
  | "Dessert"
  | "Side Dish"
  | "Appetizer"
  | "Beverage";

/*
 *  Recipe Data Object is defined
 * */

export interface Recipe {
  id: number;
  name: string;
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  difficulty: DifficultType;
  cuisine: string;
  caloriesPerServing: number;
  tags: string[];
  userId: number;
  image: string;
  rating: number;
  reviewCount: number;
  mealType: MealType[];
}

/*
 * Recipe Response Object is Defined
 * */

export interface RecipeResponse {
  recipes: Recipe[];
  total: number;
  skip: number;
  limit: number;
}
