/* ==========================================================================
   FOOTER GLOW
   Drives the light beam under the giant footer name (motion from the
   flownix.co footer). Everything is written as CSS vars on .footer__stage:
     --bx / --th  where the long lens of light sits, and how thick it is
     --hx / --hi  the wide icy part: drifts slowly and breathes
     --fx / --fi  the white-hot flash: slides left → right once per cycle
   The CSS uses the same vars for the beam and for the lit part of the
   letters, so text and beam always light up together.
   Runs only while the footer is on screen and holds still while the page
   scrolls (every step repaints the big name); reduced motion keeps it still.
   ========================================================================== */

import { isScrolling } from "./scroll-busy";

const CYCLE = 5.3; // seconds between two flashes (measured from the reference video)
const FALL = 2.4; // seconds from the brightest moment down to the dimmest
const RISE = CYCLE - FALL;
const SWEEP_BEFORE = 1.4; // the flash fades in this long before the peak…
const SWEEP_AFTER = 1.5; // …and is gone this long after it
const SWEEP_DIST = 0.3; // how far (share of the width) the flash slides

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (v: number) => v * v * (3 - 2 * v);

export function initFooterGlow(): void {
  const stage = document.querySelector<HTMLElement>(".footer__stage");
  if (!stage) return;

  const vars = (o: Record<string, number>) => {
    for (const k in o) stage.style.setProperty(`--${k}`, o[k].toFixed(4));
  };

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    vars({ bx: 0.5, th: 1, hx: 0.5, hi: 0.8, fx: 0.52, fi: 0.55 });
    return;
  }

  // phones and touch screens: 30 fps is plenty and saves the battery
  const lowPower = window.matchMedia("(max-width: 900px), (hover: none)").matches;
  const minStep = lowPower ? 1000 / 30 : 0;

  // each cycle's flash starts somewhere left of the middle
  const starts: number[] = [];
  const startOf = (k: number) => {
    while (starts.length <= k) starts.push(0.26 + Math.random() * 0.22);
    return starts[k];
  };

  let raf = 0;
  let last = 0;
  let clock = 2; // seconds of motion so far; begins a moment before the first peak

  // the whole picture for one moment of the motion
  const paint = (t: number) => {
    // breathing brightness: quicker fall after the peak, slower rise into the next
    const u = ((t % CYCLE) + CYCLE) % CYCLE; // seconds since the last peak
    const e = u < FALL ? 0.5 + 0.5 * Math.cos((Math.PI * u) / FALL) : 0.5 - 0.5 * Math.cos((Math.PI * (u - FALL)) / RISE);

    // flash: belongs to the nearest peak, slides right while it brightens and fades
    const k = Math.round(t / CYCLE);
    const s = t - k * CYCLE; // seconds relative to that peak
    let fx = 0.5;
    let fi = 0;
    if (s > -SWEEP_BEFORE && s < SWEEP_AFTER) {
      const p = (s + SWEEP_BEFORE) / (SWEEP_BEFORE + SWEEP_AFTER); // 0 → 1 across the sweep
      fx = startOf(Math.max(k, 0)) + SWEEP_DIST * p;
      fi = Math.sin(Math.PI * smooth(clamp01(p)));
    }

    // the lens and its wide glow drift slowly; while the flash is on they lean toward it
    const drift = 0.5 + 0.12 * Math.sin(t * 0.41) + 0.05 * Math.sin(t * 1.13 + 2.1);
    const hx = drift + (fx - drift) * fi * 0.55;
    const bx = 0.5 + (drift - 0.5) * 0.8 + (fx - 0.5) * fi * 0.25;

    vars({
      bx,
      th: 0.72 + 0.36 * e, // the beam gets thicker as it brightens
      hx,
      hi: 0.55 + 0.45 * e,
      fx,
      fi,
    });
  };

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    if (isScrolling()) { last = now; return; } // keep the light where it is until the page settles
    if (minStep && now - last < minStep) return;
    clock += Math.min(now - last, 100) / 1000;
    last = now;
    paint(clock);
  };
  paint(clock); // before the footer is reached, so nothing jumps when the motion starts

  const start = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const stop = () => { if (raf) { cancelAnimationFrame(raf); raf = 0; } };

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => (entries[0].isIntersecting ? start() : stop())).observe(stage);
  } else {
    start();
  }
}
