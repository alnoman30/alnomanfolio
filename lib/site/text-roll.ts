/* ==========================================================================
   TEXT ROLL
   Hover effect for every text button and link button on the site (GSAP SplitText).

   The label is split into letters. On hover the letters roll up one after
   another, first letter first, while a second copy of each letter comes in
   from below. When the pointer leaves, the same motion plays backwards, so the
   last letter goes first. Every letter moves on a cubic in-out ease.

   The second copy is a CSS ::after on each letter (styles/text-roll.css), so
   the text is in the page only once.

   Not included on purpose: the project filter (CategorySelect) and the contact
   form's send button (GlassActionButton).
   Runs only with a real mouse, and never with reduced motion.
   ========================================================================== */
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";

const EASE = "power2.inOut"; // GSAP's cubic in-out, same curve as cubic-bezier(.65, 0, .35, 1)
const LETTER_TIME = 0.32; // seconds one letter takes
const LETTER_GAP = 0.014; // seconds between two letters…
const MAX_SPREAD = 0.18; // …but a long label never waits longer than this for its last letter

/** [what the pointer is over, the element inside it that holds the text ("" = the element itself)] */
const TARGETS: [host: string, label: string][] = [
  // header and full-screen menu
  [".nav__links a", ""],
  [".menu__links a", ".menu__t"],
  [".menu__mail", ""],
  [".menu__social a", ""],
  // buttons
  [".btn", ".btn__label"],
  ["[data-tlook-link]", ""],
  [".tcard__look", ""],
  [".memo__close", ""],
  [".talk__close", ""],
  // text links that act as buttons
  [".hero__link", ""],
  [".chip", ""],
  [".link", ""],
  ["a.crow", ".crow__a"],
  [".footer__nav a", ""],
  // chat window (its buttons are created later, so they are prepared on first hover)
  [".wchat__chip", ""],
  [".wchat__go", "span"],
  [".wchat__alt", "span"],
  [".wchat__wa", "span"],
];

type Roll = { host: HTMLElement; span: HTMLElement; split: SplitText; tween: gsap.core.Tween };

const rolls = new WeakMap<Element, Roll>(); // by host and by label element

const clean = (text: string | null) => (text || "").replace(/\s+/g, " ").trim();

/** Everything a button says, with a space between its parts ("Email name@site.com Copy"). */
function spoken(el: Element): string {
  const parts: string[] = [];
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) parts.push(clean(walk.currentNode.textContent));
  return parts.filter(Boolean).join(" ");
}

function letters(span: HTMLElement): Pick<Roll, "split" | "tween"> {
  const split = SplitText.create(span, { type: "chars", tag: "span", charsClass: "roll__c", aria: "none" });
  split.chars.forEach((c) => c.setAttribute("data-c", c.textContent || ""));
  const tween = gsap.to(split.chars, {
    yPercent: -100,
    duration: LETTER_TIME,
    ease: EASE,
    stagger: { amount: Math.min(MAX_SPREAD, LETTER_GAP * Math.max(0, split.chars.length - 1)) },
    paused: true,
  });
  return { split, tween };
}

/** Splits the label of one button and wires its hover. Safe to call twice. */
function prepare(host: HTMLElement, labelSelector: string): Roll | null {
  const ready = rolls.get(host);
  if (ready) return ready;
  const label = labelSelector ? host.querySelector<HTMLElement>(labelSelector) : host;
  if (!label) return null;
  // the label's own words; an icon or a screen-reader note next to them stays as it is
  const text = Array.from(label.childNodes).find((n) => n.nodeType === Node.TEXT_NODE && clean(n.textContent));
  if (!text) return null;

  // screen readers get the whole label instead of single letters
  if (!host.hasAttribute("aria-label")) host.setAttribute("aria-label", spoken(host));

  const span = document.createElement("span");
  span.className = "roll";
  span.setAttribute("aria-hidden", "true");
  span.textContent = clean(text.textContent);
  label.replaceChild(span, text);

  const roll: Roll = { host, span, ...letters(span) };
  rolls.set(host, roll);
  rolls.set(label, roll);

  host.addEventListener("mouseenter", () => roll.tween.play());
  host.addEventListener("mouseleave", () => roll.tween.reverse());
  host.addEventListener("focus", () => { if (host.matches(":focus-visible")) roll.tween.play(); });
  host.addEventListener("blur", () => { if (!host.matches(":hover")) roll.tween.reverse(); });
  return roll;
}

/** Text of a label, whether it has been split or not. */
export function labelText(el: Element): string {
  const roll = rolls.get(el);
  return clean((roll ? roll.span : el).textContent);
}

/** Changes a label's text and keeps its roll ("Copy" → "Copied!"). Use it instead of textContent. */
export function setLabelText(el: Element, text: string): void {
  const roll = rolls.get(el);
  if (!roll) { el.textContent = text; return; }
  if (labelText(el) === text) return;
  const over = roll.tween.progress() > 0 && !roll.tween.reversed();
  roll.tween.kill();
  roll.split.revert();
  const before = clean(roll.span.textContent);
  roll.span.textContent = text;
  const name = roll.host.getAttribute("aria-label") || "";
  roll.host.setAttribute("aria-label", name.replace(before, text));
  Object.assign(roll, letters(roll.span));
  if (over) roll.tween.progress(1); // the pointer is still on it: stay on the hovered copy
}

export function initTextRoll(): void {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  gsap.registerPlugin(SplitText);

  for (const [host, label] of TARGETS) {
    document.querySelectorAll<HTMLElement>(host).forEach((el) => prepare(el, label));
  }

  // buttons added to the page later (chat window)
  document.addEventListener("mouseover", (e) => {
    const from = e.target as Element | null;
    if (!from?.closest || !from.closest(".wchat")) return;
    for (const [host, label] of TARGETS) {
      const el = from.closest<HTMLElement>(host);
      if (el && !rolls.has(el)) prepare(el, label)?.tween.play();
    }
  }, { passive: true });
}
