/** Runs `fn` once the window "load" event has fired (immediately if it already has). */
export function onWindowLoad(fn: () => void): void {
  if (document.readyState === "complete") fn();
  else window.addEventListener("load", fn, { once: true });
}
