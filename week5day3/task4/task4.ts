// Task 4 (50 min) - Declaration Merging & Module Augmentation
// 669. Demonstrate interface merging: declare User interface twice - TypeScript merges them
// 670. Augment Array: add a sum() method to Array<number> via interface merging
// 671. Augment the Window interface: add window.appState with the correct type
// 672. Augment an npm module: create a .d.ts file adding a missing method to a fictional library

interface User {
  id: string;
  name: string;
}

interface User {
  avatar: string;
  email: string;
}

const user: User = { id: "", email: "", name: "", avatar: "" }; // Causes error without any one

interface Array<T> {
  sum(this: Array<number>): number;
}

interface Window {
  appState: string;
}
