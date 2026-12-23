/* ==========================================================================
   SCROLL BUSY
   Tells the canvas and light effects whether the page is moving right now.
   They hold their picture for those moments, so every frame of a scroll goes
   to the scroll itself, and carry on from the same picture when it settles.
   ========================================================================== */
const SETTLE = 120; // ms without movement before the page counts as still
const STEP = 1.5; // px per scroll event; the slow tail of a smooth scroll does not count

let watching = false;
let lastY = 0;
let movedAt = -Infinity;

function watch(): void {
  watching = true;
  lastY = window.scrollY;
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    if (Math.abs(y - lastY) > STEP) movedAt = performance.now();
    lastY = y;
  }, { passive: true });
}

/** True while the page is scrolling. */
export function isScrolling(): boolean {
  if (!watching) watch();
  return performance.now() - movedAt < SETTLE;
}
