/* ==========================================================================
   HERO MEMOJI
   The memoji in the hero looks at the pointer:
   - each iris is aimed on its own, so the eyes meet when the pointer comes close
   - the head leans a little the same way
   - it blinks now and then
   Touch screens: it looks at the last tap, and glances around in between.
   Reduced motion: it looks straight ahead and holds still.
   Markup: components/sections/HeroMemoji.tsx
   ========================================================================== */
const FRAME = 900; // size of the SVG frame the eyes are drawn in
const REACH_X = 17; // how far an iris slides from its place, in the units of the frame
const REACH_UP = 9;
const REACH_DOWN = 8;
const FULL_TURN = 0.42; // the eyes are fully turned when the pointer is this far away (share of the memoji's width)
const FOLLOW = 0.16; // how quickly the eyes catch up, per frame at 60 fps (1 = at once)
const HEAD_FOLLOW = 0.06; // the head is slower

type Eye = { el: SVGGElement; glint: SVGElement | null; cx: number; cy: number; x: number; y: number; toX: number; toY: number };

export function initHeroMemoji(): void {
  const root = document.querySelector<HTMLElement>("[data-hero-memoji]");
  const head = root?.querySelector<HTMLElement>(".hero__head");
  const lids = root?.querySelector<HTMLElement>(".hero__lids");
  if (!root || !head || !lids) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const eyes: Eye[] = [...root.querySelectorAll<SVGGElement>("[data-iris]")].map((el) => ({
    el,
    glint: el.querySelector<SVGElement>("[data-glint]"),
    cx: Number(el.dataset.x),
    cy: Number(el.dataset.y),
    x: 0, y: 0, toX: 0, toY: 0,
  }));
  const lean = { x: 0, y: 0, toX: 0, toY: 0 };

  let pointer: { x: number; y: number } | null = null; // null: nobody to look at, straight ahead
  let raf = 0;
  let last = 0;
  let onScreen = true;

  /** Turns the eyes to a direction: -1 … 1 on both axes. */
  const aimAt = (eye: Eye, x: number, y: number) => {
    eye.toX = x * REACH_X;
    eye.toY = y * (y < 0 ? REACH_UP : REACH_DOWN);
  };

  const aim = () => {
    if (!pointer) {
      eyes.forEach((eye) => aimAt(eye, 0, 0));
      lean.toX = lean.toY = 0;
      return;
    }
    const box = root.getBoundingClientRect();
    const reach = box.width * FULL_TURN || 1;
    for (const eye of eyes) {
      const dx = pointer.x - (box.left + (eye.cx / FRAME) * box.width);
      const dy = pointer.y - (box.top + (eye.cy / FRAME) * box.height);
      const far = Math.hypot(dx, dy) || 1;
      const turn = Math.sin((Math.min(1, far / reach) * Math.PI) / 2); // quick near the face, soft at the end
      aimAt(eye, (dx / far) * turn, (dy / far) * turn);
    }
    const clamp = (n: number) => Math.max(-1, Math.min(1, n));
    lean.toX = clamp((pointer.x - box.left - box.width / 2) / (window.innerWidth / 2));
    lean.toY = clamp((pointer.y - box.top - box.height / 2) / (window.innerHeight / 2));
  };

  const frame = (now: number) => {
    const steps = Math.min(4, last ? (now - last) / (1000 / 60) : 1);
    last = now;
    const ease = 1 - Math.pow(1 - FOLLOW, steps);
    const headEase = 1 - Math.pow(1 - HEAD_FOLLOW, steps);
    let moving = false;
    for (const eye of eyes) {
      eye.x += (eye.toX - eye.x) * ease;
      eye.y += (eye.toY - eye.y) * ease;
      if (Math.abs(eye.toX - eye.x) + Math.abs(eye.toY - eye.y) > 0.02) moving = true;
      eye.el.setAttribute("transform", `translate(${eye.x.toFixed(2)} ${eye.y.toFixed(2)})`);
      // the light in the eye comes from the room, so it stays a little behind
      eye.glint?.setAttribute("transform", `translate(${(eye.x * -0.28).toFixed(2)} ${(eye.y * -0.28).toFixed(2)})`);
    }
    lean.x += (lean.toX - lean.x) * headEase;
    lean.y += (lean.toY - lean.y) * headEase;
    if (Math.abs(lean.toX - lean.x) + Math.abs(lean.toY - lean.y) > 0.002) moving = true;
    head.style.setProperty("--lx", lean.x.toFixed(4));
    head.style.setProperty("--ly", lean.y.toFixed(4));
    raf = moving && onScreen ? requestAnimationFrame(frame) : 0;
  };
  const wake = () => {
    if (raf || !onScreen) return;
    last = 0;
    raf = requestAnimationFrame(frame);
  };
  const look = () => { aim(); wake(); };

  /* ---------- who to look at ---------- */
  const mouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  let lastTap = 0;
  const follow = (e: PointerEvent) => {
    pointer = { x: e.clientX, y: e.clientY };
    lastTap = performance.now();
    look();
  };
  window.addEventListener("pointermove", follow, { passive: true });
  window.addEventListener("pointerdown", follow, { passive: true });
  window.addEventListener("scroll", () => { if (pointer) look(); }, { passive: true });
  // the mouse left the window: look at the visitor again
  document.documentElement.addEventListener("pointerleave", (e) => {
    if (e.pointerType !== "mouse") return;
    pointer = null;
    look();
  });

  if (!mouse) {
    window.setInterval(() => {
      if (!onScreen || document.hidden || performance.now() - lastTap < 2600) return;
      pointer = null;
      const straight = Math.random() < 0.35;
      const angle = Math.random() * Math.PI * 2;
      const x = straight ? 0 : Math.cos(angle) * 0.85;
      const y = straight ? 0 : Math.sin(angle) * 0.7;
      eyes.forEach((eye) => aimAt(eye, x, y));
      lean.toX = x * 0.6;
      lean.toY = y * 0.6;
      wake();
    }, 1900);
  }

  /* ---------- blinking ---------- */
  // the lids come down along the tilt of the head: the right eye sits a little lower
  const OPEN = "polygon(0 0, 100% 0, 100% 0%, 0 0%)";
  const SHUT = "polygon(0 0, 100% 0, 100% 121%, 0 100%)";
  const blink = () =>
    lids.animate(
      [
        { clipPath: OPEN, easing: "cubic-bezier(.5, 0, .9, .6)" },
        { clipPath: SHUT, offset: 0.36 },
        { clipPath: SHUT, offset: 0.52, easing: "cubic-bezier(.2, .5, .4, 1)" },
        { clipPath: OPEN },
      ],
      { duration: 250 },
    );
  const nextBlink = () => {
    window.setTimeout(() => {
      if (onScreen && !document.hidden) {
        blink();
        if (Math.random() < 0.2) window.setTimeout(blink, 310); // now and then twice in a row
      }
      nextBlink();
    }, 2400 + Math.random() * 3600);
  };
  nextBlink();

  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    if (onScreen) look();
  }).observe(root);
}
