"use client";

/* WEBP CONVERTER · the conversion: lib/tools/image.ts */
import { useEffect, useRef, useState } from "react";
import { baseName, downloadBlob, downloadZip, formatBytes, sizeChange, uniqueNames } from "@/lib/tools/browser";
import { convertImage, EXT, type ImageJob, type OutFormat } from "@/lib/tools/image";
import { Button, ColorField, DropZone, IconButton, Segmented, Slider, Status, Switch, useObjectUrls, useSettled } from "./ui";

type Item = { id: number; file: File; thumb: string; state: "waiting" | "working" | "done" | "failed"; blob?: Blob; width?: number; height?: number; error?: string };

const IMAGE = /^image\//;
const NAMES = /\.(png|jpe?g|webp|gif|avif|bmp|svg|heic|heif|ico|tiff?)$/i;

export default function WebpConverter() {
  const [items, setItems] = useState<Item[]>([]);
  const [format, setFormat] = useState<OutFormat>("webp");
  const [quality, setQuality] = useState(80);
  const [lossless, setLossless] = useState(false);
  const [resize, setResize] = useState(false);
  const [maxWidth, setMaxWidth] = useState(1600);
  const [background, setBackground] = useState("#ffffff");
  const [note, setNote] = useState("");
  const urls = useObjectUrls();
  const nextId = useRef(1);

  const wanted = JSON.stringify({ format, quality, lossless: format === "webp" && lossless, maxWidth: resize ? maxWidth : null, background } satisfies ImageJob);
  const settled = useSettled(wanted, 300);

  /* one image after the other, so a phone does not run out of memory;
     a change of the options starts the whole list again */
  const queue = useRef<{ id: number; file: File }[]>([]);
  const round = useRef(0);
  const busy = useRef(false);
  const job = useRef(settled);

  const patch = (id: number, next: Partial<Item>) => setItems((all) => all.map((it) => (it.id === id ? { ...it, ...next } : it)));

  const work = async () => {
    if (busy.current) return;
    busy.current = true;
    while (queue.current.length) {
      const { id, file } = queue.current.shift()!;
      const mine = round.current;
      patch(id, { state: "working" });
      let next: Partial<Item>;
      try { next = { state: "done", error: undefined, ...(await convertImage(file, JSON.parse(job.current) as ImageJob)) }; }
      catch (e) { next = { state: "failed", blob: undefined, error: e instanceof Error ? e.message : "This image could not be converted" }; }
      if (mine === round.current) patch(id, next);
    }
    busy.current = false;
  };

  const list = useRef(items);
  useEffect(() => { list.current = items; }, [items]);
  useEffect(() => {
    if (job.current === settled) return;
    job.current = settled;
    round.current++;
    queue.current = list.current.map(({ id, file }) => ({ id, file }));
    setItems((all) => all.map((it) => ({ ...it, state: "waiting" })));
    void work();
  }, [settled]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => { queue.current = []; round.current++; }, []);

  const add = (files: File[]) => {
    const good = files.filter((f) => IMAGE.test(f.type) || NAMES.test(f.name));
    const bad = files.length - good.length;
    setNote(bad ? `${bad === 1 ? "One file was" : `${bad} files were`} left out: only images work here.` : "");
    const fresh = good.map((file): Item => ({ id: nextId.current++, file, thumb: urls.create(file), state: "waiting" }));
    setItems((all) => [...all, ...fresh]);
    queue.current.push(...fresh.map(({ id, file }) => ({ id, file })));
    void work();
  };
  const remove = (it: Item) => {
    queue.current = queue.current.filter((q) => q.id !== it.id);
    urls.drop(it.thumb);
    setItems((all) => all.filter((x) => x.id !== it.id));
  };
  const clear = () => { items.forEach((it) => urls.drop(it.thumb)); queue.current = []; round.current++; setItems([]); setNote(""); };

  // an item keeps its last result while it waits for the next one, but only finished ones can be saved
  const done = items.filter((it) => it.state === "done" && it.blob);
  const names = uniqueNames(items.map((it) => `${baseName(it.file.name)}.${EXT[format]}`));
  const nameOf = (it: Item) => names[items.indexOf(it)];
  const before = done.reduce((n, it) => n + it.file.size, 0);
  const after = done.reduce((n, it) => n + it.blob!.size, 0);
  const total = sizeChange(before, after);
  const saveAll = async () => {
    if (done.length === 1) { downloadBlob(done[0].blob!, nameOf(done[0])); return; }
    await downloadZip(await Promise.all(done.map(async (it) => ({ name: nameOf(it), data: new Uint8Array(await it.blob!.arrayBuffer()) }))), `${EXT[format]}-images.zip`);
  };

  return (
    <div className="tw">
      <DropZone
        title={items.length ? "Add more images" : "Drop images here"} hint={items.length ? "or paste one with Ctrl + V" : "PNG, JPG, GIF, AVIF, SVG and more, as many as you like"}
        button="Select images" accept="image/*,.heic,.heif" multiple small={items.length > 0} onFiles={add} paste
      />
      {note ? <Status tone="bad">{note}</Status> : null}

      <div className="tw__bar tw__bar--line tw-webpopts">
        <Segmented showLabel label="Convert to" value={format} onChange={setFormat} options={[{ value: "webp", label: "WebP" }, { value: "jpeg", label: "JPG" }, { value: "png", label: "PNG" }]} />
        <Slider label="Quality" value={quality} min={10} max={100} unit="%" disabled={format === "png" || (format === "webp" && lossless)} onChange={setQuality} />
        {format === "webp" ? <Switch label="Lossless" hint="best for logos and screenshots" checked={lossless} onChange={setLossless} /> : null}
        {format === "jpeg" ? <ColorField label="Fill see-through parts" value={background} onChange={setBackground} /> : null}
        <Switch label="Limit the width" checked={resize} onChange={setResize} />
        {resize ? <Slider label="Largest width" value={maxWidth} min={64} max={4096} step={16} unit="px" onChange={setMaxWidth} /> : null}
      </div>

      {items.length ? (
        <>
          <ul className="tw-files">
            {items.map((it) => {
              const saved = it.blob ? sizeChange(it.file.size, it.blob.size) : null;
              return (
                <li key={it.id} aria-busy={it.state === "working" || it.state === "waiting"}>
                  <span className="tw-files__pick">
                    <img src={it.thumb} alt="" onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} />
                    <span className="tw-files__name">{it.file.name}{it.width && it.state === "done" ? <small>{`${it.width} × ${it.height} px`}</small> : null}</span>
                    <span className="tw-files__size">
                      {it.state === "failed" ? <em>{`${it.error}.`}</em> : it.state === "done" ? <>{formatBytes(it.file.size)} → <b>{formatBytes(it.blob!.size)}</b></> : it.state === "working" ? "Converting…" : "Waiting…"}
                    </span>
                    {saved && it.state === "done" ? <span className={`tw-tag${saved.better ? " is-good" : ""}`}>{saved.text}</span> : null}
                  </span>
                  <span className="tw-files__do">
                    <Button icon="download" aria-label={`Download ${nameOf(it)}`} disabled={it.state !== "done"} onClick={() => downloadBlob(it.blob!, nameOf(it))}>Download</Button>
                    <IconButton icon="close" label={`Remove ${it.file.name}`} onClick={() => remove(it)} />
                  </span>
                </li>
              );
            })}
          </ul>
          <div className="tw__foot">
            <p>
              {done.length < items.filter((it) => it.state !== "failed").length ? `${done.length} of ${items.length} done` : done.length ? <><strong>{total.text === "same size" ? "Same size" : `${formatBytes(Math.abs(before - after))} ${total.better ? "saved" : "added"}`}</strong>{` ${formatBytes(before)} before, ${formatBytes(after)} now`}</> : null}
            </p>
            <div>
              <Button icon="trash" onClick={clear}>Clear all</Button>
              <Button icon="download" main disabled={!done.length || done.length < items.filter((it) => it.state !== "failed").length} onClick={() => void saveAll()}>{done.length > 1 ? "Download all (ZIP)" : "Download"}</Button>
            </div>
          </div>
          {done.some((it) => it.blob!.size > it.file.size) && format !== "png" ? <Status>Some images got larger. They were already well compressed: lower the quality, or keep the original.</Status> : null}
        </>
      ) : null}
    </div>
  );
}
