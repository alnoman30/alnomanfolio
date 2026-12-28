/* ==========================================================================
   WORK PAGE: TABS AND SEARCH
   The tabs (on phones the menu of CategorySelect.tsx) keep one category, the search field narrows it down while you type
   (same matching as on the Tools page, lib/site/tool-search.ts). Cards that
   stay slide to their new place, the others fade in.
   Markup: components/pages/WorkPage.tsx · Styles: styles/pages.css, "Work"
   ========================================================================== */
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CATEGORY_EVENT, pickCategory } from "./category-event";
import { findByWords, wordsOf } from "./tool-search";

const EASE = "cubic-bezier(.22, 1, .36, 1)"; // --ease

export function initWorkFilter(): void {
  const bar = document.querySelector<HTMLElement>("[data-wbar]");
  const input = bar?.querySelector<HTMLInputElement>("[data-wfind]");
  const tabList = bar?.querySelector<HTMLElement>(".wtabs");
  if (!bar || !input || !tabList) return;

  const tabs = Array.from(tabList.querySelectorAll<HTMLButtonElement>("[data-wtab]"));
  const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-wfind-in]"), (el) => ({
    el,
    cats: (el.dataset.cat ?? "").split(" "),
    words: wordsOf(el.dataset.wfindIn ?? ""),
  }));
  type Card = (typeof cards)[number];

  const status = bar.querySelector<HTMLElement>("[data-wstatus]");
  const empty = document.querySelector<HTMLElement>("[data-wempty]");
  const emptyText = document.querySelector<HTMLElement>("[data-wempty-text]");
  const everywhere = document.querySelector<HTMLButtonElement>("[data-weverywhere]");
  const reset = document.querySelector<HTMLButtonElement>("[data-wreset]");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let active = tabs[0];
  let moves: Animation[] = [];

  /* ---------- the blue pill behind the active tab ---------- */
  const placePill = () => {
    tabList.style.setProperty("--x", `${active.offsetLeft}px`);
    tabList.style.setProperty("--y", `${active.offsetTop}px`);
    tabList.style.setProperty("--w", `${active.offsetWidth}px`);
    tabList.style.setProperty("--h", `${active.offsetHeight}px`);
  };
  placePill();
  tabList.classList.add("is-ready");
  new ResizeObserver(placePill).observe(tabList); // fonts arriving, the window changing

  /* ---------- the cards ---------- */
  const inTab = (tab: HTMLElement) => (tab.dataset.wtab === "all" ? cards : cards.filter((c) => c.cats.includes(tab.dataset.wtab!)));

  const show = (found: Set<Card>) => {
    if (cards.every((c) => c.el.hidden !== found.has(c))) return; // nothing changes

    const before = new Map<Card, DOMRect>();
    if (!still) cards.forEach((c) => { if (!c.el.hidden) before.set(c, c.el.getBoundingClientRect()); });
    moves.forEach((m) => m.cancel());
    moves = [];
    cards.forEach((c) => { c.el.hidden = !found.has(c); });

    if (!still) {
      const onScreen = (r: DOMRect) => r.bottom > 0 && r.top < window.innerHeight;
      const after = cards.filter((c) => found.has(c)).map((c) => ({ c, to: c.el.getBoundingClientRect() }));
      let n = 0;
      after.forEach(({ c, to }) => {
        if (!onScreen(to) || c.el.matches("html.anim [data-reveal]:not(.is-in)")) return; // main.ts still has to bring this one in
        const from = before.get(c);
        if (from && onScreen(from)) {
          const x = from.left - to.left, y = from.top - to.top;
          if (x || y) moves.push(c.el.animate({ translate: [`${x}px ${y}px`, "0px 0px"] }, { duration: 650, easing: EASE }));
        } else {
          moves.push(c.el.animate({ opacity: [0, 1], translate: ["0px 28px", "0px 0px"] }, { duration: 600, delay: 50 * n++, easing: EASE, fill: "backwards" }));
        }
      });
    }

    // the page has a new height, and cards may have moved up onto the screen: let the reveals (main.ts) look again
    ScrollTrigger.refresh();
    window.dispatchEvent(new Event("scroll"));
  };

  const update = () => {
    const query = wordsOf(input.value);
    const found = findByWords(inTab(active), query);
    show(new Set(found));

    if (status) status.textContent = `${found.length} of ${cards.length} projects shown`;
    if (!empty) return;
    empty.hidden = found.length > 0;
    if (found.length) return;
    const others = findByWords(cards, query).length;
    if (emptyText) {
      emptyText.textContent = others
        ? `Nothing in ${active.dataset.name} for that, but ${others} other ${others === 1 ? "project matches" : "projects match"}.`
        : "No project matches that yet. Try another word, like “shop” or “react”.";
    }
    if (everywhere) everywhere.hidden = !others;
    if (reset) reset.hidden = others > 0;
  };

  // the tabs and the menu both go through this event, so they always show the same category
  window.addEventListener(CATEGORY_EVENT, (e) => {
    active = tabs.find((t) => t.dataset.wtab === (e as CustomEvent<string>).detail) ?? tabs[0];
    tabs.forEach((t) => t.setAttribute("aria-pressed", String(t === active)));
    placePill();
    update();
  });

  tabs.forEach((tab) => tab.addEventListener("click", () => pickCategory(tab.dataset.wtab!)));
  input.addEventListener("input", update);
  // phones: the search key puts the keyboard away, so the results can be seen
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.isComposing && window.matchMedia("(pointer: coarse)").matches) input.blur();
  });
  // these two buttons disappear with the message, so the focus moves on to the bar
  const toAll = () => {
    pickCategory("all");
    (tabList.offsetParent ? tabs[0] : bar.querySelector<HTMLElement>(".tcat button"))?.focus();
  };
  everywhere?.addEventListener("click", toAll);
  reset?.addEventListener("click", () => { input.value = ""; toAll(); });

  if (input.value) update(); // typed before the scripts were ready
}
