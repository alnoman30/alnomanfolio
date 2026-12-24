"use client";

/* COLOR CONTRAST CHECKER · maths: lib/tools/color.ts */
import { useEffect, useState } from "react";
import { closestPassing, contrast, showRatio } from "@/lib/tools/color";
import { Button, ColorField, CopyButton, PaneHead } from "./ui";
import ToolIcon from "./ToolIcon";

type EyeDropperWindow = Window & { EyeDropper?: new () => { open(): Promise<{ sRGBHex: string }> } };

const CHECKS: { what: string; hint: string; levels: [name: string, needs: number][] }[] = [
  { what: "Normal text", hint: "Body copy, labels, links", levels: [["AA", 4.5], ["AAA", 7]] },
  { what: "Large text", hint: "From 24px, or 19px in bold", levels: [["AA", 3], ["AAA", 4.5]] },
  { what: "Icons and borders", hint: "Buttons, form fields, charts", levels: [["AA", 3]] },
];

const PAIRS: [text: string, back: string][] = [["#ffffff", "#5661ff"], ["#1e1e1e", "#b9d0ff"], ["#767676", "#ffffff"], ["#ffffff", "#f59e0b"], ["#f4f5f3", "#1e1e1e"]];

export default function ContrastChecker() {
  const [text, setText] = useState("#ffffff");
  const [back, setBack] = useState("#5661ff");
  const [canPick, setCanPick] = useState(false);
  useEffect(() => setCanPick("EyeDropper" in window), []);

  const ratio = contrast(text, back);
  const verdict = ratio >= 7 ? "Excellent" : ratio >= 4.5 ? "Good for all text" : ratio >= 3 ? "Large text only" : "Too weak for text";

  const pick = async (set: (hex: string) => void) => {
    try { set((await new (window as EyeDropperWindow).EyeDropper!().open()).sRGBHex.toLowerCase()); } catch { /* closed without a colour */ }
  };

  const fixes = [
    { need: 4.5, name: "AA" },
    { need: 7, name: "AAA" },
  ].filter((f) => ratio < f.need).map((f) => ({ ...f, text: closestPassing(text, back, f.need), back: closestPassing(back, text, f.need) }));

  return (
    <div className="tw">
      <div className="tw__cols tw__cols--even">
        <div className="tw-side">
          <div className="tw-pair">
            <div>
              <ColorField label="Text color" value={text} onChange={setText} />
              {canPick ? <Button icon="pipette" onClick={() => void pick(setText)}>Pick from screen</Button> : null}
            </div>
            <div>
              <ColorField label="Background color" value={back} onChange={setBack} />
              {canPick ? <Button icon="pipette" onClick={() => void pick(setBack)}>Pick from screen</Button> : null}
            </div>
          </div>
          <div className="tw__chips">
            <Button icon="swap" onClick={() => { setText(back); setBack(text); }}>Swap colors</Button>
            <CopyButton label="Copy as CSS" text={`color: ${text};\nbackground-color: ${back};`} />
          </div>

          <div className="tw-ratio" role="status">
            <p><b>{showRatio(ratio)}</b><span> : 1</span></p>
            <p>{verdict}</p>
          </div>

          <ul className="tw-checks">
            {CHECKS.map((c) => (
              <li key={c.what}>
                <p>{c.what}<small>{c.hint}</small></p>
                <div>
                  {c.levels.map(([name, needs]) => {
                    const pass = ratio >= needs;
                    return (
                      <span key={name} className={`tw-check1 ${pass ? "is-pass" : "is-fail"}`} title={`${name} needs ${needs} : 1`}>
                        <ToolIcon name={pass ? "check" : "close"} />{name}<span className="visually-hidden">{pass ? " passes" : " fails"}</span><small>{needs}</small>
                      </span>
                    );
                  })}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="tw-stage">
          <div className="tw-sample" style={{ background: back, color: text }}>
            <p className="tw-sample__big">Can you read this?</p>
            <p>This is normal text at 16 pixels, the size most articles use. If you have to lean in to read it, your visitors do too.</p>
            <p className="tw-sample__small">And this is small print at 13 pixels.</p>
            <div>
              <span style={{ background: text, color: back }}>Button</span>
              <span style={{ boxShadow: `inset 0 0 0 1.5px ${text}` }}>Outline</span>
              <ToolIcon name="check" /><ToolIcon name="lock" /><ToolIcon name="image" />
            </div>
          </div>

          <div className="tw-fixes">
            <PaneHead title={fixes.length ? "Closest colors that pass" : "Both colors pass every level"} />
            {fixes.length ? fixes.map((f) => (
              <div key={f.name} className="tw-fixes__row">
                <span className="tw-label">{f.name}</span>
                {f.text ? <Fix label="New text color" color={f.text} text={f.text} back={back} onUse={() => setText(f.text!)} /> : null}
                {f.back ? <Fix label="New background" color={f.back} text={text} back={f.back} onUse={() => setBack(f.back!)} /> : null}
                {!f.text && !f.back ? <p className="tw__note">Neither color reaches this level by getting lighter or darker alone. Change both.</p> : null}
              </div>
            )) : <p className="tw__note">Nothing to fix: this pair is easy to read at any size.</p>}
          </div>
        </div>
      </div>

      <div className="tw__bar tw__bar--line">
        <span className="tw-label">Try a pair</span>
        <div className="tw-swatches tw-swatches--pairs">
          {PAIRS.map(([t, b]) => (
            <button key={t + b} type="button" aria-label={`${t} on ${b}`} onClick={() => { setText(t); setBack(b); }}><i style={{ background: b, color: t }}>Aa</i>{`${showRatio(contrast(t, b))} : 1`}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Fix({ label, color, text, back, onUse }: { label: string; color: string; text: string; back: string; onUse: () => void }) {
  return (
    <button type="button" className="tw-fix" onClick={onUse}>
      <i style={{ background: back, color: text }}>Aa</i>
      <span>{label}<small>{`${color}, ${showRatio(contrast(text, back))} : 1`}</small></span>
    </button>
  );
}
