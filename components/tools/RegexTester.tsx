"use client";

/* REGEX TESTER · the pattern runs in lib/tools/regex.worker.ts, with a time limit */
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { formatNumber } from "@/lib/tools/browser";
import { CHEATS, EXAMPLES, FLAGS, groupNames, type RegexAnswer, type RegexJob, type RegexMatch } from "@/lib/tools/regex";
import { Button, CodeField, CopyButton, PaneHead, Status, Switch, useSettled } from "./ui";

const LIMIT = 1500; // ms a pattern may take
const LISTED = 200; // matches in the list
type Result = { job: RegexJob; answer: RegexAnswer } | { job: RegexJob; slow: true };

export default function RegexTester() {
  const [source, setSource] = useState(EXAMPLES[0].source);
  const [flags, setFlags] = useState(EXAMPLES[0].flags);
  const [text, setText] = useState(EXAMPLES[0].text);
  const [replacing, setReplacing] = useState(false);
  const [replacement, setReplacement] = useState(EXAMPLES[0].replacement);
  const [result, setResult] = useState<Result | null>(null);
  const pattern = useRef<HTMLInputElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);

  const worker = useRef<{ w: Worker; ready: boolean } | null>(null);
  const lastJob = useRef(0);
  const stopWorker = () => { worker.current?.w.terminate(); worker.current = null; };
  useEffect(() => stopWorker, []);

  const wanted = useMemo(
    () => ({ source, flags, text, replacement: replacing ? replacement.replace(/\\n/g, "\n").replace(/\\t/g, "\t") : null }),
    [source, flags, text, replacing, replacement],
  );
  const job = useSettled(wanted, 120);

  useEffect(() => {
    if (!job.source) { setResult(null); return; }
    const run: RegexJob = { ...job, id: ++lastJob.current };
    const me = worker.current ??= { w: new Worker(new URL("../../lib/tools/regex.worker.ts", import.meta.url), { type: "module" }), ready: false };
    let timer = 0;
    let done = false;
    // the clock starts when the worker is there, not while it is still loading
    const start = () => { timer = window.setTimeout(() => { done = true; stopWorker(); setResult({ job: run, slow: true }); }, LIMIT); };
    me.w.onmessage = (e: MessageEvent<RegexAnswer | "ready">) => {
      if (e.data === "ready") { me.ready = true; start(); return; }
      if (e.data.id !== run.id) return;
      done = true;
      window.clearTimeout(timer);
      setResult({ job: run, answer: e.data });
    };
    if (me.ready) start();
    me.w.postMessage(run);
    return () => {
      window.clearTimeout(timer);
      if (!done && me.ready) stopWorker(); // still busy with the old pattern: the next one gets a fresh worker
    };
  }, [job]);

  const answer = result && "answer" in result ? result.answer : null;
  const matches = answer && !answer.error ? answer.matches : [];
  // the marks belong to the text they were found in; while you type, they wait for the next answer
  const current = !!result && result.job.text === text && result.job.source === source && result.job.flags === flags;
  const names = useMemo(() => groupNames(source), [source]);
  const slow = !!result && "slow" in result && current;

  const insert = (token: string) => {
    const el = pattern.current;
    const clean = token.replace("…", "");
    const at = el?.selectionStart ?? source.length;
    const end = el?.selectionEnd ?? at;
    const hole = token.indexOf("…");
    setSource(source.slice(0, at) + clean + source.slice(end));
    requestAnimationFrame(() => { el?.focus(); const p = at + (hole < 0 ? clean.length : hole); el?.setSelectionRange(p, p); });
  };
  const load = (name: string) => {
    const e = EXAMPLES.find((x) => x.name === name);
    if (!e) return;
    setSource(e.source); setFlags(e.flags); setText(e.text); setReplacement(e.replacement);
  };

  return (
    <div className="tw">
      <div className="tw-rx">
        <label className="tw-pane__title" htmlFor="rx-pattern">Pattern</label>
        <div className={`tw-rx__line${answer?.error && current ? " is-bad" : ""}`}>
          <span aria-hidden="true">/</span>
          <input
            id="rx-pattern" ref={pattern} type="text" value={source} spellCheck={false} autoCapitalize="off" autoComplete="off" autoCorrect="off"
            placeholder="Type a regular expression" aria-invalid={!!(answer?.error && current) || undefined}
            onChange={(e) => setSource(e.target.value)}
          />
          <span aria-hidden="true">/{flags}</span>
          <CopyButton text={`/${source || "(?:)"}/${flags}`} disabled={!source} name="Copy the pattern with its flags" />
        </div>
        <div className="tw-rx__flags" role="group" aria-label="Flags">
          {FLAGS.map((f) => (
            <button
              key={f.flag} type="button" className="tw-flag" aria-pressed={flags.includes(f.flag)} title={f.hint}
              onClick={() => setFlags(FLAGS.map((x) => x.flag).filter((x) => (x === f.flag ? !flags.includes(x) : flags.includes(x))).join(""))}
            >
              <b>{f.flag}</b>{f.name}
            </button>
          ))}
        </div>
      </div>

      <div className="tw__bar tw__bar--line">
        <span className="tw-label">Try an example</span>
        <div className="tw__chips">
          {EXAMPLES.map((e) => <Button key={e.name} onClick={() => load(e.name)}>{e.name}</Button>)}
        </div>
      </div>

      <div className="tw__cols">
        <section className="tw-pane">
          <PaneHead title="Test text" htmlFor="rx-text"><Button icon="trash" disabled={!text} onClick={() => setText("")}>Clear</Button></PaneHead>
          {/* the marks are drawn on a copy of the text that lies behind the field */}
          <div className="tw-marks">
            <div className="tw-marks__back" ref={backdrop} aria-hidden="true">{current ? paint(text, matches) : text}{"\n"}</div>
            <textarea
              id="rx-text" value={text} spellCheck={false} autoCapitalize="off" autoComplete="off" autoCorrect="off" data-lenis-prevent=""
              placeholder="Paste the text you want to search"
              onChange={(e) => setText(e.target.value)}
              onScroll={(e) => { if (backdrop.current) backdrop.current.scrollTop = e.currentTarget.scrollTop; }}
            />
          </div>
        </section>

        <section className="tw-pane">
          <PaneHead title="Matches" note={current && matches.length ? `${formatNumber(matches.length)}${answer?.more ? "+" : ""}` : undefined}>
            <CopyButton text={() => matches.map((m) => m.text).join("\n")} disabled={!matches.length} label="Copy all" name="Copy all matches, one per line" />
          </PaneHead>
          <div className="tw-view tw-found" data-lenis-prevent="" tabIndex={0} aria-label="Matches">
            {matches.length ? (
              <ol>
                {matches.slice(0, LISTED).map((m, i) => (
                  <li key={i}>
                    <p><code>{m.text === "" ? <i>empty match</i> : m.text}</code><small>{`${formatNumber(m.index)} to ${formatNumber(m.index + m.text.length)}`}</small></p>
                    {m.groups.length ? (
                      <dl>
                        {m.groups.map((g, k) => (
                          <div key={k}><dt>{names[k] ? `${k + 1} ${names[k]}` : k + 1}</dt><dd>{g === null ? <i>not used</i> : g === "" ? <i>empty</i> : g}</dd></div>
                        ))}
                      </dl>
                    ) : null}
                  </li>
                ))}
              </ol>
            ) : <p className="tw-found__none">{!source ? "Type a pattern to start." : answer?.error ? "The pattern has a mistake." : slow ? "Stopped." : "No match in this text."}</p>}
            {matches.length > LISTED ? <p className="tw-found__none">{`The first ${LISTED} are listed. "Copy all" copies ${formatNumber(matches.length)}.`}</p> : null}
          </div>
        </section>
      </div>

      <div className="tw-replace">
        <Switch label="Replace the matches" checked={replacing} onChange={setReplacing} />
        {replacing ? (
          <>
            <label className="tw-field tw-replace__with">
              <span className="tw-label">Replace with</span>
              <input className="tw-input tw-mono" type="text" value={replacement} spellCheck={false} autoCapitalize="off" autoComplete="off" onChange={(e) => setReplacement(e.target.value)} />
              <small>{"$1 is group 1, $<name> a named group, $& the whole match, \\n a new line"}</small>
            </label>
            <div className="tw-pane">
              <PaneHead title="Text after replacing" htmlFor="rx-out"><CopyButton main text={answer?.replaced ?? ""} disabled={answer?.replaced == null} name="Copy the new text" /></PaneHead>
              <CodeField id="rx-out" value={answer?.replaced ?? ""} readOnly />
            </div>
          </>
        ) : null}
      </div>

      {!source ? <Status>Type a pattern, or start from an example.</Status>
        : slow ? <Status tone="bad"><strong>Stopped after {LIMIT / 1000} seconds.</strong> This pattern tries too many ways to match this text. It often helps to avoid a repeat inside a repeat, like (a+)+.</Status>
        : answer?.error && current ? <Status tone="bad"><strong>The pattern is not valid.</strong>{` ${answer.error.replace(/^Invalid regular expression: /, "")}`}</Status>
        : matches.length ? <Status tone="good">{`${formatNumber(matches.length)}${answer?.more ? " or more" : ""} ${matches.length === 1 ? "match" : "matches"}.`}{flags.includes("g") || flags.includes("y") ? "" : " Only the first one is looked for: turn on Global to find all."}</Status>
        : <Status>No match yet.</Status>}

      <div className="tw-cheat">
        <p className="tw-pane__title">Cheat sheet <small>click one to add it to the pattern</small></p>
        <div className="tw-cheat__grid">
          {CHEATS.map((c) => (
            <div key={c.title}>
              <p className="tw-label">{c.title}</p>
              <ul>
                {c.items.map(([token, meaning]) => (
                  <li key={token}><button type="button" onClick={() => insert(token)}><code>{token}</code><span>{meaning}</span></button></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** The text with a mark around every match, in two alternating tints. */
function paint(text: string, matches: RegexMatch[]): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  matches.forEach((m, i) => {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(<mark key={i} className={`${i % 2 ? "is-odd" : ""}${m.text ? "" : " is-empty"}`}>{m.text}</mark>);
    last = m.index + m.text.length;
  });
  out.push(text.slice(last));
  return out;
}
