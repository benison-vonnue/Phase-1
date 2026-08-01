export type FilterStateInference = {
  mealType?: string | null;
  time?: string | null;
  level?: string | null;
  serving?: string | null;
};

export interface FilterStore {
  state: FilterStateInference;
  getState: () => FilterStateInference;
  listener: Array<HTMLElement | null>;
  setState: (key: keyof FilterStateInference, value: string | null) => void;
  subscribe: (el: HTMLElement, func: (...param: any[]) => HTMLElement) => void;
}
