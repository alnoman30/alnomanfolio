"use client";

import { GlassSelect, type GlassSelectOption } from "@/components/liquid-glass/glass-select";

/** Fired on window when the category changes; lib/site/main.ts filters the cards with it. */
export const CATEGORY_EVENT = "tcat:change";

const OPTIONS: GlassSelectOption[] = [
  { value: "all", label: "All categories" },
  { value: "react", label: "React & Next.js" },
  { value: "laravel", label: "Laravel" },
  { value: "html", label: "HTML & Tailwind" },
];

/**
 * "All work" category filter. The control is Liquid Glass UI's GlassSelect: the list swells
 * out of the button as one body of glass, holds on by a neck that snaps, and closes by the
 * same motion backwards. `fill`: the trigger keeps the site's blue gradient pill and the
 * glass list takes its blue.
 */
export default function CategorySelect() {
  return (
    <GlassSelect
      className="tcat w-56! gap-0!"
      fill
      label={<span className="visually-hidden">Filter projects by category</span>}
      options={OPTIONS}
      defaultValue="all"
      onValueChange={(value) => {
        window.dispatchEvent(new CustomEvent(CATEGORY_EVENT, { detail: value ?? "all" }));
      }}
    />
  );
}
