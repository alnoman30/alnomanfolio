/* ==========================================================================
   MENU GRID
   Paints the menu panel: the page's own dark colour with the grid of the hero,
   drawn by meteors.

   Meteors run along the grid lines, top to bottom and right to left, and leave
   the line behind them. Every cell fills with the page colour once the two
   meteors next to it have passed. The last one draws the panel's left edge.

   draw(t) only depends on t (0 = nothing, duration = the finished panel), so the
   menu can play it, reverse it or turn around halfway (main.ts).
   The panel colour is the site's --ink (styles/base.css).

   The page transition (page-cover.ts) uses the same drawing over the whole screen,
   with { cells: "page" }: its lines then lie exactly on the grid of the page.
   So does the preloader of the home page (main.ts, heroIntro).
   ========================================================================== */
const ROWS = 10; // header, seven links, two for the icons and the face (same in the CSS)
const TAIL = 170; // px, light behind a meteor's head
const V = { wait: 0.4, jitter: 0.14, time: 0.76 }; // vertical lines: the right one first
const H = { wait: 0.3, jitter: 0.12, time: 0.84 }; // horizontal lines: the top one first

export type MenuGrid = {
  duration: number;
  measure: () => void;
  draw: (t: number) => void;
  /** the cell borders as last measured, in px: 0 … width and 0 … height */
  lines: () => { xs: number[]; ys: number[] };
};

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (n: number) => { const p = clamp(n); return p * p * (3 - 2 * p); };
/** quick start, soft landing */
const run = (n: number) => 1 - Math.pow(1 - clamp(n), 1.9);

type Options = {
  /** "fit": ROWS rows and as many columns as keep the cells square (menu panel).
      "page": cells of --cell px, on the same lines as the grid behind the page (page transition). */
  cells?: "fit" | "page";
  maxDpr?: number;
};

export function createMenuGrid(sheet: HTMLElement, canvas: HTMLCanvasElement, { cells = "fit", maxDpr = 2 }: Options = {}): MenuGrid {
  const ctx = canvas.getContext("2d");
  const duration = Math.max(V.wait + V.jitter + V.time, H.wait + H.jitter + H.time);

  let w = 0, h = 0, cols = 9, rows = ROWS;
  let xs: number[] = []; // cell borders, 0 … w
  let ys: number[] = []; // cell borders, 0 … h
  let vWait: number[] = [];
  let hWait: number[] = [];
  let ink = "#1e1e1e";
  let last = 0;

  const glow = document.createElement("canvas"); // the light around a meteor's head
  glow.width = glow.height = 64;
  const g = glow.getContext("2d");
  if (g) {
    const light = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    light.addColorStop(0, "rgba(255, 255, 255, .95)");
    light.addColorStop(0.12, "rgba(214, 227, 255, .6)");
    light.addColorStop(0.4, "rgba(134, 162, 255, .22)");
    light.addColorStop(1, "rgba(134, 162, 255, 0)");
    g.fillStyle = light;
    g.fillRect(0, 0, 64, 64);
  }

  function measure() {
    if (!ctx) return;
    w = sheet.clientWidth;
    h = sheet.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(maxDpr, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (cells === "page") {
      // same lines as a CSS grid with background-position "center top" (and as HeroMeteors)
      const cell = parseFloat(getComputedStyle(sheet).getPropertyValue("--cell")) || 88;
      const first = ((((w - cell) / 2) % cell) + cell) % cell;
      const line = (from: number, end: number) => {
        const at = [0];
        for (let p = from; p < end - 1; p += cell) if (p > 1) at.push(Math.round(p));
        return [...at, end];
      };
      xs = line(first, w);
      ys = line(cell, h);
      cols = xs.length - 1;
      rows = ys.length - 1;
    } else {
      // as square as possible, and always an odd number of columns: HeroMeteors
      // centres its lines, so an odd count puts them on the same grid
      const ch = h / rows;
      const near = (n: number) => Math.abs(Math.log(w / n / ch));
      cols = [3, 5, 7, 9, 11].reduce((a, b) => (near(b) < near(a) ? b : a));
      xs = Array.from({ length: cols + 1 }, (_, i) => Math.round((i * w) / cols));
      ys = Array.from({ length: rows + 1 }, (_, j) => Math.round(j * ch));
      sheet.classList.toggle("is-narrow", cols < 6);
      sheet.style.setProperty("--cw", w / cols + "px");
      sheet.style.setProperty("--cell", w / cols + "px"); // read by HeroMeteors
    }

    ink = getComputedStyle(sheet).getPropertyValue("--ink").trim() || ink;

    // a little different every time
    vWait = xs.map((_, i) => ((cols - i) / cols) * V.wait + Math.random() * V.jitter);
    hWait = ys.map((_, j) => (j / rows) * H.wait + Math.random() * H.jitter);
    draw(last);
  }

  /** How far a head is along its line, in px. It runs past the end, so its tail and the last cells finish too. */
  const headV = (i: number, t: number) => run((t - vWait[i]) / V.time) * (h + Math.max(TAIL, (h / rows) * 1.8));
  const headH = (j: number, t: number) => run((t - hWait[j]) / H.time) * (w + Math.max(TAIL, (w / cols) * 1.8));

  function meteor(c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number) {
    const tail = c.createLinearGradient(x0, y0, x1, y1);
    tail.addColorStop(0, "rgba(134, 162, 255, 0)");
    tail.addColorStop(0.55, "rgba(160, 186, 255, .55)");
    tail.addColorStop(0.88, "rgba(214, 227, 255, .95)");
    tail.addColorStop(1, "#ffffff");
    c.fillStyle = tail;
    if (x0 === x1) c.fillRect(x0 - 0.25, y0, 1.5, y1 - y0);
    else c.fillRect(x1, y0 - 0.25, x0 - x1, 1.5);
    c.drawImage(glow, x1 - 22, y1 - 22, 45, 45);
  }

  function draw(t: number) {
    last = t;
    if (!ctx || !w) return;
    const c = ctx;
    c.clearRect(0, 0, w, h);
    if (t <= 0) return;

    const done = t >= duration;

    /* 1. cells: each one follows the meteors on its left and bottom lines */
    if (done) {
      c.fillStyle = ink;
      c.fillRect(0, 0, w, h);
    } else {
      for (let i = 0; i < cols; i++) {
        const y = headV(i, t);
        for (let j = 0; j < rows; j++) {
          const a = smooth((y - ys[j]) / ((h / rows) * 1.8)) * smooth((headH(j + 1, t) - (w - xs[i + 1])) / ((w / cols) * 1.8));
          if (a <= 0) continue;
          const cell: [number, number, number, number] = [xs[i], ys[j], xs[i + 1] - xs[i], ys[j + 1] - ys[j]];
          c.globalAlpha = a;
          c.fillStyle = ink;
          c.fillRect(...cell);
          if (a === 1) continue;
          c.globalAlpha = Math.sin(a * Math.PI) * 0.3; // a short blue light while it fills
          c.fillStyle = "#5661ff";
          c.fillRect(...cell);
        }
      }
      c.globalAlpha = 1;
    }

    /* 2. the lines left behind: bright while they are drawn, then as quiet as on the page */
    const settle = smooth((t - duration * 0.55) / (duration * 0.45));
    c.fillStyle = `rgba(214, 227, 255, ${(0.075 + 0.36 * (1 - settle)).toFixed(3)})`;
    for (let i = 1; i < cols; i++) c.fillRect(xs[i], 0, 1, Math.min(h, headV(i, t)));
    for (let j = 1; j < rows; j++) { const to = Math.min(w, headH(j, t)); c.fillRect(w - to, ys[j], to, 1); }
    c.fillStyle = "rgba(214, 227, 255, .26)"; // the left edge of the panel
    c.fillRect(0, 0, 1, Math.min(h, headV(0, t)));

    /* 3. the meteors themselves */
    if (done) return;
    c.globalCompositeOperation = "lighter";
    for (let i = 0; i < cols; i++) {
      const y = headV(i, t);
      if (y > 0 && y - TAIL < h) meteor(c, xs[i], y - TAIL, xs[i], y);
    }
    for (let j = 1; j < rows; j++) {
      const x = w - headH(j, t);
      if (x < w && x + TAIL > 0) meteor(c, x + TAIL, ys[j], x, ys[j]);
    }
    c.globalCompositeOperation = "source-over";
  }

  return { duration, measure, draw, lines: () => ({ xs, ys }) };
}
