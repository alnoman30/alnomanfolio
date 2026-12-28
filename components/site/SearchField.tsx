"use client";

/* SEARCH FIELD: the light pill with the magnifier and its own round clear button
   (All work on the home page, the Work page and the Tools page). What is found is up to the page:
   lib/site/main.ts, lib/site/work-filter.ts and lib/site/tool-search.ts listen to the "input" event of the field.
   Styles: styles/sections.css, ".tsearch" (the button is only there while there is text). */
import { useRef, type InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; [data: `data-${string}`]: string };

export default function SearchField({ label, ...input }: Props) {
  const field = useRef<HTMLInputElement>(null);

  const clear = () => {
    const el = field.current;
    if (!el) return;
    el.value = "";
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.focus();
  };

  return (
    <div className="tsearch">
      <svg className="tsearch__glass" aria-hidden="true" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
      <input ref={field} type="search" aria-label={label} placeholder={label} autoComplete="off" {...input} />
      <button type="button" className="tsearch__clear" aria-label="Clear search" onClick={clear}>
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></svg>
      </button>
    </div>
  );
}
