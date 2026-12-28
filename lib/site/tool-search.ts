/* ==========================================================================
   SEARCH ON THE TOOLS PAGE
   Filters the tool cards while you type. Every word has to be found in the
   name of a tool or in its `find` words (lib/tools.ts, on the card as
   data-find). Words are matched from their start, so "code" finds Code to
   Screenshot and not Base64 Encoder. Only when that finds nothing, any part of a
   word counts.
   ========================================================================== */

export const wordsOf = (text: string) => text.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);

/** The cards that have every word of the query. Also used by the Work page (work-filter.ts). */
export function findByWords<T extends { words: string[] }>(cards: T[], query: string[]): T[] {
  const by = (test: (word: string, q: string) => boolean) => cards.filter((c) => query.every((q) => c.words.some((w) => test(w, q))));
  const fromStart = by((w, q) => w.startsWith(q));
  return fromStart.length ? fromStart : by((w, q) => w.includes(q));
}

export function initToolSearch(): void {
  const input = document.querySelector<HTMLInputElement>("[data-toolfind]");
  if (!input) return;
  const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-find]"), (el) => ({ el, words: wordsOf(el.dataset.find ?? "") }));
  const empty = document.querySelector<HTMLElement>("[data-toolfind-empty]");
  const status = document.querySelector<HTMLElement>("[data-toolfind-status]");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const update = () => {
    const query = wordsOf(input.value);
    const found = new Set(findByWords(cards, query));

    cards.forEach((c) => {
      const back = c.el.hidden && found.has(c);
      c.el.hidden = !found.has(c);
      if (back && !still) c.el.animate({ opacity: [0, 1] }, { duration: 300, easing: "ease-out" });
    });
    if (empty) empty.hidden = found.size > 0;
    if (status) status.textContent = query.length ? `${found.size} of ${cards.length} tools shown` : "";

    // cards further down may have moved up onto the screen: let the reveals (main.ts) look again
    window.dispatchEvent(new Event("scroll"));
  };

  input.addEventListener("input", update);
  // phones: the search key puts the keyboard away, so the results can be seen
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.isComposing && window.matchMedia("(pointer: coarse)").matches) input.blur();
  });
  if (input.value) update(); // typed before the scripts were ready
}
