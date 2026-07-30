export function pipe(...funcs: Array<Function>): Function {
  return (x: unknown) => funcs.reduce((acc, cur) => cur(acc), x);
}
