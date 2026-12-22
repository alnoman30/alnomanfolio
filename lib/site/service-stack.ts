/* ==========================================================================
   SERVICES · STACKING CARDS
   The stage is held with CSS position: sticky while the page scrolls through
   .svc-stack. Card 1 flies in from the left, card 2 from the right, and so on.
   Each one arrives tilted and straightens as it lands; the cards underneath
   shrink a little and move up, so their top edges stay visible.
   Scrolling back up plays everything in reverse.

   Reduced motion: no stacking, a plain list with play buttons on the clips.
   ========================================================================== */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const TILT = 7; // degrees while a card is off screen
const HOLD = 0.14; // rest between two cards (1 = the length of one entrance)
const TAIL = 0.35; // rest after the last card
const PEEK = 8; // px of each covered card that shows above the next one
const SHRINK = 0.018; // how much a card shrinks per card on top of it

function safePlay(v: HTMLVideoElement) {
  const p = v.play();
  if (p) p.catch(() => {});
}

export function initServiceStack(): void {
  const root = document.querySelector<HTMLElement>("[data-svc-stack]");
  if (!root) return;
  const stage = root.querySelector<HTMLElement>(".svc-stack__stage");
  const cards = Array.from(root.querySelectorAll<HTMLElement>(".scard"));
  if (!stage || !cards.length) return;
  const videos = cards.map((c) => c.querySelector("video") as HTMLVideoElement);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    videos.forEach((v) => {
      v.controls = true;
      v.tabIndex = 0;
    });
    return;
  }

  videos.forEach((v) => (v.muted = true));
  root.style.setProperty("--count", String(cards.length));
  root.classList.add("is-stacking");

  // far enough to be fully off screen, tilt included
  const offX = (i: number) => {
    const w = cards[i].offsetWidth;
    const h = cards[i].offsetHeight;
    const side = i % 2 === 0 ? -1 : 1;
    return side * (stage.offsetWidth / 2 + w / 2 + h * 0.1 + 20);
  };

  const step = 1 + HOLD;
  const tl = gsap.timeline({ defaults: { ease: "none" } });

  cards.forEach((card, i) => {
    const at = i * step;
    tl.fromTo(
      card,
      { x: () => offX(i), rotation: i % 2 === 0 ? -TILT : TILT },
      { x: 0, rotation: 0, duration: 1, ease: "sine.out" },
      at
    );
    // every card already on the pile goes one level deeper
    for (let k = 0; k < i; k++) {
      const depth = i - k;
      tl.fromTo(
        cards[k],
        { y: -PEEK * (depth - 1), scale: 1 - SHRINK * (depth - 1) },
        { y: -PEEK * depth, scale: 1 - SHRINK * depth, duration: 0.6, immediateRender: false },
        at + 0.4
      );
    }
  });
  tl.to({}, { duration: TAIL });

  // only the clips that can be seen are playing
  let onScreen = false;
  const syncVideos = () => {
    const t = tl.time();
    const top = Math.min(cards.length - 1, Math.floor(t / step));
    const landed = t - top * step >= 1;
    videos.forEach((v, i) => {
      const visible = onScreen && (i === top || (i === top - 1 && !landed));
      if (visible && v.paused) safePlay(v);
      else if (!visible && !v.paused) v.pause();
    });
  };
  tl.eventCallback("onUpdate", syncVideos);

  ScrollTrigger.create({
    animation: tl,
    trigger: root,
    start: "top 45%", // card 1 is already on its way when the stage locks
    end: "bottom bottom",
    scrub: 0.6,
    invalidateOnRefresh: true,
  });

  // fetch the clips shortly before they are needed
  ScrollTrigger.create({
    trigger: root,
    start: "top bottom+=600",
    once: true,
    onEnter: () => videos.forEach((v) => (v.preload = "auto")),
  });

  ScrollTrigger.create({
    trigger: root,
    start: "top bottom",
    end: "bottom top",
    onToggle: (self) => {
      onScreen = self.isActive;
      syncVideos();
    },
  });

  // the section is taller now: re-measure everything below it
  ScrollTrigger.refresh();
}
