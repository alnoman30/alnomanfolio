/* Draws code as a picture for Code to Screenshot. The preview and the download are drawn by the
   same function, so what you see is exactly what you get. */
export type TokenKind = "kw" | "str" | "num" | "com" | "fn" | "type" | "attr" | "tag" | "add" | "del";
export type Theme = { id: string; name: string; back: string; bar: string; text: string; faint: string; tokens: Record<TokenKind, string> };
export type Token = { text: string; kind: TokenKind | null };

export const THEMES: Theme[] = [
  { id: "blue", name: "Blue hour", back: "#171a2b", bar: "#1f2338", text: "#e4e8fb", faint: "#676d92", tokens: { kw: "#8fa5ff", str: "#a5e3c4", num: "#ffc48a", com: "#7a80a6", fn: "#b9d0ff", type: "#ffd98f", attr: "#9fd8f5", tag: "#8fa5ff", add: "#a5e3c4", del: "#ff9d9d" } },
  { id: "charcoal", name: "Charcoal", back: "#1e1e1e", bar: "#292929", text: "#f4f5f3", faint: "#777873", tokens: { kw: "#ff9d7a", str: "#c8dd8c", num: "#8fd3ff", com: "#8d8e8a", fn: "#ffe09a", type: "#9fe0cf", attr: "#f3b6d3", tag: "#ff9d7a", add: "#c8dd8c", del: "#ff8f8f" } },
  { id: "forest", name: "Forest", back: "#10211c", bar: "#172c26", text: "#e2efe8", faint: "#5f7f73", tokens: { kw: "#7fdcab", str: "#f2d58a", num: "#ffb38a", com: "#71917f", fn: "#c2f0d8", type: "#a6d6f2", attr: "#d6e89a", tag: "#7fdcab", add: "#a3e6a1", del: "#ff9d94" } },
  { id: "plum", name: "Plum", back: "#241627", bar: "#301f34", text: "#f6e9f5", faint: "#8b6f8e", tokens: { kw: "#ff9ecb", str: "#ffd9a0", num: "#a9c8ff", com: "#a084a2", fn: "#e3bcff", type: "#9ee6da", attr: "#ffc0b0", tag: "#ff9ecb", add: "#b4e6a6", del: "#ff9b9b" } },
  { id: "paper", name: "Paper (light)", back: "#fbfaf6", bar: "#f1efe8", text: "#2b2b2b", faint: "#8f8d84", tokens: { kw: "#9a2f6e", str: "#2c6e3f", num: "#a3480b", com: "#77756c", fn: "#2a4fb0", type: "#7a4e00", attr: "#0f6a7a", tag: "#9a2f6e", add: "#2c6e3f", del: "#b32d2d" } },
  { id: "ice", name: "Ice (light)", back: "#f5f8ff", bar: "#e6edfd", text: "#1d2340", faint: "#7c86aa", tokens: { kw: "#4340ea", str: "#12704f", num: "#b04c12", com: "#6b7496", fn: "#1f5fbf", type: "#8a3fa8", attr: "#0c6b86", tag: "#4340ea", add: "#12704f", del: "#b82c3c" } },
];

export type Backdrop = { id: string; name: string; stops: string[] | null }; // null: see-through
export const BACKDROPS: Backdrop[] = [
  { id: "pastel", name: "Pastel", stops: ["#ffc6ff", "#bdb2ff", "#9bf6ff"] },
  { id: "mango", name: "Mango", stops: ["#ffe29a", "#ff9a3d", "#f0523a"] },
  { id: "tea", name: "Tea", stops: ["#dff3b4", "#7fc97a", "#136f5b"] },
  { id: "lotus", name: "Lotus", stops: ["#ffe3ec", "#f7a8c4", "#a3437f"] },
  { id: "rain", name: "Rain", stops: ["#d7e3ea", "#7f9bb0", "#2b3f55"] },
  { id: "night", name: "Night", stops: ["#3a3d5c", "#1d1f33", "#0e0f1a"] },
  { id: "none", name: "See-through", stops: null },
];

const KINDS: Record<string, TokenKind> = {
  keyword: "kw", "selector-tag": "kw", "selector-pseudo": "kw", meta: "com", "template-tag": "kw", operator: "kw", section: "fn",
  string: "str", regexp: "str", symbol: "str", char: "str", link: "str", code: "str",
  number: "num", literal: "num", bullet: "num", "variable.constant_": "num",
  comment: "com", quote: "com", doctag: "com",
  title: "fn", "title.function_": "fn", "title.class_": "type", type: "type", built_in: "type", class: "type",
  attr: "attr", attribute: "attr", "selector-class": "attr", "selector-id": "attr", "selector-attr": "attr", property: "attr", variable: "attr", "template-variable": "attr", "variable.language_": "kw",
  name: "tag", tag: "tag", addition: "add", deletion: "del",
};

/** The HTML that highlight.js makes, as lines of coloured pieces. */
export function readTokens(html: string): Token[][] {
  const doc = new DOMParser().parseFromString(`<pre>${html}</pre>`, "text/html");
  const lines: Token[][] = [[]];
  const walk = (node: Node, kind: TokenKind | null) => {
    node.childNodes.forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        (child.textContent ?? "").split("\n").forEach((text, i) => {
          if (i) lines.push([]);
          if (text) lines[lines.length - 1].push({ text, kind });
        });
      } else if (child instanceof Element || child.nodeType === Node.ELEMENT_NODE) {
        const names = Array.from((child as Element).classList).map((c) => c.replace(/^hljs-/, ""));
        // the text inside ${…} and <tag …> is normal text again
        walk(child, names[0] === "subst" || names[0] === "params" ? null : KINDS[names.join(".")] ?? KINDS[names[0]] ?? kind);
      }
    });
  };
  walk(doc.querySelector("pre")!, null);
  return lines;
}

export type ImageOptions = {
  lines: Token[][];
  theme: Theme;
  backdrop: Backdrop;
  title: string;
  padding: number;
  fontSize: number;
  radius: number;
  numbers: boolean;
  dots: boolean;
  shadow: boolean;
};

const FONT = `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
const MAX_SIDE = 16_000; // px; browsers refuse larger pictures
const MAX_AREA = 120_000_000;

/** Draws the picture at `scale` and returns the scale it really used (very long code gets a smaller one). */
export function drawCode(canvas: HTMLCanvasElement, o: ImageOptions, scale: number): { width: number; height: number; scale: number } {
  const ctx = canvas.getContext("2d")!;
  const { theme, fontSize } = o;
  const lineHeight = Math.round(fontSize * 1.62);
  const inner = Math.round(fontSize * 1.6);
  const barHeight = o.dots || o.title ? Math.round(fontSize * 1.4 + 26) : 0;
  const font = `500 ${fontSize}px ${FONT}`;

  ctx.font = font;
  const digits = String(o.lines.length).length;
  const gutter = o.numbers ? ctx.measureText("0".repeat(Math.max(2, digits))).width + fontSize * 1.5 : 0;
  const longest = o.lines.reduce((max, line) => Math.max(max, line.reduce((w, t) => w + ctx.measureText(t.text).width, 0)), 0);
  ctx.font = `600 ${Math.round(fontSize * 0.86)}px ${FONT}`;
  const titleWidth = o.title ? ctx.measureText(o.title).width + (o.dots ? 150 : 60) : 0;

  const boxW = Math.ceil(Math.max(longest + gutter + inner * 2, titleWidth, fontSize * 24));
  const boxH = Math.ceil(barHeight + o.lines.length * lineHeight + inner * (barHeight ? 1.6 : 2));
  const width = boxW + o.padding * 2;
  const height = boxH + o.padding * 2;
  const s = Math.min(scale, MAX_SIDE / width, MAX_SIDE / height, Math.sqrt(MAX_AREA / (width * height)));

  canvas.width = Math.round(width * s);
  canvas.height = Math.round(height * s);
  ctx.setTransform(s, 0, 0, s, 0, 0);
  ctx.clearRect(0, 0, width, height);

  if (o.backdrop.stops) {
    const g = ctx.createLinearGradient(0, 0, width, height);
    o.backdrop.stops.forEach((c, i, all) => g.addColorStop(all.length === 1 ? 0 : i / (all.length - 1), c));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, width, height);
  }

  const x = o.padding;
  const y = o.padding;
  const box = () => { ctx.beginPath(); ctx.roundRect(x, y, boxW, boxH, o.radius); };
  ctx.save();
  if (o.shadow && o.padding >= 12) {
    // shadows are not scaled by the canvas itself
    ctx.shadowColor = "rgba(8, 10, 30, .42)";
    ctx.shadowBlur = Math.min(60, o.padding * 0.9) * s;
    ctx.shadowOffsetY = Math.min(26, o.padding * 0.36) * s;
  }
  ctx.fillStyle = theme.back;
  box();
  ctx.fill();
  ctx.restore();

  ctx.save();
  box();
  ctx.clip();
  if (barHeight) {
    ctx.fillStyle = theme.bar;
    ctx.fillRect(x, y, boxW, barHeight);
    const mid = y + barHeight / 2;
    if (o.dots) {
      // three rings in the theme's own colour
      const r = Math.max(5, fontSize * 0.36);
      ctx.fillStyle = theme.faint;
      for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(x + inner + r + i * r * 3.1, mid, r, 0, Math.PI * 2); ctx.fill(); }
    }
    if (o.title) {
      ctx.font = `600 ${Math.round(fontSize * 0.86)}px ${FONT}`;
      ctx.fillStyle = theme.text;
      ctx.textBaseline = "middle";
      ctx.textAlign = "center";
      ctx.fillText(o.title, x + boxW / 2, mid + 1);
      ctx.textAlign = "left";
    }
  }
  ctx.font = font;
  ctx.textBaseline = "middle";
  const top = y + barHeight + inner * (barHeight ? 0.8 : 1);
  o.lines.forEach((line, i) => {
    const mid = top + i * lineHeight + lineHeight / 2;
    if (o.numbers) {
      ctx.fillStyle = theme.faint;
      ctx.textAlign = "right";
      ctx.fillText(String(i + 1), x + inner + gutter - fontSize * 1.5, mid);
      ctx.textAlign = "left";
    }
    let left = x + inner + gutter;
    for (const t of line) {
      ctx.fillStyle = t.kind ? theme.tokens[t.kind] : theme.text;
      ctx.fillText(t.text, left, mid);
      left += ctx.measureText(t.text).width;
    }
  });
  ctx.restore();
  return { width: canvas.width, height: canvas.height, scale: s };
}
