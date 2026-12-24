/* Colour maths shared by the Color Contrast Checker, CSS Gradient and Box Shadow generators. */
export type Rgb = { r: number; g: number; b: number };

export function hexToRgb(hex: string): Rgb {
  const n = parseInt(hex.slice(1), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

export const rgbToHex = ({ r, g, b }: Rgb) =>
  `#${[r, g, b].map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, "0")).join("")}`;

export function rgbToHsl({ r, g, b }: Rgb): { h: number; s: number; l: number } {
  const [x, y, z] = [r / 255, g / 255, b / 255];
  const max = Math.max(x, y, z);
  const min = Math.min(x, y, z);
  const l = (max + min) / 2;
  const d = max - min;
  if (!d) return { h: 0, s: 0, l };
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = max === x ? ((y - z) / d + 6) % 6 : max === y ? (z - x) / d + 2 : (x - y) / d + 4;
  return { h: h * 60, s, l };
}

export function hslToRgb(h: number, s: number, l: number): Rgb {
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    return 255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)));
  };
  return { r: f(0), g: f(8), b: f(4) };
}

/** "#5661ff" at 40% → "rgb(86 97 255 / 40%)"; at 100% the hex stays */
export function withAlpha(hex: string, percent: number): string {
  if (percent >= 100) return hex;
  const { r, g, b } = hexToRgb(hex);
  return `rgb(${r} ${g} ${b} / ${percent}%)`;
}

/** Relative luminance as WCAG 2 defines it */
export function luminance({ r, g, b }: Rgb): number {
  const [x, y, z] = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * x + 0.7152 * y + 0.0722 * z;
}

export function contrast(a: string, b: string): number {
  const [x, y] = [luminance(hexToRgb(a)), luminance(hexToRgb(b))];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

/** Cut, never rounded up: 4.499 is not 4.5 */
export const showRatio = (ratio: number) => (Math.floor(ratio * 100 + 1e-9) / 100).toFixed(2).replace(/\.?0+$/, "");

/** The closest lighter or darker step of `color` that reaches `target` on `other`; null when no step does. */
export function closestPassing(color: string, other: string, target: number): string | null {
  if (contrast(color, other) >= target) return color;
  const { h, s, l } = rgbToHsl(hexToRgb(color));
  for (let step = 1; step <= 200; step++) {
    const found = [l - step / 200, l + step / 200]
      .filter((v) => v >= 0 && v <= 1)
      .map((v) => rgbToHex(hslToRgb(h, s, v)))
      .find((hex) => contrast(hex, other) >= target);
    if (found) return found;
  }
  return null;
}

export const randomHex = () => rgbToHex(hslToRgb(Math.random() * 360, 0.6 + Math.random() * 0.35, 0.45 + Math.random() * 0.3));
