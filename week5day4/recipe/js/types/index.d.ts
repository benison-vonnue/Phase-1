export {};

declare global {
  interface Element {
    render: () => void;
    renderFunctionParams: any[];
    renderFunction: (...params: any[]) => HTMLElement;
  }
}
