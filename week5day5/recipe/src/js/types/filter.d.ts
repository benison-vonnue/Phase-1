/*
 * Filter Store State is Defined Here
 * */

export type FilterStateInference = {
  mealType?: string | null;
  time?: string | null;
  level?: string | null;
  serving?: string | null;
};

/*
 *  Filter Store is defined
 *
 *  It has state, getState, listener, setState, subscribe function
 *
 *  Listener contains all elements that needs to rendered when state changes
 *
 *  subscribe add elements to listener
 * */

export interface FilterStore {
  state: FilterStateInference;
  getState: () => FilterStateInference;
  listener: Array<HTMLElement | null>;
  setState: (key: keyof FilterStateInference, value: string | null) => void;
  subscribe: <T>(el: HTMLElement, func: (param: T) => HTMLElement) => void;
}
