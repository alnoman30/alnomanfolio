/* ==========================================================================
   INNER PAGES
   The few behaviours that belong to one page only (each part stops at once
   when its page is not open):
   1. Services: the clip on the left follows the service you are reading
   2. FAQ: the big face changes with the question you are on
   3. Contact and About: how far Dhaka is from the visitor's own clock
   4. any [data-talk-open] button opens the Cal.com calendar
   5. Services: the cards and the line of "How a project goes" appear when you reach them
   ========================================================================== */
import type { DoodleName } from "@/lib/doodles";
import { setFace } from "./doodle-faces";

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function play(v: HTMLVideoElement) {
  if (still()) return;
  v.muted = true;
  v.play().catch(() => { /* the poster stays */ });
}

/* ---------- 1. Services ---------- */
function initServiceClips() {
  const root = document.querySelector<HTMLElement>("[data-sv]");
  if (!root || !("IntersectionObserver" in window)) return;
  const items = Array.from(root.querySelectorAll<HTMLElement>("[data-sv-item]"));
  const clips = Array.from(root.querySelectorAll<HTMLVideoElement>(".sv__clip"));
  const desktop = window.matchMedia("(min-width: 901px)");
  let active = 0;
  let seen = false; // the section is on the screen

  const sync = () => {
    clips.forEach((c, i) => {
      c.classList.toggle("is-on", i <= active); // the clips lie on top of each other; each one is wiped in over the last
      if (desktop.matches && seen && i === active) play(c);
      else c.pause();
    });
  };

  const reading = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) active = items.indexOf(e.target as HTMLElement); });
    sync();
  }, { rootMargin: "-48% 0px -50% 0px" });
  items.forEach((i) => reading.observe(i));

  new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }).observe(root);
  desktop.addEventListener("change", sync);

  // phones: every service has its own clip
  const own = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const v = e.target as HTMLVideoElement;
      if (e.isIntersecting && !desktop.matches) play(v);
      else v.pause();
    });
  }, { threshold: 0.35 });
  root.querySelectorAll<HTMLVideoElement>(".sv__own").forEach((v) => own.observe(v));
}

/* ---------- 2. FAQ ---------- */
function initListeningFace() {
  const root = document.querySelector<HTMLElement>("[data-qa]");
  const face = root?.querySelector<HTMLElement>(".qa__face");
  if (!root || !face) return;
  const names: DoodleName[] = ["star", "smile", "laugh", "shy", "grumpy"];
  root.querySelectorAll<HTMLElement>(".faq__item").forEach((item, i) => {
    const on = () => setFace(face, names[i % names.length]);
    item.addEventListener("pointerenter", on);
    item.addEventListener("focusin", on);
  });
}

/* ---------- 3. Contact, About ---------- */
function initTimeGap() {
  const el = document.querySelector<HTMLElement>("[data-time-gap]");
  if (!el) return;
  const minutes = 360 + new Date().getTimezoneOffset(); // Dhaka is GMT+6 all year
  const short = el.dataset.timeGap === "short"; // the clock on the About page
  if (minutes === 0) { el.textContent = short ? "Same time as you" : "We are on the same clock, so any time that suits you suits me."; return; }
  const h = Math.abs(minutes) / 60;
  const hours = `${Number.isInteger(h) ? h : h.toFixed(h * 2 % 1 ? 2 : 1)} ${h === 1 ? "hour" : "hours"}`;
  const gap = `${hours} ${minutes > 0 ? "ahead of" : "behind"} you`;
  el.textContent = short ? gap : `Dhaka is ${gap}, so I may answer while you are asleep.`;
}

/* ---------- 4. Book a call ---------- */
function initTalkButtons() {
  document.querySelectorAll("[data-talk-open]").forEach((b) => b.addEventListener("click", () => window.openTalk?.()));
}

/* ---------- 5. How a project goes ---------- */
function initSteps() {
  const stage = document.querySelector<HTMLElement>("[data-steps]");
  if (!stage) return;
  if (!("IntersectionObserver" in window)) { stage.classList.add("is-on"); return; }
  // is-on: cards and line come in, once · is-seen: the light on the line only runs while it is on the screen
  new IntersectionObserver(([e]) => {
    stage.classList.toggle("is-seen", e.isIntersecting);
    if (e.isIntersecting) stage.classList.add("is-on");
  }, { rootMargin: "0px 0px -22% 0px" }).observe(stage);

  // a soft light under the mouse
  stage.querySelectorAll<HTMLElement>(".step__card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const box = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - box.left}px`);
      card.style.setProperty("--my", `${e.clientY - box.top}px`);
    }, { passive: true });
  });
}

export function initInnerPages(): void {
  initServiceClips();
  initListeningFace();
  initTimeGap();
  initTalkButtons();
  initSteps();
}
