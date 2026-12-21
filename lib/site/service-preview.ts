// @ts-nocheck
/* ==========================================================================
   SERVICES · VIDEO PREVIEW
   Every service row carries its own short motion clip (all square, 1:1):
     <li class="svc" data-svc-video="…mp4" data-svc-poster="…webp">

   Mouse (fine pointer + hover, no reduced motion)
   - one floating card follows the pointer while it is over the list
   - switching rows wipes the next clip in (from below going down, from
     above going up) and leans the card in the direction the pointer moves

   Touch / reduced motion
   - each row gets its clip inline under the text; it plays only while the
     row is in view (reduced motion: poster + play button, no autoplay)

   Clips use preload="none" until the section is close, so they never slow
   the first screen.
   ========================================================================== */
import { gsap } from "gsap";

const GAP = 28; // space between the pointer and the card (its size comes from CSS: .svc-preview__frame)

function makeVideo(src: string, poster: string): HTMLVideoElement {
  const v = document.createElement("video");
  v.muted = true;
  v.loop = true;
  v.playsInline = true;
  v.setAttribute("muted", "");
  v.setAttribute("playsinline", "");
  v.preload = "none";
  v.poster = poster;
  v.src = src;
  v.setAttribute("aria-hidden", "true");
  v.tabIndex = -1;
  return v;
}

function safePlay(v: HTMLVideoElement) {
  const p = v.play();
  if (p && p.catch) p.catch(() => {});
}

/* when the section gets close, let the browser start fetching the clips */
function warmUp(section: Element, videos: HTMLVideoElement[]) {
  if (!("IntersectionObserver" in window)) {
    videos.forEach((v) => (v.preload = "auto"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      videos.forEach((v) => {
        v.preload = "auto";
        // load() would stop a clip that has already started playing
        if (v.paused && v.readyState === 0) v.load();
      });
      io.disconnect();
    },
    { rootMargin: "600px 0px" }
  );
  io.observe(section);
}

/* ---------- mouse: floating card ---------- */
function initFloating(list: HTMLElement, rows: HTMLElement[]) {
  const card = document.createElement("div");
  card.className = "svc-preview";
  card.setAttribute("aria-hidden", "true");
  card.innerHTML = '<div class="svc-preview__frame"></div>';
  document.body.appendChild(card);

  const frame = card.querySelector(".svc-preview__frame") as HTMLElement;

  const items = rows.map((row) => {
    const wrap = document.createElement("div");
    wrap.className = "svc-preview__clip";
    const v = makeVideo(row.getAttribute("data-svc-video"), row.getAttribute("data-svc-poster"));
    wrap.appendChild(v);
    frame.appendChild(wrap);
    return { row, wrap, video: v };
  });

  warmUp(list, items.map((it) => it.video));

  gsap.set(card, { xPercent: 0, yPercent: 0, scale: 0, autoAlpha: 0 });
  gsap.set(items.map((it) => it.wrap), { clipPath: "inset(100% 0% 0% 0%)" });

  const xTo = gsap.quickTo(card, "x", { duration: 0.55, ease: "power3" });
  const yTo = gsap.quickTo(card, "y", { duration: 0.55, ease: "power3" });
  const rotTo = gsap.quickTo(card, "rotation", { duration: 0.7, ease: "power3" });

  let current = -1;
  let shown = false;
  const size = { w: 0, h: 0 };
  const measure = () => {
    size.w = frame.offsetWidth;
    size.h = frame.offsetHeight;
  };
  measure();
  window.addEventListener("resize", measure);
  const mouse = { x: 0, y: 0, lastX: 0 };
  let settle = 0;

  function place() {
    // to the right of the pointer, flipped to the left near the right edge
    let x = mouse.x + GAP;
    if (x + size.w > window.innerWidth - 16) x = mouse.x - GAP - size.w;
    let y = mouse.y - size.h / 2;
    y = Math.max(16, Math.min(window.innerHeight - size.h - 16, y));
    xTo(x);
    yTo(y);
  }

  // grow out of (and shrink back into) the exact point under the pointer
  function originAtPointer() {
    const x = Number(gsap.getProperty(card, "x"));
    const y = Number(gsap.getProperty(card, "y"));
    const ox = size.w ? ((mouse.x - x) / size.w) * 100 : 0;
    const oy = size.h ? ((mouse.y - y) / size.h) * 100 : 50;
    card.style.transformOrigin = ox + "% " + oy + "%";
  }

  function show() {
    if (shown) return;
    shown = true;
    originAtPointer();
    gsap.killTweensOf(card, "scale,autoAlpha");
    gsap.fromTo(card, { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.6, ease: "power3.out" });
  }

  function hide() {
    if (!shown) return;
    shown = false;
    originAtPointer();
    gsap.killTweensOf(card, "scale,autoAlpha");
    gsap.to(card, {
      scale: 0,
      autoAlpha: 0,
      duration: 0.35,
      ease: "power2.in",
      onComplete: () => {
        if (!shown) items.forEach((it) => it.video.pause());
      },
    });
  }

  function activate(i: number) {
    if (i === current) return;
    const prev = current;
    current = i;
    const it = items[i];

    // wipe the clip in: from below when moving down the list, from above when moving up
    const down = prev === -1 || i > prev;
    items.forEach((o, k) => (o.wrap.style.zIndex = k === i ? "2" : k === prev ? "1" : "0"));
    gsap.killTweensOf(it.wrap);
    gsap.fromTo(
      it.wrap,
      { clipPath: down ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: prev === -1 ? 0.01 : 0.7, ease: "power3.inOut" }
    );
    gsap.fromTo(it.video, { scale: 1.18 }, { scale: 1, duration: 0.9, ease: "power3.out" });

    safePlay(it.video);
    if (prev > -1) {
      const old = items[prev];
      gsap.delayedCall(0.7, () => {
        if (current !== prev) {
          old.video.pause();
          gsap.set(old.wrap, { clipPath: "inset(100% 0% 0% 0%)" });
        }
      });
    }
  }

  // which row is under the pointer (also used while the page scrolls under a still mouse)
  function check() {
    const el = document.elementFromPoint(mouse.x, mouse.y);
    const row = el && el.closest ? el.closest(".svc") : null;
    const i = row ? rows.indexOf(row) : -1;
    if (i > -1) {
      if (!shown) {
        // first entry: jump to the pointer, then follow
        let x = mouse.x + GAP;
        if (x + size.w > window.innerWidth - 16) x = mouse.x - GAP - size.w;
        gsap.set(card, { x, y: Math.max(16, Math.min(window.innerHeight - size.h - 16, mouse.y - size.h / 2)) });
      }
      activate(i);
      show();
    } else {
      hide();
      current = -1;
    }
  }

  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      const inside = list.contains(e.target as Node);
      if (!inside && !shown) return;
      check();
      if (!shown) return;
      place();
      // lean with the movement, then settle back
      const dx = mouse.x - mouse.lastX;
      mouse.lastX = mouse.x;
      rotTo(gsap.utils.clamp(-10, 10, dx * 0.5));
      clearTimeout(settle);
      settle = window.setTimeout(() => rotTo(0), 90);
    },
    { passive: true }
  );

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (ticking || (!shown && current === -1)) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        check();
      });
    },
    { passive: true }
  );

  document.addEventListener("mouseleave", hide);
  window.addEventListener("blur", hide);
}

/* ---------- touch / reduced motion: clip inside each row ---------- */
function initInline(list: HTMLElement, rows: HTMLElement[], reduce: boolean) {
  const videos = rows.map((row) => {
    const body = row.querySelector(".svc__body") || row.querySelector(".svc__row");
    const media = document.createElement("div");
    media.className = "svc__media";
    const v = makeVideo(row.getAttribute("data-svc-video"), row.getAttribute("data-svc-poster"));
    if (reduce) {
      v.controls = true;
      v.removeAttribute("aria-hidden");
      v.tabIndex = 0;
      v.setAttribute("aria-label", "Preview: " + ((row.querySelector(".svc__title") || {}).textContent || "service"));
    }
    media.appendChild(v);
    body.appendChild(media);
    return v;
  });

  if (reduce) return;
  warmUp(list, videos);

  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        const v = e.target as HTMLVideoElement;
        if (e.isIntersecting) safePlay(v);
        else v.pause();
      });
    },
    { threshold: 0.6 }
  );
  videos.forEach((v) => io.observe(v));
}

export function initServicePreview(): void {
  const list = document.querySelector("[data-svc-list]") as HTMLElement | null;
  if (!list) return;
  const rows = Array.prototype.slice.call(list.querySelectorAll(".svc[data-svc-video]")) as HTMLElement[];
  if (!rows.length) return;

  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (fine && !reduce) initFloating(list, rows);
  else initInline(list, rows, reduce);
}
