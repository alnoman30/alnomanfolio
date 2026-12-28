/* ==========================================================================
   ABOUT PAGE
   1. The story: the photos of a chapter land on the pile when you reach its
      text, and are lifted off again when you scroll back
   2. The clock shows the time in Dhaka
   3. The columns of photos at the end move past each other
   4. The rows of icons in the "Tech stack" card run only while they are on the screen
   Markup: components/pages/AboutPage.tsx · Styles: styles/pages.css, "About"
   ========================================================================== */
import { gsap } from "gsap";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- 1. The story ---------- */
function initStory() {
  const story = document.querySelector<HTMLElement>("[data-story]");
  if (!story) return;
  const chapters = Array.from(story.querySelectorAll<HTMLElement>(".chapter"));
  const desktop = window.matchMedia("(min-width: 901px)");
  const part = (c: HTMLElement, sel: string) => c.querySelector<HTMLElement>(sel)!;

  // next to each other: the pile follows the chapter you are reading
  const reading = new IntersectionObserver((entries) => {
    if (!desktop.matches) return;
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const now = chapters.indexOf(e.target.parentElement as HTMLElement);
      chapters.forEach((c, i) => {
        c.classList.toggle("is-on", i <= now);
        c.classList.toggle("is-now", i === now);
      });
    });
  }, { rootMargin: "-55% 0px -44% 0px" });

  // below each other (phones, tablets): every chapter has its own small pile
  const reached = new IntersectionObserver((entries) => {
    if (desktop.matches) return;
    entries.forEach((e) => { if (e.isIntersecting) e.target.parentElement!.classList.add("is-on"); });
  }, { rootMargin: "0px 0px -30% 0px" });

  chapters.forEach((c) => { reading.observe(part(c, ".chapter__text")); reached.observe(part(c, ".chapter__prints")); });

  // the first photos are already there when the section comes up
  new IntersectionObserver(([e], io) => {
    if (!e.isIntersecting) return;
    if (desktop.matches) chapters[0].classList.add("is-on", "is-now");
    io.disconnect();
  }, { rootMargin: "0px 0px -45% 0px" }).observe(story);
}

/* ---------- 2. The clock ----------
   The hands are CSS animations of one turn; they only have to start at the right moment. */
function initDial() {
  const dial = document.querySelector<HTMLElement>("[data-dial]");
  if (!dial) return;
  const set = () => {
    const seconds = (Date.now() / 1000 + 6 * 3600) % 43200; // Dhaka is GMT+6 all year
    dial.style.setProperty("--now", String(seconds));
    dial.classList.remove("is-running");
    void dial.offsetWidth; // start the animations again from the new time
    dial.classList.add("is-running");
  };
  set();
  // a sleeping tab can fall behind
  document.addEventListener("visibilitychange", () => { if (!document.hidden) set(); });
}

/* ---------- 3. Outside work ---------- */
function initAway() {
  const away = document.querySelector<HTMLElement>("[data-away]");
  if (!away || reduced()) return;
  const wall = away.querySelector<HTMLElement>(".away__wall")!;
  away.classList.add("is-moving");
  away.querySelectorAll<HTMLElement>(".away__col").forEach((col, i) => {
    // how much of the column does not fit on the wall
    const rest = () => Math.min(0, wall.clientHeight - col.offsetHeight);
    const trigger = { trigger: wall, start: "top bottom", end: "bottom top", scrub: 1, invalidateOnRefresh: true };
    if (i % 2) gsap.fromTo(col, { y: rest }, { y: 0, ease: "none", scrollTrigger: trigger });
    else gsap.fromTo(col, { y: 0 }, { y: rest, ease: "none", scrollTrigger: trigger });
  });
}

/* ---------- 4. The rows of icons only run while they are on the screen ---------- */
function initStack() {
  const stack = document.querySelector<HTMLElement>("[data-stack]");
  if (stack) new IntersectionObserver(([e]) => stack.classList.toggle("is-seen", e.isIntersecting)).observe(stack);
}

export function initAboutPage(): void {
  if (!document.querySelector("[data-story]") || !("IntersectionObserver" in window)) return;
  initStory();
  initDial();
  initAway();
  initStack();
}
