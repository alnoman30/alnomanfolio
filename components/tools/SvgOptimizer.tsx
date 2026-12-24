"use client";

/* SVG OPTIMIZER · SVGO runs in lib/tools/svg.worker.ts */
import { useEffect, useRef, useState } from "react";
import { byteLength, downloadText, downloadZip, formatBytes, sizeChange, uniqueNames } from "@/lib/tools/browser";
import { EXAMPLE_SVG, SVG_DEFAULTS, type SvgAnswer, type SvgJob, type SvgOptions } from "@/lib/tools/svg";
import { Button, CodeField, CopyButton, DropZone, IconButton, PaneHead, Slider, Status, Switch } from "./ui";

type Item = { id: number; name: string; source: string; result?: string; error?: string };

export default function SvgOptimizer() {
  const [items, setItems] = useState<Item[]>([]);
  const [options, setOptions] = useState<SvgOptions>(SVG_DEFAULTS);
  const [openId, setOpenId] = useState<number | null>(null);
  const [pasting, setPasting] = useState(false);
  const [draft, setDraft] = useState("");
  const [note, setNote] = useState("");
  const [picture, setPicture] = useState<"after" | "before">("after");
  const nextId = useRef(1);

  /* ---------- the worker: every file is done again when an option changes ---------- */
  const worker = useRef<Worker | null>(null);
  const lastJob = useRef(0);
  const sent = useRef(new Map<number, number>()); // job → item; answers to an older job are ignored

  useEffect(() => () => { worker.current?.terminate(); worker.current = null; }, []);

  const optimize = (list: Item[], o: SvgOptions) => {
    const w = worker.current ??= new Worker(new URL("../../lib/tools/svg.worker.ts", import.meta.url), { type: "module" });
    w.onmessage = (e: MessageEvent<SvgAnswer>) => {
      const itemId = sent.current.get(e.data.id);
      if (itemId === undefined) return;
      sent.current.delete(e.data.id);
      setItems((all) => all.map((it) => (it.id === itemId ? { ...it, result: e.data.svg, error: e.data.error } : it)));
    };
    list.forEach((it) => {
      const id = ++lastJob.current;
      sent.current.forEach((item, job) => { if (item === it.id) sent.current.delete(job); });
      sent.current.set(id, it.id);
      w.postMessage({ id, svg: it.source, options: o } satisfies SvgJob);
    });
  };

  const add = (found: { name: string; source: string }[]) => {
    const fresh = found.map((f) => ({ ...f, id: nextId.current++ }));
    if (!fresh.length) return;
    setItems((all) => [...all, ...fresh]);
    setOpenId((id) => id ?? fresh[0].id);
    optimize(fresh, options);
  };

  const take = async (files: File[]) => {
    const read = await Promise.all(files.map(async (f) => ({ name: f.name, source: /\.svg$/i.test(f.name) || f.type === "image/svg+xml" ? await f.text() : "" })));
    const good = read.filter((f) => /<svg[\s>]/i.test(f.source));
    const bad = read.length - good.length;
    setNote(bad ? `${bad === 1 ? "One file was" : `${bad} files were`} left out: only SVG files work here.` : "");
    add(good);
  };

  const change = (next: Partial<SvgOptions>) => {
    const o = { ...options, ...next };
    setOptions(o);
    optimize(items, o);
  };

  const remove = (id: number) => {
    const left = items.filter((it) => it.id !== id);
    setItems(left);
    if (openId === id) setOpenId(left[0]?.id ?? null);
  };

  const done = items.filter((it) => it.result !== undefined);
  const before = done.reduce((n, it) => n + byteLength(it.source), 0);
  const after = done.reduce((n, it) => n + byteLength(it.result!), 0);
  const open = items.find((it) => it.id === openId);
  const total = sizeChange(before, after);
  const outName = (name: string) => name.replace(/\.svg$/i, "") + ".min.svg";

  return (
    <div className="tw">
      <DropZone
        title={items.length ? "Add more SVG files" : "Drop SVG files here"} hint="or click to browse from your device" button="Select SVG files"
        accept=".svg,image/svg+xml" multiple small={items.length > 0} onFiles={take} paste
      >
        <Button icon="file" aria-expanded={pasting} onClick={() => setPasting(!pasting)}>Paste code</Button>
        {items.length ? null : <Button icon="wand" onClick={() => add([{ name: "smile.svg", source: EXAMPLE_SVG }])}>Try an example</Button>}
      </DropZone>

      {pasting ? (
        <div className="tw-pane">
          <PaneHead title="SVG code" htmlFor="svg-paste">
            <Button main icon="check" disabled={!/<svg[\s>]/i.test(draft)} onClick={() => { add([{ name: `pasted-${nextId.current}.svg`, source: draft }]); setDraft(""); setPasting(false); }}>Optimize this code</Button>
          </PaneHead>
          <CodeField id="svg-paste" value={draft} onChange={setDraft} placeholder={'<svg xmlns="http://www.w3.org/2000/svg" …'} />
        </div>
      ) : null}

      {note ? <Status tone="bad">{note}</Status> : null}

      <div className="tw__bar tw__bar--line tw-svgopts">
        <Slider label="Decimals in paths" value={options.precision} min={0} max={6} onChange={(precision) => change({ precision })} />
        <Switch label="Remove title and description" checked={options.removeTitle} onChange={(removeTitle) => change({ removeTitle })} />
        <Switch label="Remove width and height" checked={options.removeSize} onChange={(removeSize) => change({ removeSize })} />
        <Switch label="Remove scripts" checked={options.removeScripts} onChange={(removeScripts) => change({ removeScripts })} />
        <Switch label="Keep IDs" checked={options.keepIds} onChange={(keepIds) => change({ keepIds })} />
        <Switch label="Readable code" checked={options.pretty} onChange={(pretty) => change({ pretty })} />
      </div>

      {items.length ? (
        <>
          <ul className="tw-files">
            {items.map((it) => {
              const size = byteLength(it.source);
              const small = it.result === undefined ? null : byteLength(it.result);
              const saved = small === null ? null : sizeChange(size, small);
              return (
                <li key={it.id} className={it.id === openId ? "is-open" : ""}>
                  <button type="button" className="tw-files__pick" aria-pressed={it.id === openId} onClick={() => setOpenId(it.id)}>
                    <Picture svg={it.result ?? it.source} alt="" />
                    <span className="tw-files__name">{it.name}</span>
                    <span className="tw-files__size">
                      {it.error ? <em>{it.error}</em> : small === null ? "Working…" : <>{formatBytes(size)} → <b>{formatBytes(small)}</b></>}
                    </span>
                    {saved ? <span className={`tw-tag${saved.better ? " is-good" : ""}`}>{saved.text}</span> : null}
                  </button>
                  <span className="tw-files__do">
                    <CopyButton text={it.result ?? ""} disabled={it.result === undefined} name={`Copy the code of ${it.name}`} />
                    <IconButton icon="download" label={`Download ${it.name}`} disabled={it.result === undefined} onClick={() => downloadText(it.result!, outName(it.name), "image/svg+xml")} />
                    <IconButton icon="close" label={`Remove ${it.name}`} onClick={() => remove(it.id)} />
                  </span>
                </li>
              );
            })}
          </ul>

          {open?.result !== undefined ? (
            <div className="tw__cols">
              <section className="tw-pane">
                <PaneHead title="Preview">
                  <Button aria-pressed={picture === "before"} onClick={() => setPicture("before")}>Before</Button>
                  <Button aria-pressed={picture === "after"} onClick={() => setPicture("after")}>After</Button>
                </PaneHead>
                <div className="tw-one tw-check"><Picture svg={picture === "after" ? open.result! : open.source} alt={`${open.name}, ${picture} optimizing`} /></div>
              </section>
              <section className="tw-pane">
                <PaneHead title="Optimized code" htmlFor="svg-out"><CopyButton main text={open.result!} name="Copy the optimized code" /></PaneHead>
                <CodeField id="svg-out" value={open.result!} readOnly />
              </section>
            </div>
          ) : null}

          <div className="tw__foot">
            <p>{done.length ? <><strong>{total.better ? `${formatBytes(before - after)} saved` : "Nothing to save here"}</strong>{` ${formatBytes(before)} before, ${formatBytes(after)} now`}</> : "Working…"}</p>
            <div>
              <Button icon="trash" onClick={() => { setItems([]); setOpenId(null); setNote(""); }}>Clear all</Button>
              <Button
                icon="download" main disabled={!done.length}
                onClick={() => (done.length === 1
                  ? downloadText(done[0].result!, outName(done[0].name), "image/svg+xml")
                  : void downloadZip(done.map((it, i) => ({ name: outName(uniqueNames(done.map((d) => d.name))[i]), data: new TextEncoder().encode(it.result!) })), "optimized-svg.zip"))}
              >{done.length > 1 ? "Download all (ZIP)" : "Download"}</Button>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}

/** The drawing as an <img>, so nothing inside the file can run on this page. */
function Picture({ svg, alt }: { svg: string; alt: string }) {
  const [url, setUrl] = useState<string>();
  useEffect(() => {
    const u = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [svg]);
  return url ? <img key={url} src={url} alt={alt} draggable={false} onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} /> : null;
}
