/*
 *  Fav Store is defined
 *
 *  It has state, getState, listener, setState, subscribe function
 *
 *  Listener contains all elements that needs to rendered when state changes
 *
 *  subscribe add elements to listener
 * */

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
