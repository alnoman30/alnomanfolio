/** Fired on window when the category of the projects changes. lib/site/main.ts (home page) and
    lib/site/work-filter.ts (Work page) filter the cards with it, CategorySelect.tsx shows it. */
export const CATEGORY_EVENT = "tcat:change";

let current = "all";
export const currentCategory = () => current;

export function pickCategory(value: string): void {
  current = value;
  window.dispatchEvent(new CustomEvent(CATEGORY_EVENT, { detail: value }));
}
