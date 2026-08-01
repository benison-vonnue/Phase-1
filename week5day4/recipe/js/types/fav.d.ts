export interface FavStore {
  state: number[];
  getState: () => number[];
  listener: Array<HTMLElement | null>;
  setState: (val: number) => void;
  subscribe: (
    el: HTMLElement,
    func: (...params: any[]) => HTMLElement,
    ...params: any[]
  ) => void;
}
