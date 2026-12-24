"use client";

/* THE PARTS EVERY TOOL IS BUILT FROM
   Buttons, switches, sliders, colour fields, the drop zone and the code field.
   Styles: styles/tool-ui.css (everything starts with .tw)

   Note: the site scripts (lib/site) change some elements directly (.btn, .chip, .link, [data-reveal]…).
   React owns everything in here, so none of those classes are used inside a tool. */
import { useCallback, useEffect, useId, useMemo, useRef, useState, type ButtonHTMLAttributes, type ReactNode, type Ref } from "react";
import { copyText } from "@/lib/tools/browser";
import ToolIcon, { type ToolIconName } from "./ToolIcon";

const cx = (...names: (string | false | null | undefined)[]) => names.filter(Boolean).join(" ");

/* ---------- Buttons ---------- */
type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { icon?: ToolIconName; main?: boolean; quiet?: boolean };

export function Button({ icon, main, quiet, className, children, ...rest }: ButtonProps) {
  return (
    <button type="button" className={cx("tw-btn", main && "tw-btn--main", quiet && "tw-btn--quiet", className)} {...rest}>
      {icon ? <ToolIcon name={icon} /> : null}
      <span>{children}</span>
    </button>
  );
}

export function IconButton({ icon, label, className, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { icon: ToolIconName; label: string }) {
  return (
    <button type="button" className={cx("tw-ibtn", className)} aria-label={label} title={label} {...rest}>
      <ToolIcon name={icon} />
    </button>
  );
}

/** Copies `text`; the label turns into "Copied" for a moment. */
export function CopyButton({ text, label = "Copy", main, disabled, name }: { text: string | (() => string); label?: string; main?: boolean; disabled?: boolean; name?: string }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const word = state === "done" ? "Copied" : state === "failed" ? "Can't copy" : label;
  return (
    <button
      type="button"
      className={cx("tw-btn", main && "tw-btn--main")}
      disabled={disabled}
      aria-label={state === "idle" ? name : undefined}
      onClick={async () => {
        setState((await copyText(typeof text === "function" ? text() : text)) ? "done" : "failed");
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setState("idle"), 1800);
      }}
    >
      <ToolIcon name={state === "done" ? "check" : "copy"} />
      {/* the longest word keeps its room, so the button never jumps */}
      <span className="tw-btn__swap" data-room={label.length > 6 ? label : "Copied"} aria-live="polite">{word}</span>
    </button>
  );
}

/* ---------- Choices ---------- */
export function Segmented<T extends string>({ label, value, options, onChange, showLabel }: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
  showLabel?: boolean;
}) {
  const id = useId();
  return (
    <fieldset className="tw-seg">
      <legend className={showLabel ? "tw-label" : "visually-hidden"}>{label}</legend>
      <div className="tw-seg__in">
        {options.map((o) => (
          <label key={o.value} className="tw-seg__one">
            <input type="radio" name={id} value={o.value} checked={o.value === value} onChange={() => onChange(o.value)} />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Switch({ label, hint, checked, onChange }: { label: string; hint?: string; checked: boolean; onChange: (on: boolean) => void }) {
  return (
    <label className="tw-switch">
      <input type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <i aria-hidden="true" />
      <span>{label}{hint ? <small>{hint}</small> : null}</span>
    </label>
  );
}

export function Select<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: { value: T; label: string }[]; onChange: (value: T) => void }) {
  return (
    <label className="tw-field">
      <span className="tw-label">{label}</span>
      <span className="tw-select">
        <select value={value} onChange={(e) => onChange(e.target.value as T)}>
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <ToolIcon name="chevron" />
      </span>
    </label>
  );
}

/** A slider with the exact number next to it; both can be used. */
export function Slider({ label, value, min, max, step = 1, unit = "", onChange, disabled }: {
  label: string; value: number; min: number; max: number; step?: number; unit?: string; onChange: (value: number) => void; disabled?: boolean;
}) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null); // while a number is being typed
  const fill = ((value - min) / (max - min)) * 100;
  const commit = (text: string) => {
    const n = Number(text);
    if (text.trim() !== "" && Number.isFinite(n)) onChange(Math.min(max, Math.max(min, n)));
  };
  return (
    <div className={cx("tw-slider", disabled && "is-off")}>
      <div className="tw-slider__top">
        <label className="tw-label" htmlFor={id}>{label}</label>
        <span className="tw-num">
          <input
            type="number" inputMode="decimal" aria-label={`${label}, exact value`} min={min} max={max} step={step} disabled={disabled}
            value={draft ?? value}
            onChange={(e) => { setDraft(e.target.value); commit(e.target.value); }}
            onBlur={() => setDraft(null)}
          />
          {unit ? <span aria-hidden="true">{unit}</span> : null}
        </span>
      </div>
      <input
        id={id} type="range" min={min} max={max} step={step} value={value} disabled={disabled}
        aria-valuetext={`${value}${unit}`} style={{ "--fill": `${fill}%` }}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

/* ---------- Colour ---------- */
const HEX = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;

/** "#abc" or "abc" → "#aabbcc"; anything else → null */
export function toHex(text: string): string | null {
  const m = HEX.exec(text.trim());
  if (!m) return null;
  const h = m[1].length === 3 ? m[1].replace(/./g, "$&$&") : m[1];
  return `#${h.toLowerCase()}`;
}

/** Any other CSS colour ("tomato", "rgb(86 97 255)", "hsl(236 100% 67%)"…) → hex; see-through ones → null */
function cssToHex(text: string): string | null {
  const value = text.trim();
  if (value.length < 3 || typeof CSS === "undefined" || !CSS.supports("color", value)) return null;
  const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  ctx.fillStyle = value;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
  return a === 255 ? `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}` : null;
}

export function ColorField({ label, value, onChange, hideLabel }: { label: string; value: string; onChange: (hex: string) => void; hideLabel?: boolean }) {
  const [draft, setDraft] = useState<string | null>(null);
  const [bad, setBad] = useState(false);
  return (
    <div className="tw-field">
      <span className={hideLabel ? "visually-hidden" : "tw-label"}>{label}</span>
      <span className="tw-color">
        <span className="tw-color__chip" style={{ background: value }}>
          <input type="color" value={value} aria-label={`${label}: pick a color`} onChange={(e) => { setDraft(null); setBad(false); onChange(e.target.value); }} />
        </span>
        <input
          type="text" spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label={`${label}: hex value or any CSS color`} aria-invalid={bad || undefined}
          value={draft ?? value}
          onChange={(e) => {
            setDraft(e.target.value);
            const hex = toHex(e.target.value) ?? cssToHex(e.target.value);
            setBad(!hex);
            if (hex) onChange(hex);
          }}
          onBlur={() => { setDraft(null); setBad(false); }}
        />
      </span>
    </div>
  );
}

/* ---------- Files ---------- */
type DropProps = {
  title: string;
  hint: string;
  accept: string;
  multiple?: boolean;
  button: string;
  onFiles: (files: File[]) => void;
  /** a slim bar once there is something to work with */
  small?: boolean;
  /** also takes files pasted with Ctrl/Cmd + V */
  paste?: boolean;
  children?: ReactNode;
};

export function DropZone({ title, hint, accept, multiple, button, onFiles, small, paste, children }: DropProps) {
  const [over, setOver] = useState(false);
  const depth = useRef(0);
  const input = useRef<HTMLInputElement>(null);
  const take = useRef(onFiles);
  useEffect(() => { take.current = onFiles; });

  useEffect(() => {
    if (!paste) return;
    const onPaste = (e: ClipboardEvent) => {
      const files = Array.from(e.clipboardData?.files ?? []);
      if (files.length) { e.preventDefault(); take.current(files); }
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [paste]);

  return (
    <div
      className={cx("tw-drop", small && "tw-drop--small", over && "is-over")}
      onDragEnter={(e) => { e.preventDefault(); depth.current++; setOver(true); }}
      onDragOver={(e) => e.preventDefault()}
      onDragLeave={() => { if (--depth.current <= 0) { depth.current = 0; setOver(false); } }}
      onDrop={(e) => {
        e.preventDefault();
        depth.current = 0;
        setOver(false);
        const files = Array.from(e.dataTransfer.files);
        if (files.length) onFiles(multiple ? files : files.slice(0, 1));
      }}
    >
      {small ? null : <span className="tw-drop__icon"><ToolIcon name="upload" /></span>}
      <p className="tw-drop__title">{title}</p>
      <p className="tw-drop__hint">{hint}</p>
      <div className="tw-drop__row">
        <Button icon="file" main={!small} onClick={() => input.current?.click()}>{button}</Button>
        {children}
      </div>
      <input
        ref={input} type="file" accept={accept} multiple={multiple} hidden tabIndex={-1} aria-label={button}
        onChange={(e) => {
          const files = Array.from(e.target.files ?? []);
          e.target.value = ""; // the same file can be picked again
          if (files.length) onFiles(files);
        }}
      />
    </div>
  );
}

/** A button that opens the file picker. */
export function FileButton({ accept, onFile, children }: { accept?: string; onFile: (file: File) => void; children: ReactNode }) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <>
      <Button icon="upload" onClick={() => input.current?.click()}>{children}</Button>
      <input
        ref={input} type="file" accept={accept} hidden tabIndex={-1} aria-hidden="true"
        onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) onFile(f); }}
      />
    </>
  );
}

/* ---------- Text and code ---------- */
/** The head of a pane: its name on the left, its buttons on the right. */
export function PaneHead({ title, htmlFor, note, children }: { title: string; htmlFor?: string; note?: ReactNode; children?: ReactNode }) {
  return (
    <div className="tw-pane__head">
      {htmlFor ? <label className="tw-pane__title" htmlFor={htmlFor}>{title}</label> : <p className="tw-pane__title">{title}</p>}
      {note ? <span className="tw-pane__note">{note}</span> : null}
      {children ? <div className="tw-pane__tools">{children}</div> : null}
    </div>
  );
}

type CodeFieldProps = {
  id: string;
  label?: string;
  value: string;
  onChange?: (value: string) => void;
  readOnly?: boolean;
  placeholder?: string;
  /** line numbers on the left (long lines then scroll sideways instead of wrapping) */
  lines?: boolean;
  /** marks this line in red */
  errorLine?: number;
  invalid?: boolean;
  onDropFile?: (file: File) => void;
  fieldRef?: Ref<HTMLTextAreaElement>;
};

export function CodeField({ id, label, value, onChange, readOnly, placeholder, lines, errorLine, invalid, onDropFile, fieldRef }: CodeFieldProps) {
  const gutter = useRef<HTMLDivElement>(null);
  const [over, setOver] = useState(false);
  const count = lines ? value.split("\n").length : 0;
  return (
    <div className={cx("tw-code", lines && "tw-code--lines", over && "is-over", invalid && "is-bad")}>
      {lines ? (
        <div className="tw-code__gutter" aria-hidden="true">
          <div ref={gutter}>
            {errorLine ? (
              <>
                {numbers(1, errorLine - 1)}<b>{errorLine}</b>{"\n"}{numbers(errorLine + 1, count)}
              </>
            ) : numbers(1, count)}
          </div>
        </div>
      ) : null}
      <textarea
        id={id} ref={fieldRef} value={value} readOnly={readOnly} placeholder={placeholder} aria-label={label} aria-invalid={invalid || undefined}
        spellCheck={false} autoCapitalize="off" autoComplete="off" autoCorrect="off" wrap={lines ? "off" : "soft"} data-lenis-prevent=""
        onChange={(e) => onChange?.(e.target.value)}
        onScroll={(e) => { if (gutter.current) gutter.current.style.transform = `translateY(${-e.currentTarget.scrollTop}px)`; }}
        onDragOver={onDropFile ? (e) => { if (e.dataTransfer.types.includes("Files")) { e.preventDefault(); setOver(true); } } : undefined}
        onDragLeave={onDropFile ? () => setOver(false) : undefined}
        onDrop={onDropFile ? (e) => {
          setOver(false);
          const file = e.dataTransfer.files[0];
          if (file) { e.preventDefault(); onDropFile(file); }
        } : undefined}
      />
    </div>
  );
}

function numbers(from: number, to: number): string {
  let out = "";
  for (let i = from; i <= to; i++) out += `${i}\n`;
  return out;
}

/* ---------- Messages ---------- */
export function Status({ tone = "info", children }: { tone?: "info" | "good" | "bad"; children: ReactNode }) {
  return (
    <div className={`tw-status tw-status--${tone}`} role={tone === "bad" ? "alert" : "status"}>
      {tone === "info" ? null : <ToolIcon name={tone === "good" ? "check" : "alert"} />}
      <div>{children}</div>
    </div>
  );
}

/** Code made by a tool (CSS, Tailwind…), with its copy button. */
export function Output({ title, code, children }: { title: string; code: string; children?: ReactNode }) {
  return (
    <div className="tw-out">
      <PaneHead title={title}>
        {children}
        <CopyButton text={code} main name={`Copy ${title}`} />
      </PaneHead>
      <pre className="tw-out__code" tabIndex={0} data-lenis-prevent=""><code>{code}</code></pre>
    </div>
  );
}

/* ---------- Hooks ---------- */
/** The value, `ms` after it stopped changing. */
export function useSettled<T>(value: T, ms: number): T {
  const [settled, setSettled] = useState(value);
  useEffect(() => {
    const t = window.setTimeout(() => setSettled(value), ms);
    return () => window.clearTimeout(t);
  }, [value, ms]);
  return settled;
}

/** Object URLs that are given back to the browser when the tool is left. */
export function useObjectUrls() {
  const urls = useRef(new Set<string>());
  useEffect(() => {
    const all = urls.current;
    return () => { all.forEach((u) => URL.revokeObjectURL(u)); all.clear(); };
  }, []);
  const create = useCallback((blob: Blob) => { const u = URL.createObjectURL(blob); urls.current.add(u); return u; }, []);
  const drop = useCallback((url?: string) => { if (url && urls.current.delete(url)) URL.revokeObjectURL(url); }, []);
  return useMemo(() => ({ create, drop }), [create, drop]);
}
