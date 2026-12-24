/* JSON reader for the JSON Formatter.
   JSON.parse is not used on purpose: it rounds long numbers (12345678901234567890), rewrites
   1.0 as 1 and drops repeated keys without a word. This reader keeps every number and string
   exactly as it was typed, and its errors say what is wrong and where. */

export type JsonNode =
  | { t: "obj"; entries: { key: string; value: JsonNode }[] } // key: raw, with its quotes
  | { t: "arr"; items: JsonNode[] }
  | { t: "str" | "num" | "lit"; raw: string };

export class JsonError extends Error {
  constructor(message: string, readonly pos: number, readonly end = pos + 1) { super(message); }
}

export type JsonStats = { keys: number; depth: number; repeated: string[] };

const WS = /[ \t\r\n]*/y;
const NUMBER = /-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/y;
const WORD = /[A-Za-z_$][\w$]*/y;
const NUMBER_LIKE = /[+-]?[\w.+-]+/y;

export function parseJson(src: string): { root: JsonNode; stats: JsonStats } {
  let i = 0;
  const stats: JsonStats = { keys: 0, depth: 0, repeated: [] };

  const at = (re: RegExp): string => {
    re.lastIndex = i;
    return re.exec(src)?.[0] ?? "";
  };
  const skip = () => {
    i += at(WS).length;
    if (src[i] === "/" && (src[i + 1] === "/" || src[i + 1] === "*")) throw new JsonError("JSON does not allow comments", i, i + 2);
    if (src.charCodeAt(i) === 0xa0) throw new JsonError("There is a non-breaking space here, use a normal space", i);
  };

  function string(what: string): string {
    const start = i;
    i++;
    for (;;) {
      const c = src[i];
      if (c === undefined) throw new JsonError(`This ${what} is never closed, a " is missing`, start);
      if (c === '"') { i++; return src.slice(start, i); }
      if (c === "\n" || c === "\r") throw new JsonError(`This ${what} is not closed on its line. Add the missing ", or write a line break as \\n`, start, i);
      if (c < " ") throw new JsonError(c === "\t" ? "A tab inside text must be written as \\t" : "A control character inside text must be escaped", i);
      if (c === "\\") {
        const e = src[i + 1];
        if (e === "u") {
          if (!/^[0-9a-fA-F]{4}$/.test(src.slice(i + 2, i + 6))) throw new JsonError("\\u needs four hex digits after it", i, i + 2);
          i += 6;
        } else if (e !== undefined && '"\\/bfnrt'.includes(e)) i += 2;
        else throw new JsonError(`\\${e ?? ""} is not a valid escape. A backslash itself is written as \\\\`, i, i + 2);
        continue;
      }
      i++;
    }
  }

  function value(depth: number): JsonNode {
    stats.depth = Math.max(stats.depth, depth);
    const c = src[i];
    if (c === undefined) throw new JsonError("The JSON ends too early, a value is missing", Math.max(0, src.length - 1));
    if (c === '"') return { t: "str", raw: string("text") };
    if (c === "{") return object(depth + 1);
    if (c === "[") return array(depth + 1);
    if (c === "'") throw new JsonError('Text needs double quotes ("), not single ones', i);
    if (c === "“" || c === "”") throw new JsonError('These are curly quotes. JSON needs straight ones (")', i);
    if (c === ",") throw new JsonError("There is a comma, but no value before it", i);
    if (c === "}" || c === "]") throw new JsonError(`A value is missing before this ${c}`, i);
    if (c === "-" || c === "+" || c === "." || (c >= "0" && c <= "9")) {
      const n = at(NUMBER);
      const all = at(NUMBER_LIKE);
      if (n && n === all) { i += n.length; return { t: "num", raw: n }; }
      if (/^[+-]?0\d/.test(all)) throw new JsonError("A number cannot start with 0", i, i + all.length);
      if (all[0] === "+") throw new JsonError("A number cannot start with +", i, i + all.length);
      if (/^-?\./.test(all)) throw new JsonError("Write the 0 before the decimal point", i, i + all.length);
      throw new JsonError(`${all || c} is not a valid number`, i, i + Math.max(1, all.length));
    }
    const w = at(WORD);
    if (w === "true" || w === "false" || w === "null") { i += w.length; return { t: "lit", raw: w }; }
    if (/^(true|false|null)$/i.test(w)) throw new JsonError(`${w} must be written in small letters: ${w.toLowerCase()}`, i, i + w.length);
    if (/^(undefined|NaN|Infinity|None)$/.test(w)) throw new JsonError(`${w} does not exist in JSON, use null instead`, i, i + w.length);
    if (w) throw new JsonError(`${w} is not a JSON value. Text needs double quotes`, i, i + w.length);
    throw new JsonError(`Did not expect ${c} here`, i);
  }

  /** After a value: a comma, or the closing bracket. True when the list goes on. */
  function next(close: string, open: number): boolean {
    skip();
    const c = src[i];
    if (c === close) { i++; return false; }
    if (c === ",") {
      const comma = i++;
      skip();
      if (src[i] === close) throw new JsonError(`Remove this comma, nothing follows it before the ${close}`, comma);
      if (src[i] === ",") throw new JsonError("There are two commas in a row", i);
      return true;
    }
    if (c === undefined) throw new JsonError(`This ${src[open]} is never closed, a ${close} is missing`, open);
    if (c === "}" || c === "]") throw new JsonError(`Expected ${close} here, not ${c}`, i);
    throw new JsonError("A comma is missing before this", i);
  }

  function object(depth: number): JsonNode {
    const open = i++;
    const entries: { key: string; value: JsonNode }[] = [];
    const seen = new Set<string>();
    skip();
    if (src[i] === "}") { i++; stats.depth = Math.max(stats.depth, depth); return { t: "obj", entries }; }
    do {
      skip();
      const c = src[i];
      if (c === undefined) throw new JsonError("This { is never closed, a } is missing", open);
      if (c === "'") throw new JsonError('Key names need double quotes ("), not single ones', i);
      if (c !== '"') {
        const w = at(WORD);
        throw new JsonError(w ? `The key ${w} needs double quotes around it` : "A key name in double quotes should be here", i, i + Math.max(1, w.length));
      }
      const key = string("key name");
      if (seen.has(key) && !stats.repeated.includes(key)) stats.repeated.push(key);
      seen.add(key);
      stats.keys++;
      skip();
      if (src[i] !== ":") throw new JsonError(`A colon is missing after ${key.length > 30 ? "this key" : key}`, i < src.length ? i : i - 1);
      i++;
      skip();
      entries.push({ key, value: value(depth) });
    } while (next("}", open));
    return { t: "obj", entries };
  }

  function array(depth: number): JsonNode {
    const open = i++;
    const items: JsonNode[] = [];
    skip();
    if (src[i] === "]") { i++; stats.depth = Math.max(stats.depth, depth); return { t: "arr", items }; }
    do { skip(); items.push(value(depth)); } while (next("]", open));
    return { t: "arr", items };
  }

  if (src.charCodeAt(0) === 0xfeff) i = 1; // byte order mark some editors add
  try {
    skip();
    if (i >= src.length) throw new JsonError("There is nothing to read yet", 0);
    const root = value(0);
    skip();
    if (i < src.length) throw new JsonError(src[i] === "}" || src[i] === "]" ? `There is one ${src[i]} too many` : "The JSON is already complete here, this part is extra", i, src.length);
    return { root, stats };
  } catch (e) {
    if (e instanceof RangeError) throw new JsonError("This JSON is nested too deeply to read", 0);
    throw e;
  }
}

/** Writes the JSON again. `indent` "" gives one line without spaces. */
export function printJson(root: JsonNode, indent: string, sort: boolean): string {
  const nl = indent ? "\n" : "";
  const colon = indent ? ": " : ":";
  const out: string[] = [];
  const write = (n: JsonNode, pad: string) => {
    if (n.t === "obj" || n.t === "arr") {
      const [a, b] = n.t === "obj" ? "{}" : "[]";
      const list = n.t === "obj" ? (sort ? sorted(n.entries) : n.entries) : n.items;
      if (!list.length) { out.push(a, b); return; }
      const inner = pad + indent;
      out.push(a);
      list.forEach((one, k) => {
        out.push(k ? "," : "", nl, inner);
        if ("key" in one) { out.push(one.key, colon); write(one.value, inner); } else write(one, inner);
      });
      out.push(nl, pad, b);
    } else out.push(n.raw);
  };
  write(root, "");
  return out.join("");
}

export function sorted<T extends { key: string }>(entries: T[]): T[] {
  return [...entries].sort((x, y) => (x.key < y.key ? -1 : x.key > y.key ? 1 : 0));
}

export function lineAndColumn(src: string, pos: number): { line: number; column: number } {
  const before = src.slice(0, pos);
  const line = before.split("\n").length;
  return { line, column: pos - (before.lastIndexOf("\n") + 1) + 1 };
}

const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Coloured HTML of JSON made by printJson. Every piece of it is escaped. */
export function highlightJson(json: string): string {
  const TOKEN = /("(?:\\.|[^"\\])*")(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g;
  let html = "";
  let last = 0;
  for (const m of json.matchAll(TOKEN)) {
    html += escapeHtml(json.slice(last, m.index));
    if (m[1]) html += `<span class="${m[2] ? "j-key" : "j-str"}">${escapeHtml(m[1])}</span>${m[2] ?? ""}`;
    else html += `<span class="${/^[tfn]/.test(m[0]) ? "j-lit" : "j-num"}">${m[0]}</span>`;
    last = m.index + m[0].length;
  }
  return html + escapeHtml(json.slice(last));
}
