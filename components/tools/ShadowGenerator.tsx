"use client";

/* BOX SHADOW GENERATOR */
import { useState } from "react";
import { withAlpha } from "@/lib/tools/color";
import { Button, ColorField, IconButton, Output, Slider, Switch } from "./ui";

type Layer = { id: number; x: number; y: number; blur: number; spread: number; color: string; alpha: number; inset: boolean };
type Look = Omit<Layer, "id">;

const layer = (x: number, y: number, blur: number, spread: number, color: string, alpha: number, inset = false): Look => ({ x, y, blur, spread, color, alpha, inset });

const PRESETS: { name: string; layers: Look[]; box?: string; page?: string }[] = [
  { name: "Soft lift", layers: [layer(0, 1, 2, 0, "#121428", 8), layer(0, 8, 16, -4, "#121428", 12), layer(0, 24, 48, -12, "#121428", 22)] },
  { name: "Card", layers: [layer(0, 2, 6, 0, "#121428", 12), layer(0, 0, 0, 1, "#121428", 6)] },
  { name: "Floating", layers: [layer(0, 40, 60, -24, "#121428", 40)] },
  { name: "Violet glow", layers: [layer(0, 14, 40, -6, "#bdb2ff", 60)], box: "#bdb2ff" },
  { name: "Pressed in", layers: [layer(0, 3, 8, 0, "#121428", 22, true), layer(0, -1, 0, 0, "#ffffff", 80, true)], box: "#eef0f6" },
  { name: "Hard edge", layers: [layer(8, 8, 0, 0, "#171717", 100)], box: "#ffd6a5" },
  { name: "Two lights", layers: [layer(-10, -10, 24, 0, "#ffffff", 90), layer(10, 10, 24, 0, "#8d9ac0", 55)], box: "#e6eaf5", page: "#e6eaf5" },
];

const withIds = (looks: Look[], from: number): Layer[] => looks.map((l, i) => ({ ...l, id: from + i }));
let lastId = 10;

const write = (l: Look) => `${l.inset ? "inset " : ""}${px(l.x)} ${px(l.y)} ${px(l.blur)} ${px(l.spread)} ${withAlpha(l.color, l.alpha)}`;
const px = (n: number) => (n === 0 ? "0" : `${n}px`);

export default function ShadowGenerator() {
  const [layers, setLayers] = useState<Layer[]>(withIds(PRESETS[0].layers, 1));
  const [activeId, setActiveId] = useState(3);
  const [box, setBox] = useState("#ffffff");
  const [page, setPage] = useState("#eef0f6");
  const [radius, setRadius] = useState(24);

  const active = layers.find((l) => l.id === activeId) ?? layers[0];
  const set = (next: Partial<Look>) => setLayers((all) => all.map((l) => (l.id === active.id ? { ...l, ...next } : l)));
  const shadow = layers.map(write);
  const css = `box-shadow: ${shadow.length > 1 ? `\n  ${shadow.join(",\n  ")}` : shadow[0]};`;
  const tailwind = `shadow-[${shadow.map((s) => s.replace(/ /g, "_")).join(",")}]`;

  const use = (p: (typeof PRESETS)[number]) => {
    const next = withIds(p.layers, lastId + 1);
    lastId += next.length;
    setLayers(next); setActiveId(next[next.length - 1].id);
    setBox(p.box ?? "#ffffff"); setPage(p.page ?? "#eef0f6");
  };
  const add = (look: Look) => { const l = { ...look, id: ++lastId }; setLayers((all) => [...all, l]); setActiveId(l.id); };
  const remove = (id: number) => {
    if (layers.length < 2) return;
    const left = layers.filter((l) => l.id !== id);
    setLayers(left);
    if (id === active.id) setActiveId(left[left.length - 1].id);
  };

  return (
    <div className="tw">
      <div className="tw__bar">
        <span className="tw-label">Start from</span>
        <div className="tw__chips">{PRESETS.map((p) => <Button key={p.name} onClick={() => use(p)}>{p.name}</Button>)}</div>
      </div>

      <div className="tw__cols tw__cols--view">
        <div className="tw-stage">
          <div className="tw-shadow" style={{ background: page }}>
            <div style={{ background: box, borderRadius: radius, boxShadow: shadow.join(", ") }} role="img" aria-label="Preview of the shadow" />
          </div>
          <div className="tw-row">
            <ColorField label="Box" value={box} onChange={setBox} />
            <ColorField label="Page" value={page} onChange={setPage} />
            <Slider label="Rounded corners" value={radius} min={0} max={110} unit="px" onChange={setRadius} />
          </div>
        </div>

        <div className="tw-side">
          <div className="tw-field">
            <span className="tw-label">Layers</span>
            <ul className="tw-layers">
              {layers.map((l, i) => (
                <li key={l.id} className={l.id === active.id ? "is-on" : ""}>
                  <button type="button" aria-pressed={l.id === active.id} onClick={() => setActiveId(l.id)}>
                    <i style={{ background: withAlpha(l.color, Math.max(l.alpha, 30)) }} />
                    {`Shadow ${i + 1}`}<small>{`${l.inset ? "inside, " : ""}${l.x} ${l.y} ${l.blur} ${l.spread}`}</small>
                  </button>
                  <IconButton icon="copy" label={`Duplicate shadow ${i + 1}`} onClick={() => add(l)} />
                  <IconButton icon="close" label={`Remove shadow ${i + 1}`} disabled={layers.length < 2} onClick={() => remove(l.id)} />
                </li>
              ))}
            </ul>
            <Button icon="plus" onClick={() => add(layer(0, 12, 24, 0, "#121428", 20))}>Add a shadow</Button>
          </div>
          <Slider label="Left / right" value={active.x} min={-100} max={100} unit="px" onChange={(x) => set({ x })} />
          <Slider label="Up / down" value={active.y} min={-100} max={100} unit="px" onChange={(y) => set({ y })} />
          <Slider label="Blur" value={active.blur} min={0} max={200} unit="px" onChange={(blur) => set({ blur })} />
          <Slider label="Spread" value={active.spread} min={-60} max={60} unit="px" onChange={(spread) => set({ spread })} />
          <Slider label="Opacity" value={active.alpha} min={0} max={100} unit="%" onChange={(alpha) => set({ alpha })} />
          <ColorField label="Shadow color" value={active.color} onChange={(color) => set({ color })} />
          <Switch label="Inside the box (inset)" checked={active.inset} onChange={(inset) => set({ inset })} />
        </div>
      </div>

      <div className="tw__cols">
        <Output title="CSS" code={css} />
        <Output title="Tailwind CSS" code={tailwind} />
      </div>
    </div>
  );
}
