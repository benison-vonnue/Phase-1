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
