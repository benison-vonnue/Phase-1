export {};

/*
 * Globally Added a Render Function - Whenever Render is Called It calls its render function. Takes it params from RenderFunctionParams
 * Replaces itself with the newly rendered function
 */

declare global {
  interface Element {
    render: () => void;
    renderFunctionParams: any[];
    renderFunction: (...params: any[]) => HTMLElement;
  }
}
