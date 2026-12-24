"use client";

/* PDF PAGE REORDER · opening, drawing and writing PDFs: lib/tools/pdf.ts
   Pages are dragged with the mouse, or with a finger after a short press; the arrows on every
   page do the same from the keyboard. */
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { baseName, downloadBlob, formatBytes } from "@/lib/tools/browser";
import { buildPdf, drawPage, openPdf, readRanges, type SourcePdf } from "@/lib/tools/pdf";
import { Button, DropZone, IconButton, Status, useObjectUrls } from "./ui";

/** nr: the page's number when it was added; it keeps it wherever it goes */
type Page = { key: string; nr: number; source: number; index: number; turn: number };
type Message = { tone: "good" | "bad" | "info"; text: string };

const THUMB = 360; // px, longest side of a drawn page
const PRESS = 260; // ms a finger rests on a page before it can be dragged

export default function PdfReorder() {
  const [pages, setPages] = useState<Page[]>([]);
  const [all, setAll] = useState<Page[]>([]); // as they were added, for "Undo all"
  const [sources, setSources] = useState<SourcePdf[]>([]);
  const [thumbs, setThumbs] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState("");
  const [message, setMessage] = useState<Message | null>(null);
  const [order, setOrder] = useState("");
  const [dragKey, setDragKey] = useState<string | null>(null);
  const urls = useObjectUrls();
  const grid = useRef<HTMLUListElement>(null);
  const open = useRef<SourcePdf[]>([]);

  useEffect(() => () => { open.current.forEach((s) => void s.view.loadingTask.destroy()); open.current = []; }, []);

  /* ---------- open ---------- */
  const add = async (files: File[]) => {
    setMessage(null);
    const found = [...open.current];
    const problems: string[] = [];
    const fresh: Page[] = [];
    let nr = all.length;
    for (const file of files) {
      setBusy(`Opening ${file.name}…`);
      try {
        const pdf = await openPdf(file);
        const source = found.push(pdf) - 1;
        for (let index = 0; index < pdf.view.numPages; index++) fresh.push({ key: `${source}-${index}`, nr: ++nr, source, index, turn: 0 });
      } catch (e) { problems.push(`${file.name} ${(e as Error).message}.`); }
    }
    open.current = found;
    setSources(found);
    setAll((a) => [...a, ...fresh]);
    setPages((p) => [...p, ...fresh]);
    setBusy("");
    if (problems.length) setMessage({ tone: "bad", text: problems.join(" ") });
  };

  /* ---------- pictures of the pages: only the ones near the screen, one at a time ---------- */
  const queue = useRef<Page[]>([]);
  const drawing = useRef(false);
  const asked = useRef(new Set<string>());
  const draw = useCallback(async () => {
    if (drawing.current) return;
    drawing.current = true;
    while (queue.current.length) {
      const p = queue.current.shift()!;
      const source = open.current[p.source];
      if (!source) continue;
      try {
        const blob = await drawPage(source, p.index, THUMB);
        if (blob && asked.current.has(p.key)) { const url = urls.create(blob); setThumbs((t) => ({ ...t, [p.key]: url })); }
      } catch { /* the page keeps its number and can still be moved */ }
    }
    drawing.current = false;
  }, [urls]);

  useEffect(() => {
    const list = grid.current;
    if (!list) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const key = (e.target as HTMLElement).dataset.key!;
        const page = pages.find((p) => p.key === key);
        if (!e.isIntersecting || !page || asked.current.has(key)) return;
        asked.current.add(key);
        queue.current.push(page);
      });
      void draw();
    }, { rootMargin: "300px 0px" });
    Array.from(list.children).forEach((li) => { if (!asked.current.has((li as HTMLElement).dataset.key!)) io.observe(li); });
    return () => io.disconnect();
  }, [pages, draw]);

  /* ---------- pages glide to their new place ---------- */
  const places = useRef(new Map<string, { x: number; y: number }>());
  useLayoutEffect(() => {
    const list = grid.current;
    const next = new Map<string, { x: number; y: number }>();
    if (list) {
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      Array.from(list.children).forEach((el) => {
        const li = el as HTMLElement;
        const key = li.dataset.key!;
        const now = { x: li.offsetLeft, y: li.offsetTop };
        const was = places.current.get(key);
        next.set(key, now);
        if (was && !still && (was.x !== now.x || was.y !== now.y)) {
          li.animate([{ translate: `${was.x - now.x}px ${was.y - now.y}px` }, { translate: "0 0" }], { duration: 320, easing: "cubic-bezier(.22, 1, .36, 1)" });
        }
      });
    }
    places.current = next;
  }, [pages]);

  const move = (from: number, to: number) => setPages((p) => {
    if (to < 0 || to >= p.length || from === to) return p;
    const next = [...p];
    next.splice(to, 0, ...next.splice(from, 1));
    return next;
  });

  /* ---------- drag ---------- */
  const latest = useRef(pages);
  useLayoutEffect(() => { latest.current = pages; }, [pages]);
  const endDrag = useRef<(() => void) | null>(null);
  useEffect(() => () => endDrag.current?.(), []);

  const press = (e: ReactPointerEvent<HTMLElement>, key: string) => {
    if (e.button || (e.target as Element).closest("button")) return;
    endDrag.current?.();
    const li = (e.currentTarget as HTMLElement).closest("li")!;
    const touch = e.pointerType !== "mouse";
    const id = e.pointerId;
    const start = { x: e.clientX, y: e.clientY };
    const at = { ...start };
    let ghost: HTMLElement | null = null;
    let offset = { x: 0, y: 0 };
    let frame = 0;
    let timer = 0;

    const lift = () => {
      const r = li.getBoundingClientRect();
      offset = { x: start.x - r.left, y: start.y - r.top };
      ghost = li.cloneNode(true) as HTMLElement;
      ghost.classList.add("tw-pages__ghost");
      ghost.setAttribute("aria-hidden", "true");
      ghost.style.width = `${r.width}px`;
      ghost.style.height = `${r.height}px`;
      const box = document.createElement("ul");
      box.className = "tw tw-pages tw-pages__float";
      box.appendChild(ghost);
      document.body.appendChild(box);
      setDragKey(key);
      navigator.vibrate?.(12);
      frame = requestAnimationFrame(follow);
    };

    const follow = () => {
      if (!ghost) return;
      ghost.style.transform = `translate(${at.x - offset.x}px, ${at.y - offset.y}px) rotate(2deg)`;
      // near the top or the bottom of the screen the page scrolls along
      const edge = 90;
      const pull = at.y < edge ? at.y - edge : at.y > innerHeight - edge ? at.y - innerHeight + edge : 0;
      if (pull) window.scrollBy({ top: pull * 0.2, behavior: "instant" });
      // the place under the pointer; offsets, not rects, so gliding pages do not confuse it
      const list = grid.current;
      if (list) {
        const r = list.getBoundingClientRect();
        const x = at.x - r.left;
        const y = at.y - r.top;
        const cells = Array.from(list.children) as HTMLElement[];
        const to = cells.findIndex((c) => x >= c.offsetLeft && x <= c.offsetLeft + c.offsetWidth && y >= c.offsetTop && y <= c.offsetTop + c.offsetHeight);
        const from = latest.current.findIndex((p) => p.key === key);
        if (to >= 0 && from >= 0 && to !== from) move(from, to);
      }
      frame = requestAnimationFrame(follow);
    };

    const onMove = (ev: PointerEvent) => {
      if (ev.pointerId !== id) return;
      at.x = ev.clientX; at.y = ev.clientY;
      const far = Math.hypot(at.x - start.x, at.y - start.y);
      if (!ghost && !touch && far > 5) lift();
      if (!ghost && touch && far > 10) end(); // the finger scrolls the page
    };
    const hold = (ev: TouchEvent) => { if (ghost) ev.preventDefault(); };
    const noMenu = (ev: Event) => { if (touch) ev.preventDefault(); };
    const onKey = (ev: KeyboardEvent) => { if (ev.key === "Escape") end(); };
    const end = () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      ghost?.parentElement?.remove();
      ghost = null;
      setDragKey(null);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
      window.removeEventListener("keydown", onKey);
      li.removeEventListener("touchmove", hold);
      li.removeEventListener("contextmenu", noMenu);
      endDrag.current = null;
    };
    endDrag.current = end;
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
    window.addEventListener("keydown", onKey);
    li.addEventListener("touchmove", hold, { passive: false });
    li.addEventListener("contextmenu", noMenu);
    if (touch) timer = window.setTimeout(lift, PRESS);
  };

  /* ---------- the order as text ---------- */
  const applyOrder = () => {
    try {
      const wanted = readRanges(order, all.length);
      if (!wanted.length) return;
      const turns = new Map(pages.map((p) => [p.key, p.turn]));
      setPages(wanted.map((nr) => ({ ...all[nr - 1], turn: turns.get(all[nr - 1].key) ?? 0 })));
      const left = all.length - wanted.length;
      setMessage(left ? { tone: "info", text: `${left} ${left === 1 ? "page is" : "pages are"} not in your list, so ${left === 1 ? "it is" : "they are"} left out.` } : null);
    } catch (e) { setMessage({ tone: "bad", text: `${(e as Error).message}.` }); }
  };

  const save = async () => {
    setBusy("Writing your PDF…");
    setMessage(null);
    await new Promise((ok) => setTimeout(ok, 30)); // lets the button show it first
    try {
      const data = await buildPdf(sources, pages);
      downloadBlob(new Blob([data as Uint8Array<ArrayBuffer>], { type: "application/pdf" }), `${baseName(sources[pages[0].source].name)}-reordered.pdf`);
      setMessage({ tone: "good", text: `Your new PDF has ${pages.length} ${pages.length === 1 ? "page" : "pages"} (${formatBytes(data.length)}).` });
    } catch { setMessage({ tone: "bad", text: "This PDF could not be written. It may be damaged or protected." }); }
    setBusy("");
  };

  const clear = () => {
    open.current.forEach((s) => void s.view.loadingTask.destroy());
    open.current = [];
    queue.current = [];
    asked.current.clear();
    Object.values(thumbs).forEach((u) => urls.drop(u));
    setThumbs({}); setSources([]); setAll([]); setPages([]); setMessage(null); setOrder("");
  };

  const changed = pages.length !== all.length || pages.some((p, i) => p.key !== all[i].key || p.turn % 360);
  const loaded = all.length > 0;

  return (
    <div className="tw" aria-busy={!!busy}>
      <DropZone
        title={loaded ? "Add another PDF" : "Drop a PDF here"} hint={loaded ? "Its pages are added at the end" : "or click to browse from your device"}
        button={loaded ? "Select a PDF" : "Select PDF file"} accept="application/pdf,.pdf" multiple small={loaded} onFiles={(f) => void add(f)}
      />

      {busy && !loaded ? <Status>{busy}</Status> : null}
      {message && !loaded ? <Status tone={message.tone}>{message.text}</Status> : null}

      {loaded ? (
        <>
          <div className="tw__bar tw__bar--line">
            <Button icon="swap" onClick={() => setPages((p) => [...p].reverse())}>Reverse order</Button>
            <Button icon="rotate" onClick={() => setPages((p) => p.map((x) => ({ ...x, turn: x.turn + 90 })))}>Rotate all</Button>
            <Button icon="reset" disabled={!changed} onClick={() => { setPages(all); setMessage(null); }}>Undo all</Button>
            <form className="tw-order" onSubmit={(e) => { e.preventDefault(); applyOrder(); }}>
              <label className="tw-label" htmlFor="pdf-order">Type the order</label>
              <input id="pdf-order" className="tw-input tw-mono" type="text" inputMode="text" autoComplete="off" value={order} placeholder="3, 1, 5-9" onChange={(e) => setOrder(e.target.value)} />
              <button type="submit" className="tw-btn" disabled={!order.trim()}><span>Apply</span></button>
            </form>
          </div>

          <ul className={`tw-pages${dragKey ? " is-dragging" : ""}`} ref={grid} aria-label="Pages in their new order">
            {pages.map((p, i) => (
              <li key={p.key} data-key={p.key} className={p.key === dragKey ? "is-lifted" : ""}>
                <div className="tw-pages__sheet" onPointerDown={(e) => press(e, p.key)}>
                  {thumbs[p.key] ? <img src={thumbs[p.key]} alt={`Page ${p.nr}`} draggable={false} style={{ rotate: `${p.turn}deg` }} /> : <span className="tw-pages__wait">{p.nr}</span>}
                  <b className="tw-pages__nr">{i + 1}</b>
                </div>
                <p>{`Page ${p.nr}`}</p>
                <div className="tw-pages__do">
                  <IconButton icon="left" label={`Move page ${p.nr} one place back`} disabled={i === 0} onClick={() => move(i, i - 1)} />
                  <IconButton icon="right" label={`Move page ${p.nr} one place forward`} disabled={i === pages.length - 1} onClick={() => move(i, i + 1)} />
                  <IconButton icon="rotate" label={`Rotate page ${p.nr}`} onClick={() => setPages((all_) => all_.map((x) => (x.key === p.key ? { ...x, turn: x.turn + 90 } : x)))} />
                  <IconButton icon="trash" label={`Remove page ${p.nr}`} disabled={pages.length < 2} onClick={() => setPages((all_) => all_.filter((x) => x.key !== p.key))} />
                </div>
              </li>
            ))}
          </ul>

          {message ? <Status tone={message.tone}>{message.text}</Status> : null}
          <div className="tw__foot">
            <p>{busy || <><strong>{`${pages.length} ${pages.length === 1 ? "page" : "pages"}`}</strong>{all.length > pages.length ? ` ${all.length - pages.length} removed` : sources.length > 1 ? ` from ${sources.length} files` : ""}</>}</p>
            <div>
              <Button icon="trash" onClick={clear}>Start over</Button>
              <Button icon="download" main disabled={!!busy || !pages.length} onClick={() => void save()}>Save new PDF</Button>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
