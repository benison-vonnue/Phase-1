function debounce(func: Function, delay: number = 300): Function {
  let timer: undefined | number;
  return function (...args: Array<unknown>) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      func(...args);
    }, delay);
  };
}
