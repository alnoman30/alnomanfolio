"use client";

/* CODE TO SCREENSHOT · the picture is drawn in lib/tools/code-image.ts, highlight.js finds the colours */
import { useEffect, useRef, useState } from "react";
import type { HLJSApi } from "highlight.js";
import { downloadBlob } from "@/lib/tools/browser";
import { BACKDROPS, drawCode, readTokens, THEMES, type ImageOptions, type Token } from "@/lib/tools/code-image";
import { Button, CodeField, ColorField, PaneHead, Segmented, Select, Slider, Status, Switch, useSettled } from "./ui";

const LANGUAGES: [id: string, name: string][] = [
  ["auto", "Detect it"], ["javascript", "JavaScript / JSX"], ["typescript", "TypeScript / TSX"], ["xml", "HTML / XML"], ["css", "CSS"], ["scss", "SCSS"], ["json", "JSON"], ["php", "PHP"],
  ["python", "Python"], ["java", "Java"], ["c", "C"], ["cpp", "C++"], ["csharp", "C#"], ["go", "Go"], ["rust", "Rust"], ["ruby", "Ruby"], ["swift", "Swift"], ["kotlin", "Kotlin"],
  ["sql", "SQL"], ["bash", "Bash"], ["yaml", "YAML"], ["markdown", "Markdown"], ["graphql", "GraphQL"], ["diff", "Diff"], ["plaintext", "Plain text"],
];

const EXAMPLE = `// Say hello in the visitor's own time of day
function greet(name) {
  const hour = new Date().getHours();
  const part = hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening";
  return \`Good \${part}, \${name}!\`;
}

console.log(greet("Noman"));`;

const plain = (code: string): Token[][] => code.split("\n").map((text) => (text ? [{ text, kind: null }] : []));

export default function CodeShot() {
  const [code, setCode] = useState(EXAMPLE);
  const [language, setLanguage] = useState("javascript");
  const [themeId, setThemeId] = useState("charcoal");
  const [backdropId, setBackdropId] = useState("pastel");
  const [ownColor, setOwnColor] = useState("#e9edf9");
  const [title, setTitle] = useState("greet.js");
  const [padding, setPadding] = useState(56);
  const [fontSize, setFontSize] = useState(16);
  const [radius, setRadius] = useState(16);
  const [numbers, setNumbers] = useState(true);
  const [dots, setDots] = useState(true);
  const [shadow, setShadow] = useState(true);
  const [size, setSize] = useState<"1" | "2" | "4">("2");
  const [message, setMessage] = useState<{ tone: "good" | "bad" | "info"; text: string } | null>(null);

  const [hljs, setHljs] = useState<HLJSApi | null>(null);
  const [font, setFont] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let left = false;
    import("highlight.js/lib/common").then((m) => { if (!left) setHljs(() => m.default); });
    Promise.all(["500", "600"].map((w) => document.fonts.load(`${w} 16px "JetBrains Mono"`))).finally(() => { if (!left) setFont(true); });
    return () => { left = true; };
  }, []);

  const text = useSettled(code, 60);
  const [lines, setLines] = useState<Token[][]>(() => plain(EXAMPLE));
  const [found, setFound] = useState("");
  useEffect(() => {
    const clean = text.replace(/\r\n?/g, "\n").replace(/\t/g, "  ").replace(/\s+$/, "") || " ";
    if (!hljs || language === "plaintext") { setLines(plain(clean)); setFound(""); return; }
    const r = language === "auto" ? hljs.highlightAuto(clean) : hljs.highlight(clean, { language, ignoreIllegals: true });
    setLines(readTokens(r.value));
    setFound(language === "auto" ? hljs.getLanguage(r.language ?? "")?.name ?? "" : "");
  }, [text, language, hljs]);

  const theme = THEMES.find((t) => t.id === themeId)!;
  const backdrop = backdropId === "own" ? { id: "own", name: "Own", stops: [ownColor] } : BACKDROPS.find((b) => b.id === backdropId)!;
  const options: ImageOptions = { lines, theme, backdrop, title: title.trim(), padding, fontSize, radius, numbers, dots, shadow };

  useEffect(() => {
    if (font && canvas.current) drawCode(canvas.current, options, 2);
  });

  const picture = (): Promise<{ blob: Blob; smaller: boolean }> => new Promise((ok, fail) => {
    const c = document.createElement("canvas");
    const { scale } = drawCode(c, options, Number(size));
    c.toBlob((blob) => (blob ? ok({ blob, smaller: scale < Number(size) }) : fail(new Error("too large"))), "image/png");
  });

  const save = async () => {
    try {
      const { blob, smaller } = await picture();
      downloadBlob(blob, `${(title.trim() || "code").replace(/[^\w-]+/g, "-")}.png`);
      setMessage(smaller ? { tone: "info", text: "This is a lot of code for one picture, so it was saved smaller than you chose. A few lines make a sharper picture." } : null);
    } catch { setMessage({ tone: "bad", text: "This picture is too large for your browser. Choose a smaller size." }); }
  };
  const copy = async () => {
    try {
      await navigator.clipboard.write([new ClipboardItem({ "image/png": picture().then((p) => p.blob) })]);
      setMessage({ tone: "good", text: "The picture is copied. Paste it into a post, a chat or a slide." });
    } catch { setMessage({ tone: "bad", text: "Your browser did not let the picture be copied. Download it instead." }); }
  };

  return (
    <div className="tw">
      <div className="tw-row tw-row--four">
        <Select label="Language" value={language} onChange={setLanguage} options={LANGUAGES.map(([value, label]) => ({ value, label: value === "auto" && found && language === "auto" ? `Detected: ${found}` : label }))} />
        <Select label="Theme" value={themeId} onChange={setThemeId} options={THEMES.map((t) => ({ value: t.id, label: t.name }))} />
        <label className="tw-field"><span className="tw-label">File name</span><input className="tw-input" type="text" value={title} maxLength={60} placeholder="None" onChange={(e) => setTitle(e.target.value)} /></label>
        <div className="tw-field">
          <span className="tw-label">Background</span>
          <div className="tw-dots" role="group" aria-label="Background">
            {BACKDROPS.map((b) => (
              <button key={b.id} type="button" title={b.name} aria-label={b.name} aria-pressed={b.id === backdropId} className={b.stops ? "" : "tw-check"} style={b.stops ? { background: `linear-gradient(135deg, ${b.stops.join(", ")})` } : undefined} onClick={() => setBackdropId(b.id)} />
            ))}
            <button type="button" title="Own color" aria-label="Own color" aria-pressed={backdropId === "own"} style={{ background: ownColor }} onClick={() => setBackdropId("own")} />
          </div>
        </div>
      </div>

      <div className="tw__cols tw__cols--even">
        <section className="tw-pane">
          <PaneHead title="Your code" htmlFor="shot-in"><Button icon="trash" disabled={!code} onClick={() => setCode("")}>Clear</Button></PaneHead>
          <CodeField id="shot-in" value={code} onChange={setCode} lines placeholder="Paste your code here" onDropFile={async (f) => { setCode((await f.text()).slice(0, 60_000)); setTitle(f.name); setLanguage("auto"); }} />
        </section>
        <section className="tw-pane">
          <PaneHead title="Picture">
            <Button icon="copy" onClick={() => void copy()}>Copy image</Button>
            <Button icon="download" main onClick={() => void save()}>Download PNG</Button>
          </PaneHead>
          <div className="tw-one tw-shot"><canvas ref={canvas} role="img" aria-label="Preview of the code picture" /></div>
        </section>
      </div>

      {message ? <Status tone={message.tone}>{message.text}</Status> : null}

      <div className="tw-row tw-row--opts">
        {backdropId === "own" ? <ColorField label="Own background" value={ownColor} onChange={setOwnColor} /> : null}
        <Slider label="Space around" value={padding} min={0} max={128} unit="px" onChange={setPadding} />
        <Slider label="Text size" value={fontSize} min={12} max={28} unit="px" onChange={setFontSize} />
        <Slider label="Rounded corners" value={radius} min={0} max={40} unit="px" onChange={setRadius} />
        <Segmented showLabel label="Picture size" value={size} onChange={setSize} options={[{ value: "1", label: "1x" }, { value: "2", label: "2x" }, { value: "4", label: "4x" }]} />
        <div className="tw-row__switches">
          <Switch label="Line numbers" checked={numbers} onChange={setNumbers} />
          <Switch label="Window dots" checked={dots} onChange={setDots} />
          <Switch label="Shadow" checked={shadow} onChange={setShadow} />
        </div>
      </div>
    </div>
  );
}
