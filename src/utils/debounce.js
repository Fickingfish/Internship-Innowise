// Debounce utility
export function debounce(fn, delayMs = 300) {
  let timerId = null;

  return (...args) => {
    if (timerId) window.clearTimeout(timerId);
    timerId = window.setTimeout(() => {
      fn(...args);
    }, delayMs);
  };
}