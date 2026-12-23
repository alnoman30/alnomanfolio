/* ==========================================================================
   DOODLE FACES
   1. every .dface on screen looks at the pointer (touch: glances around)
   2. the big face in the menu copies the link you point at
   3. startTitleFaces(): the o's of a section title turn into faces and back
   ========================================================================== */
import { gsap } from "gsap";
import { doodleFeatures, doodleSvg, type DoodleName } from "@/lib/doodles";

const NAMES: DoodleName[] = ["star", "smile", "grumpy", "laugh", "shy"];

/* ---------- 1. looking around ---------- */
function look(face: HTMLElement, x: number, y: number) {
  face.style.setProperty("--ex", x.toFixed(3));
  face.style.setProperty("--ey", y.toFixed(3));
}

function initLook() {
  const faces = document.getElementsByClassName("dface") as HTMLCollectionOf<HTMLElement>; // live list
  for (const f of faces) f.style.setProperty("--blink", `${(-Math.random() * 5).toFixed(2)}s`);

  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    // no pointer to follow: a new random direction now and then
    setInterval(() => {
      if (document.hidden) return;
      for (const f of faces) {
        const a = Math.random() * Math.PI * 2;
        const far = Math.random() < 0.35 ? 0 : 0.8;
        look(f, Math.cos(a) * far, Math.sin(a) * far);
      }
    }, 2200);
    return;
  }

  let mx = 0, my = 0, queued = false;
  const update = () => {
    queued = false;
    const vh = window.innerHeight;
    const list = [...faces].map((f) => ({ f, r: f.getBoundingClientRect() })); // read all, then write
    for (const { f, r } of list) {
      if (!r.width || r.bottom < 0 || r.top > vh) continue;
      const dx = mx - (r.left + r.width / 2), dy = my - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / (r.width * 1.2 + 60)) / d; // full turn once the pointer is a bit away
      look(f, dx * k, dy * k);
    }
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  window.addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; queue(); }, { passive: true });
  window.addEventListener("scroll", queue, { passive: true });
}

/* ---------- 2. menu ---------- */
export function setFace(face: HTMLElement | null, name: DoodleName) {
  if (!face || face.dataset.name === name) return;
  face.dataset.name = name;
  for (const n of NAMES) face.classList.toggle(`dface--${n}`, n === name);
  const g = face.querySelector(".df-features");
  if (g) g.innerHTML = doodleFeatures(name);
}

function initMenuFace() {
  const big = document.querySelector<HTMLElement>(".menu__face");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll<HTMLElement>(".menu__links a").forEach((a) => {
    const on = () => {
      if (!big) return;
      const name = a.dataset.face as DoodleName;
      if (big.dataset.name === name) return;
      setFace(big, name);
      if (!reduce) gsap.fromTo(big.querySelector("svg"), { scaleX: 1.07, scaleY: 0.92 }, { scaleX: 1, scaleY: 1, duration: 0.9, ease: "elastic.out(1.1, .45)", transformOrigin: "50% 100%", overwrite: true });
    };
    a.addEventListener("pointerenter", on);
    a.addEventListener("focus", on);
  });
}

export function initDoodleFaces() {
  initLook();
  initMenuFace();
}

/* ---------- 3. section titles (called by main.ts once a title has revealed) ---------- */
let next = 0; // the next face to use, so neighbours never repeat

export function startTitleFaces(title: HTMLElement) {
  const os = [...title.querySelectorAll<HTMLElement>(".c")].filter((c) => c.textContent === "o");
  if (!os.length) return;
  const faces = os.map((c) => {
    const f = document.createElement("span");
    f.className = "dface c__face";
    f.setAttribute("aria-hidden", "true");
    f.style.setProperty("--blink", `${(-Math.random() * 5).toFixed(2)}s`);
    c.classList.add("c--o");
    c.appendChild(f);
    return f;
  });

  let onScreen = false;
  let running = false;
  const play = () => {
    if (!onScreen || document.hidden) { running = false; return; }
    running = true;
    const tl = gsap.timeline({ onComplete: () => { gsap.delayedCall(2.4 + Math.random() * 1.6, play); } });
    faces.forEach((f, i) => {
      const name = NAMES[next++ % NAMES.length];
      f.className = `dface c__face dface--${name}`;
      f.innerHTML = doodleSvg(name);
      const at = i * 0.16;
      tl.fromTo(f, { scale: 0, rotate: -120 }, { scale: 1, rotate: 0, duration: 0.65, ease: "back.out(1.7)" }, at)
        .call(() => os[i].classList.add("is-face"), undefined, at + 0.2)
        .call(() => os[i].classList.remove("is-face"), undefined, at + 4.1)
        .to(f, { scale: 0, rotate: 90, duration: 0.4, ease: "power2.in" }, at + 3.9);
    });
  };
  new IntersectionObserver(([e]) => {
    onScreen = e.isIntersecting;
    if (onScreen && !running) play();
  }).observe(title);
}
