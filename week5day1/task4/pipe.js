export function pipe(...funcs) {
    return (x) => funcs.reduce((acc, cur) => cur(acc), x);
}
