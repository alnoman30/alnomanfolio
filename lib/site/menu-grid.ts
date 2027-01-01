/* ==========================================================================
   MENU GRID
   Paints the menu panel: the white to mint gradient (the "sheet") with the grid of
   the hero, drawn by meteors.

   Meteors run along the grid lines, top to bottom and right to left, and leave
   the line behind them. Every cell fills with its own piece of the gradient once the
   two meteors next to it have passed. The last one draws the panel's left edge.

   draw(t) only depends on t (0 = nothing, duration = the finished panel), so the
   menu can play it, reverse it or turn around halfway (main.ts).
   The gradient comes from --sheet-from, --sheet-to and --sheet-angle, the meteors from
   --meteor-1, -2 and -3 (styles/base.css): the same three colours as everywhere on the site.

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
  /** which ends of the header stand on the part that is drawn: sets .{name}-l (logo) and .{name}-r (buttons) on <html> */
  markHeader: (name: string) => void;
};

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (n: number) => { const p = clamp(n); return p * p * (3 - 2 * p); };
/** quick start, soft landing */
const run = (n: number) => 1 - Math.pow(1 - clamp(n), 1.9);

/** One kind of meteor: its colour as "r, g, b", and the light around its head */
type Meteor = { colour: string; glow: HTMLCanvasElement };

/** "#8eecf5" → "142, 236, 245" */
function rgb(hex: string): string {
  const h = hex.trim().replace("#", "");
  const full = h.length < 6 ? [...h].map((c) => c + c).join("") : h;
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16)).join(", ");
}

function makeMeteor(colour: string): Meteor {
  const glow = document.createElement("canvas");
  glow.width = glow.height = 64;
  const g = glow.getContext("2d");
  if (g) {
    const light = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    light.addColorStop(0, `rgba(${colour}, 1)`);
    light.addColorStop(0.12, `rgba(${colour}, 1)`);
    light.addColorStop(0.2, `rgba(${colour}, .6)`);
    light.addColorStop(0.5, `rgba(${colour}, .22)`);
    light.addColorStop(1, `rgba(${colour}, 0)`);
    g.fillStyle = light;
    g.fillRect(0, 0, 64, 64);
  }
  return { colour, glow };
}

const LINE = "23, 23, 23"; // the quiet grid of the finished sheet, same as --sheet-line
/* Where the header is, in px: the name next to the memoji, and the menu button */
const HEADER = { left: 110, right: 60, y: 44 };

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
  let paint: CanvasGradient | string = "#ffffff";
  let flash = "#b9fbc0"; // a cell lights up in the stronger colour of the gradient while it fills
  let kinds: Meteor[] = []; // made from the CSS colours in measure()
  let offset = 0; // from the left side of the screen to the sheet
  let last = 0;

  /** The same picture as the CSS gradient --sheet, over the whole sheet */
  function sheetPaint(c: CanvasRenderingContext2D) {
    const css = getComputedStyle(sheet);
    const a = ((parseFloat(css.getPropertyValue("--sheet-angle")) || 150) * Math.PI) / 180;
    const half = (Math.abs(w * Math.sin(a)) + Math.abs(h * Math.cos(a))) / 2;
    const dx = Math.sin(a) * half, dy = -Math.cos(a) * half;
    const g = c.createLinearGradient(w / 2 - dx, h / 2 - dy, w / 2 + dx, h / 2 + dy);
    g.addColorStop(0, css.getPropertyValue("--sheet-from").trim() || "#ffffff");
    flash = css.getPropertyValue("--sheet-to").trim() || flash;
    g.addColorStop(1, flash);
    return g;
  }

  function readMeteors() {
    const css = getComputedStyle(sheet);
    kinds = [["--meteor-1", "#8eecf5"], ["--meteor-2", "#98f5e1"], ["--meteor-3", "#b9fbc0"]]
      .map(([name, or]) => makeMeteor(rgb(css.getPropertyValue(name).trim() || or)));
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

    paint = sheetPaint(ctx);
    if (!kinds.length) readMeteors();
    offset = sheet.getBoundingClientRect().left;

    // a little different every time
    vWait = xs.map((_, i) => ((cols - i) / cols) * V.wait + Math.random() * V.jitter);
    hWait = ys.map((_, j) => (j / rows) * H.wait + Math.random() * H.jitter);
    draw(last);
  }

  /** How far a head is along its line, in px. It runs past the end, so its tail and the last cells finish too. */
  const headV = (i: number, t: number) => run((t - vWait[i]) / V.time) * (h + Math.max(TAIL, (h / rows) * 1.8));
  const headH = (j: number, t: number) => run((t - hWait[j]) / H.time) * (w + Math.max(TAIL, (w / cols) * 1.8));

  /** How far a cell is filled, 0 … 1: it follows the meteors on its left and bottom lines */
  const fill = (i: number, j: number, t: number) =>
    smooth((headV(i, t) - ys[j]) / ((h / rows) * 1.8)) * smooth((headH(j + 1, t) - (w - xs[i + 1])) / ((w / cols) * 1.8));

  function meteor(c: CanvasRenderingContext2D, m: Meteor, x0: number, y0: number, x1: number, y1: number) {
    const tail = c.createLinearGradient(x0, y0, x1, y1);
    tail.addColorStop(0, `rgba(${m.colour}, 0)`);
    tail.addColorStop(0.55, `rgba(${m.colour}, .8)`);
    tail.addColorStop(1, `rgba(${m.colour}, 1)`);
    c.fillStyle = tail;
    if (x0 === x1) c.fillRect(x0 - 0.25, y0, 1.5, y1 - y0);
    else c.fillRect(x1, y0 - 0.25, x0 - x1, 1.5);
    c.drawImage(m.glow, x1 - 22, y1 - 22, 45, 45);
  }

  function draw(t: number) {
    last = t;
    if (!ctx || !w || !kinds.length) return;
    const c = ctx;
    const kindOf = (line: number) => kinds[line % kinds.length];
    c.clearRect(0, 0, w, h);
    if (t <= 0) return;

    const done = t >= duration;

    /* 1. cells: each one is a window on the same gradient */
    if (done) {
      c.fillStyle = paint;
      c.fillRect(0, 0, w, h);
    } else {
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const a = fill(i, j, t);
          if (a <= 0) continue;
          const cell: [number, number, number, number] = [xs[i], ys[j], xs[i + 1] - xs[i], ys[j + 1] - ys[j]];
          c.globalAlpha = a;
          c.fillStyle = paint;
          c.fillRect(...cell);
          if (a === 1) continue;
          c.globalAlpha = Math.sin(a * Math.PI) * 0.36; // a short light while it fills
          c.fillStyle = flash;
          c.fillRect(...cell);
        }
      }
      c.globalAlpha = 1;
    }

    /* 2. the lines left behind: in the colour of their meteor while they are drawn, then as quiet as on the page */
    const settle = smooth((t - duration * 0.55) / (duration * 0.45));
    const grid = (colour: (line: number) => string) => {
      for (let i = 1; i < cols; i++) { c.fillStyle = colour(i); c.fillRect(xs[i], 0, 1, Math.min(h, headV(i, t))); }
      for (let j = 1; j < rows; j++) { const to = Math.min(w, headH(j, t)); c.fillStyle = colour(j); c.fillRect(w - to, ys[j], to, 1); }
    };
    grid(() => `rgba(${LINE}, .08)`);
    if (settle < 1) grid((line) => `rgba(${kindOf(line).colour}, ${(0.8 * (1 - settle)).toFixed(3)})`);
    c.fillStyle = `rgba(${LINE}, .14)`; // the left edge of the panel
    c.fillRect(0, 0, 1, Math.min(h, headV(0, t)));

    /* 3. the meteors themselves */
    if (done) return;
    for (let i = 0; i < cols; i++) {
      const y = headV(i, t);
      if (y > 0 && y - TAIL < h) meteor(c, kindOf(i), xs[i], y - TAIL, xs[i], y);
    }
    for (let j = 1; j < rows; j++) {
      const x = w - headH(j, t);
      if (x < w && x + TAIL > 0) meteor(c, kindOf(j), x + TAIL, ys[j], x, ys[j]);
    }
  }

  function markHeader(name: string) {
    const on = (x: number) => {
      const i = xs.findIndex((at, k) => k < cols && x - offset >= at && x - offset < xs[k + 1]);
      const j = ys.findIndex((at, k) => k < rows && HEADER.y >= at && HEADER.y < ys[k + 1]);
      return last > 0 && i >= 0 && j >= 0 && fill(i, j, last) > 0.5;
    };
    const root = document.documentElement;
    root.classList.toggle(name + "-l", on(HEADER.left));
    root.classList.toggle(name + "-r", on(offset + w - HEADER.right));
  }

  return { duration, measure, draw, lines: () => ({ xs, ys }), markHeader };
}
