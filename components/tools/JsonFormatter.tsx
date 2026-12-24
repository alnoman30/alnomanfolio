"use client";

/* JSON FORMATTER · logic: lib/tools/json.ts */
import { useDeferredValue, useMemo, useRef, useState } from "react";
import { byteLength, downloadText, formatBytes, formatNumber } from "@/lib/tools/browser";
import { highlightJson, JsonError, lineAndColumn, parseJson, printJson, sorted, type JsonNode } from "@/lib/tools/json";
import { Button, CodeField, CopyButton, FileButton, PaneHead, Segmented, Status, Switch } from "./ui";
import ToolIcon from "./ToolIcon";

type Style = "2" | "4" | "tab" | "min";
const INDENT: Record<Style, string> = { "2": "  ", "4": "    ", tab: "\t", min: "" };
const SHOWN = 200_000; // characters of a long result that are put on the page; copy and save always give all of it

const EXAMPLE = `{"site":"alnoman.vercel.app","owner":{"name":"Abdullah Al Noman","city":"Dhaka"},"tools":["SVG Optimizer","JSON Formatter","Regex Tester"],"free":true,"orderId":12345678901234567890,"rating":null}`;

export default function JsonFormatter() {
  const [input, setInput] = useState(EXAMPLE);
  const [style, setStyle] = useState<Style>("2");
  const [sort, setSort] = useState(false);
  const [view, setView] = useState<"code" | "tree">("code");
  const field = useRef<HTMLTextAreaElement>(null);

  const source = useDeferredValue(input); // typing stays smooth in a big file
  const parsed = useMemo(() => {
    if (!source.trim()) return null;
    try { return { ok: true as const, ...parseJson(source) }; }
    catch (e) {
      const err = e instanceof JsonError ? e : new JsonError("This JSON could not be read", 0);
      return { ok: false as const, err, ...lineAndColumn(source, err.pos) };
    }
  }, [source]);
  const output = useMemo(() => (parsed?.ok ? printJson(parsed.root, INDENT[style], sort) : ""), [parsed, style, sort]);
  const html = useMemo(() => highlightJson(output.length > SHOWN ? output.slice(0, output.lastIndexOf("\n", SHOWN) + 1 || SHOWN) : output), [output]);

  const open = async (file: File) => setInput(await file.text());
  const showError = () => {
    const el = field.current;
    if (!el || !parsed || parsed.ok) return;
    el.focus({ preventScroll: true });
    el.setSelectionRange(parsed.err.pos, Math.min(source.length, parsed.err.end));
    const line = parseFloat(getComputedStyle(el).lineHeight) || 22;
    el.scrollTop = Math.max(0, (parsed.line - 5) * line);
  };

  return (
    <div className="tw">
      <div className="tw__bar">
        <Segmented
          label="Style" value={style} onChange={setStyle}
          options={[{ value: "2", label: "2 spaces" }, { value: "4", label: "4 spaces" }, { value: "tab", label: "Tabs" }, { value: "min", label: "Minify" }]}
        />
        <Switch label="Sort keys A to Z" checked={sort} onChange={setSort} />
        <div className="tw__push">
          <FileButton accept=".json,.txt,.geojson,.webmanifest,application/json" onFile={open}>Open file</FileButton>
          <Button icon="wand" onClick={() => setInput(EXAMPLE)}>Example</Button>
          <Button icon="trash" disabled={!input} onClick={() => { setInput(""); field.current?.focus(); }}>Clear</Button>
        </div>
      </div>

      <div className="tw__cols">
        <section className="tw-pane">
          <PaneHead title="Your JSON" htmlFor="json-in" />
          <CodeField
            id="json-in" fieldRef={field} value={input} onChange={setInput} lines onDropFile={open}
            errorLine={parsed && !parsed.ok ? parsed.line : undefined} invalid={!!parsed && !parsed.ok}
            placeholder="Paste JSON here, or drop a .json file"
          />
        </section>

        <section className="tw-pane">
          <PaneHead title="Result">
            <Segmented label="Show as" value={view} onChange={setView} options={[{ value: "code", label: "Code" }, { value: "tree", label: "Tree" }]} />
            <Button icon="download" disabled={!output} onClick={() => downloadText(output, style === "min" ? "data.min.json" : "data.json", "application/json")}>Save</Button>
            <CopyButton main text={output} disabled={!output} name="Copy the result" />
          </PaneHead>
          {!parsed?.ok ? (
            <div className="tw-empty"><p>{parsed ? "Fix the marked line and the result shows up here." : "The formatted JSON shows up here."}</p></div>
          ) : view === "tree" ? (
            <div className="tw-view tw-tree" data-lenis-prevent="" tabIndex={0} aria-label="JSON tree"><TreeNode node={parsed.root} name={null} sort={sort} depth={0} last /></div>
          ) : (
            <pre className="tw-view" data-lenis-prevent="" tabIndex={0} aria-label="Formatted JSON"><code dangerouslySetInnerHTML={{ __html: html }} /></pre>
          )}
        </section>
      </div>

      {!parsed ? <Status>Paste some JSON to check it.</Status> : parsed.ok ? (
        <Status tone="good">
          <strong>Valid JSON.</strong>{" "}
          {`${formatNumber(parsed.stats.keys)} ${parsed.stats.keys === 1 ? "key" : "keys"}, ${parsed.stats.depth} ${parsed.stats.depth === 1 ? "level" : "levels"} deep, ${formatBytes(byteLength(source))} in and ${formatBytes(byteLength(output))} out.`}
          {view === "code" && output.length > SHOWN ? " The first part is shown; copy and save give you all of it." : null}
          {parsed.stats.repeated.length ? <em>{` Repeated ${parsed.stats.repeated.length === 1 ? "key" : "keys"}: ${parsed.stats.repeated.slice(0, 5).join(", ")}. Most programs only keep the last one.`}</em> : null}
        </Status>
      ) : (
        <Status tone="bad">
          <strong>{`Line ${parsed.line}, column ${parsed.column}.`}</strong>{` ${parsed.err.message}.`}
          <Button quiet onClick={showError}>Show me</Button>
        </Status>
      )}
    </div>
  );
}

const PAGE = 100; // items of a long list that are added at a time

function TreeNode({ node, name, sort, depth, last }: { node: JsonNode; name: string | null; sort: boolean; depth: number; last: boolean }) {
  const [open, setOpen] = useState(depth < 2);
  const [shown, setShown] = useState(PAGE);
  const label = name === null ? null : <span className={name.startsWith('"') ? "j-key" : "j-idx"}>{name}</span>;
  if (node.t !== "obj" && node.t !== "arr") {
    return <div className="tw-tree__leaf">{label}{label ? ": " : ""}<span className={`j-${node.t}`}>{node.raw}</span>{last ? "" : ","}</div>;
  }
  const items = node.t === "obj" ? (sort ? sorted(node.entries) : node.entries).map((e) => ({ name: e.key, value: e.value })) : node.items.map((value, i) => ({ name: String(i), value }));
  const [a, b] = node.t === "obj" ? "{}" : "[]";
  const size = `${formatNumber(items.length)} ${node.t === "obj" ? (items.length === 1 ? "key" : "keys") : items.length === 1 ? "item" : "items"}`;
  return (
    <div className="tw-tree__node">
      <button type="button" className="tw-tree__fold" aria-expanded={open} onClick={() => setOpen(!open)}>
        <ToolIcon name="chevron" />
        {label}{label ? ": " : ""}{open ? a : `${a}…${b}`}<small>{size}</small>
      </button>
      {open ? (
        <>
          <div className="tw-tree__in">
            {items.slice(0, shown).map((it, i) => <TreeNode key={i} node={it.value} name={it.name} sort={sort} depth={depth + 1} last={i === items.length - 1} />)}
            {items.length > shown ? <Button quiet onClick={() => setShown(shown + PAGE * 5)}>{`Show more (${formatNumber(items.length - shown)} left)`}</Button> : null}
          </div>
          <div>{b}{last ? "" : ","}</div>
        </>
      ) : null}
    </div>
  );
}
