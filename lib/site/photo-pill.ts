/* =========================================================================
   Photo pill inside a sentence (home, About statement).

   Closed: the pill takes no room, the sentence reads on as if it was not there.
   Opening: a small round photo of the face pops up between the words, then it
   stretches into the full pill. The words after it on the same line slide
   aside to make room, and the photo zooms out while the sky opens up.

   - it plays at its own pace with soft easing (not tied to the scroll wheel);
     main.ts only says when to open and when to close again
   - transforms and clip-path only: the line breaks never change, nothing below moves
   - closed or open, the layout is the finished one, so a resize only needs measure()
   ========================================================================= */
import { gsap } from "gsap";

const ZOOM = 1.7; // how close the photo is at the start
const FOCUS = "52% 34%"; // the face in the photo: the zoom goes out from here

export type PhotoPill = {
  /** the words of the sentence are known (after SplitText): hands over the ones that can slide */
  attach: (words: HTMLElement[]) => void;
  /** read the sizes again, after a resize or a font change */
  measure: () => void;
  open: () => void;
  close: () => void;
};

export function createPhotoPill(pill: HTMLElement): PhotoPill {
  const img = pill.querySelector<HTMLElement>("img");
  const at = { dot: 0, stretch: 0, zoom: ZOOM }; // what the timeline moves; draw() turns it into styles

  let words: HTMLElement[] = [];
  let movers: HTMLElement[] = []; // words after the pill on the same line
  let w = 0; // size of the full pill
  let h = 0;
  let before = 0; // gap to the word before it
  let after = 0; // gap to the word after it

  if (img) img.style.transformOrigin = FOCUS;

  function measure() {
    movers.forEach((el) => { el.style.transform = ""; });
    movers = [];
    w = pill.offsetWidth;
    h = pill.offsetHeight;
    before = after = 0;
    const left = pill.offsetLeft; // offsetLeft ignores transforms: always the finished place
    const next = words.findIndex((el) => pill.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING);

    const prev = words[next === -1 ? words.length - 1 : next - 1];
    if (prev && prev.offsetLeft < left) before = Math.max(0, left - prev.offsetLeft - prev.offsetWidth);

    let edge = left;
    for (let i = next; i > -1 && i < words.length && words[i].offsetLeft > edge; i++) {
      movers.push(words[i]);
      edge = words[i].offsetLeft;
    }
    if (movers.length) after = Math.max(0, movers[0].offsetLeft - left - w);
    draw();
  }

  function draw() {
    const open = at.dot >= 1 && at.stretch >= 1;
    const size = h * at.dot; // the round photo it starts as
    const wide = size + (w - h) * at.stretch;
    const slide = (before + after) * (at.dot - 1) + wide - w;

    pill.style.clipPath = open ? "" : `inset(${(h - size) / 2}px ${w - wide}px ${(h - size) / 2}px 0 round ${h}px)`;
    pill.style.transform = open ? "" : `translate3d(${before * (at.dot - 1)}px, 0, 0)`;
    // the middle of the photo stays in the middle of what is open
    if (img) img.style.transform = open && at.zoom === 1 ? "" : `translate3d(${(wide - w) / 2}px, 0, 0) scale(${at.zoom})`;
    movers.forEach((el) => { el.style.transform = open ? "" : `translate3d(${slide}px, 0, 0)`; });
  }

  const tl = gsap.timeline({ paused: true, onUpdate: draw })
    .to(at, { dot: 1, duration: 0.38, ease: "power3.out" }, 0)
    .to(at, { stretch: 1, duration: 0.75, ease: "power2.inOut" }, 0.1)
    .to(at, { zoom: 1, duration: 1.2, ease: "power3.out" }, 0.1);

  measure();

  return {
    attach(list) { words = list; measure(); },
    measure,
    open() { tl.timeScale(1).play(); },
    close() { tl.timeScale(1.7).reverse(); },
  };
}
