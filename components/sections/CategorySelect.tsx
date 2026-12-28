"use client";

import { useEffect, useState } from "react";
import { GlassSelect } from "@/components/liquid-glass/glass-select";
import { CATEGORIES } from "@/lib/project-categories";
import { CATEGORY_EVENT, currentCategory, pickCategory } from "@/lib/site/category-event";

/**
 * Category filter of "All work" on the home page, and of the Work page on phones (there it
 * stands in for the tabs, components/pages/WorkMenu.tsx). The control is Liquid Glass UI's GlassSelect: the list swells
 * out of the button as one body of glass, holds on by a neck that snaps, and closes by the
 * same motion backwards. `fill`: the trigger keeps the site's blue gradient pill and the
 * glass list takes its blue.
 */
export default function CategorySelect() {
  const [category, setCategory] = useState(currentCategory);

  // the category can also change somewhere else on the page (lib/site/work-filter.ts)
  useEffect(() => {
    const follow = (e: Event) => setCategory((e as CustomEvent<string>).detail);
    window.addEventListener(CATEGORY_EVENT, follow);
    return () => window.removeEventListener(CATEGORY_EVENT, follow);
  }, []);

  return (
    <GlassSelect
      className="tcat w-56! gap-0!"
      fill
      label={<span className="visually-hidden">Filter projects by category</span>}
      options={CATEGORIES}
      value={category}
      onValueChange={(value) => pickCategory(value ?? "all")}
    />
  );
}
