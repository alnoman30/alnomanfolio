"use client";

/* CSS GRADIENT GENERATOR */
import { useMemo, useRef, useState } from "react";
import { hexToRgb, randomHex, rgbToHex, withAlpha } from "@/lib/tools/color";
import { Button, ColorField, IconButton, Output, Segmented, Select, Slider } from "./ui";

type Kind = "linear" | "radial" | "conic";
type Mix = "srgb" | "oklab" | "oklch";
type Stop = { id: number; color: string; alpha: number; at: number };

const PRESETS: { name: string; kind: Kind; angle: number; stops: [string, number][] }[] = [
  { name: "Blue hour", kind: "linear", angle: 135, stops: [["#b9d0ff", 0], ["#6f86ff", 45], ["#2f2ba8", 100]] },
  { name: "Mango", kind: "linear", angle: 120, stops: [["#ffe29a", 0], ["#ff9a3d", 55], ["#f0523a", 100]] },
  { name: "Tea garden", kind: "linear", angle: 160, stops: [["#e9f7c8", 0], ["#7fc97a", 50], ["#136f5b", 100]] },
  { name: "Lotus", kind: "radial", angle: 0, stops: [["#fff1f5", 0], ["#f7a8c4", 55], ["#a3437f", 100]] },
  { name: "Monsoon", kind: "linear", angle: 180, stops: [["#d7e3ea", 0], ["#7f9bb0", 50], ["#2b3f55", 100]] },
  { name: "Night ride", kind: "conic", angle: 210, stops: [["#121428", 0], ["#5661ff", 35], ["#ff7ab8", 65], ["#121428", 100]] },
];

const SPOTS = [["left", "top"], ["center", "top"], ["right", "top"], ["left", "center"], ["center", "center"], ["right", "center"], ["left", "bottom"], ["center", "bottom"], ["right", "bottom"]] as const;
const spotName = (i: number) => (i === 4 ? "center" : SPOTS[i][0] === "center" ? SPOTS[i][1] : SPOTS[i][1] === "center" ? SPOTS[i][0] : SPOTS[i].join(" "));

let lastId = 100;
const make = (color: string, at: number, alpha = 100): Stop => ({ id: ++lastId, color, at, alpha });
const FIRST: Stop[] = PRESETS[0].stops.map(([color, at], i) => ({ id: i + 1, color, at, alpha: 100 }));

export default function GradientGenerator() {
  const [kind, setKind] = useState<Kind>("linear");
  const [angle, setAngle] = useState(135);
  const [spot, setSpot] = useState(4);
  const [shape, setShape] = useState<"circle" | "ellipse">("circle");
  const [mix, setMix] = useState<Mix>("srgb");
  const [stops, setStops] = useState<Stop[]>(FIRST);
  const [activeId, setActiveId] = useState(1);
  const track = useRef<HTMLDivElement>(null);

  const ordered = useMemo(() => [...stops].sort((a, b) => a.at - b.at), [stops]);
  const active = stops.find((s) => s.id === activeId) ?? ordered[0];
  const list = ordered.map((s) => `${withAlpha(s.color, s.alpha)} ${s.at}%`).join(", ");
  const how = mix === "srgb" ? "" : `in ${mix}`;
  const place = `at ${spotName(spot)}`;
  const head = {
    linear: [`${angle}deg`, how],
    radial: [`${shape} ${place}`, how],
    conic: [`from ${angle}deg ${place}`, how],
  }[kind].filter(Boolean).join(" ");
  const css = `${kind}-gradient(${head}, ${list})`;
  const code = `background: ${ordered[0].alpha === 100 ? ordered[0].color : withAlpha(ordered[0].color, ordered[0].alpha)};\nbackground: ${css};`;
  const tailwind = `bg-[${css.replace(/, /g, ",").replace(/ /g, "_")}]`;

  const update = (id: number, next: Partial<Stop>) => setStops((all) => all.map((s) => (s.id === id ? { ...s, ...next } : s)));

  const add = (at?: number) => {
    // without a place: into the widest gap
    let where = at;
    if (where === undefined) {
      let gap = -1;
      const edges = [0, ...ordered.map((s) => s.at), 100];
      edges.slice(1).forEach((e, i) => { if (e - edges[i] > gap) { gap = e - edges[i]; where = Math.round((e + edges[i]) / 2); } });
    }
    const spotAt = where ?? 50;
    const right = ordered.find((s) => s.at >= spotAt) ?? ordered[ordered.length - 1];
    const left = [...ordered].reverse().find((s) => s.at <= spotAt) ?? ordered[0];
    const t = right.at === left.at ? 0 : (spotAt - left.at) / (right.at - left.at);
    const [a, b] = [hexToRgb(left.color), hexToRgb(right.color)];
    const stop = make(rgbToHex({ r: a.r + (b.r - a.r) * t, g: a.g + (b.g - a.g) * t, b: a.b + (b.b - a.b) * t }), spotAt, Math.round(left.alpha + (right.alpha - left.alpha) * t));
    setStops((all) => [...all, stop]);
    setActiveId(stop.id);
  };

  const remove = (id: number) => {
    if (stops.length <= 2) return;
    const left = stops.filter((s) => s.id !== id);
    setStops(left);
    if (id === activeId) setActiveId(left[0].id);
  };

  const use = (p: (typeof PRESETS)[number]) => {
    const next = p.stops.map(([color, at]) => make(color, at));
    setKind(p.kind); setAngle(p.angle); setSpot(4); setStops(next); setActiveId(next[0].id);
  };

  const surprise = () => {
    const n = 2 + Math.floor(Math.random() * 2);
    const next = Array.from({ length: n }, (_, i) => make(randomHex(), Math.round((i / (n - 1)) * 100)));
    setAngle(Math.round(Math.random() * 24) * 15); setStops(next); setActiveId(next[0].id);
  };

  const percentAt = (clientX: number) => {
    const r = track.current!.getBoundingClientRect();
    return Math.round(Math.min(1, Math.max(0, (clientX - r.left) / r.width)) * 100);
  };

  return (
    <div className="tw">
      <div className="tw__bar">
        <Segmented label="Type" value={kind} onChange={setKind} options={[{ value: "linear", label: "Linear" }, { value: "radial", label: "Radial" }, { value: "conic", label: "Conic" }]} />
        <div className="tw__push">
          <Button icon="swap" onClick={() => setStops((all) => all.map((s) => ({ ...s, at: 100 - s.at })))}>Reverse</Button>
          <Button icon="shuffle" onClick={surprise}>Surprise me</Button>
        </div>
      </div>

      <div className="tw__cols tw__cols--view">
        <div className="tw-stage">
          <div className="tw-grad tw-check"><div style={{ backgroundImage: css }} role="img" aria-label="Preview of the gradient" /></div>
          {/* click the bar to add a stop, drag a handle to move it */}
          <div className="tw-stops">
            <div
              className="tw-stops__bar tw-check" ref={track}
              onClick={(e) => { if (e.target === e.currentTarget || (e.target as HTMLElement).dataset.fill) add(percentAt(e.clientX)); }}
            >
              <i data-fill="1" style={{ backgroundImage: `linear-gradient(90deg, ${list})` }} />
              {stops.map((s) => (
                <button
                  key={s.id} type="button" role="slider" className="tw-stops__pin" aria-label={`Color stop ${s.color}`}
                  aria-valuemin={0} aria-valuemax={100} aria-valuenow={s.at} aria-valuetext={`${s.at}%`}
                  aria-current={s.id === active.id || undefined} style={{ left: `${s.at}%`, "--pin": s.color }}
                  onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setActiveId(s.id); }}
                  onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) update(s.id, { at: percentAt(e.clientX) }); }}
                  onFocus={() => setActiveId(s.id)}
                  onKeyDown={(e) => {
                    const step = e.shiftKey ? 10 : 1;
                    if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); update(s.id, { at: Math.max(0, s.at - step) }); }
                    if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); update(s.id, { at: Math.min(100, s.at + step) }); }
                    if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); remove(s.id); }
                  }}
                />
              ))}
            </div>
            <p className="tw__note">Click the bar to add a color, drag a handle to move it.</p>
          </div>
        </div>

        <div className="tw-side">
          {kind !== "radial" ? <Slider label="Angle" value={angle} min={0} max={360} unit="°" onChange={setAngle} /> : (
            <Segmented showLabel label="Shape" value={shape} onChange={setShape} options={[{ value: "circle", label: "Circle" }, { value: "ellipse", label: "Ellipse" }]} />
          )}
          {kind !== "linear" ? (
            <div className="tw-field">
              <span className="tw-label">Center</span>
              <div className="tw-spots" role="group" aria-label="Center">
                {SPOTS.map((_, i) => <button key={i} type="button" aria-label={spotName(i)} aria-pressed={i === spot} onClick={() => setSpot(i)} />)}
              </div>
            </div>
          ) : null}

          <div className="tw-field">
            <span className="tw-label">Colors</span>
            <ul className="tw-stoplist">
              {ordered.map((s, i) => (
                <li key={s.id} className={s.id === active.id ? "is-on" : ""} onFocus={() => setActiveId(s.id)}>
                  <ColorField hideLabel label={`Color ${i + 1}`} value={s.color} onChange={(color) => update(s.id, { color })} />
                  <span className="tw-num"><input type="number" min={0} max={100} value={s.at} aria-label={`Position of color ${i + 1}`} onChange={(e) => update(s.id, { at: Math.min(100, Math.max(0, Math.round(Number(e.target.value)))) })} /><span aria-hidden="true">%</span></span>
                  <IconButton icon="close" label={`Remove color ${i + 1}`} disabled={stops.length <= 2} onClick={() => remove(s.id)} />
                </li>
              ))}
            </ul>
            <Button icon="plus" onClick={() => add()}>Add a color</Button>
          </div>

          <Slider label="Opacity of the selected color" value={active.alpha} min={0} max={100} unit="%" onChange={(alpha) => update(active.id, { alpha })} />
          <Select
            label="How the colors mix" value={mix} onChange={setMix}
            options={[{ value: "srgb", label: "sRGB (works everywhere)" }, { value: "oklab", label: "OKLab (smoother)" }, { value: "oklch", label: "OKLCH (more vivid)" }]}
          />
        </div>
      </div>

      <div className="tw__bar tw__bar--line">
        <span className="tw-label">Start from</span>
        <div className="tw-swatches">
          {PRESETS.map((p) => (
            <button key={p.name} type="button" onClick={() => use(p)}>
              <i style={{ backgroundImage: `${p.kind}-gradient(${p.kind === "linear" ? `${p.angle}deg` : p.kind === "conic" ? `from ${p.angle}deg` : "circle"}, ${p.stops.map(([c, at]) => `${c} ${at}%`).join(", ")})` }} />
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <div className="tw__cols">
        <Output title="CSS" code={code} />
        <Output title="Tailwind CSS" code={tailwind} />
      </div>
    </div>
  );
}
