# Decision Made For Types


## ComponentFn in Routes

ComponentFn in Routes Design

```ts
type ComponentFn  = (param: unknown) => HTMLElement | DocumentFragment;
```

ComponentFn in Routes Alternative Design

```ts
type ComponentFn = (param: any[]) => HTMLElement | DocumentFragment;
```

## Component Design

Component Design

```ts
export const Heading = ({ content = "Recipes" }: { content?: string } = {}) => {
  const heading = document.createElement("h1");
  heading.textContent = content;
  heading.classList.add("font-playfair");
  return heading;
};
```

Component Design Alternative
```ts
export const Heading = (content?: string = "Recipes") => {
  const heading = document.createElement("h1");
  heading.textContent = content;
  heading.classList.add("font-playfair");
  return heading;
};
```

## Recipe 

Recipe Interface Design

```ts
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
```

Recipe Interface Alternative Design

```ts
export interface Recipe {
  id: number;
  name: string;
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  difficulty: "Easy" | "Medium" | "Hard";
  cuisine: string;
  caloriesPerServing: number;
  tags: string[];
  userId: number;
  image: string;
  rating: number;
  reviewCount: number;
  mealType: 
  | "Breakfast" 
  | "Lunch"
  | "Dinner"
  | "Snack"
  | "Dessert"
  | "Side Dish"
  | "Appetizer"
  | "Beverage";
}
```

## FilterStore

FilterStore Interface Design

```ts
export interface FilterStore {
  state: FilterStateInference;
  getState: () => FilterStateInference;
  listener: Array<HTMLElement | null>;
  setState: (key: keyof FilterStateInference, value: string | null) => void;
  subscribe: <T>(el: HTMLElement, func: (param: T) => HTMLElement) => void;
}

```

FilterStore Interface Alternatives

```ts
export interface FilterStore {
  state: {
    mealType?: string | null;
    time?: string | null;
    level?: string | null;
    serving?: string | null;
  };
  getState: () => FilterStateInference;
  listener: Array<HTMLElement | null>;
  setState: (key: keyof FilterStateInference, value: string | null) => void;
  subscribe: <T>(el: HTMLElement, func: (param: T) => HTMLElement) => void;
}

```

## FavStore

FavStore Interface Design

```ts
export interface FavStore {
  state: number[];
  getState: () => number[];
  listener: Array<HTMLElement | null>;
  setState: (val: number) => void;
  subscribe: <T>(
    el: HTMLElement,
    func: (params: T) => HTMLElement,
    params: T,
  ) => void;
}

```

FavStore Interface Alternatives

```ts
export interface FavStore = () => ({
    getState: () => number[];
    setState: (val: number) => void;
    subscribe: <T>(
      el: HTMLElement,
      func: (params: T) => HTMLElement,
      params: T,
    ) => void;
})

```


