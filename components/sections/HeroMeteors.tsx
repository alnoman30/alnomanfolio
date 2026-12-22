"use client";

import { useEffect, useRef } from "react";

/*
  HERO METEORS
  Short streaks of light that run along the hero grid lines (reference:
  poomo.webflow.io). Sits right after .hero__grid with the same size, has
  its own wider mask (header-hero.css) and fades out on scroll together
  with the grid (heroParallax in lib/site/main.ts).

  The grid is drawn with background-size 88px and background-position
  "center top" (cell = 88px, 64px on phones and tablets), so:
    vertical lines   x = ((W - cell) / 2 mod cell) + k * cell
    horizontal lines y = k * cell
  The cell size is read from --cell on .hero__stage (header-hero.css).

  Also used behind the pinned service cards, with className="svc-stack__meteors"
  (styles/sections.css): same meteors, its own mask, no hero scroll fade.
  Same for "All work" (allwork__meteors) and the gallery (zg__meteors).

  When the section is much taller than the screen ("All work"), a meteor only
  crosses the part that is on screen, so there is always one to see.
*/

const SLOTS = 5; // meteors on screen at the same time (max), desktop
const SLOTS_SMALL = 3; // same, phones and tablets
const SPEED_MIN = 50; // px per second (slowest meteor)
const SPEED_MAX = 90; // px per second (fastest meteor)
const LEN_MIN = 40; // px, shortest meteor tail
const LEN_MAX = 70; // px, longest meteor tail

type Lines = { xs: number[]; ys: number[]; w: number; h: number };

const rand = (min: number, max: number) => min + Math.random() * (max - min);

export default function HeroMeteors({ className = "hero__meteors" }: { className?: string }) {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const desktop = window.matchMedia("(min-width: 901px)");

    let lines: Lines = { xs: [], ys: [], w: 0, h: 0 };
    let inView = true;
    let stopped = false;
    const busy = new Set<string>(); // lines that already carry a meteor
    const timers = new Set<number>();
    const anims = new Set<Animation>();

    const measure = () => {
      const w = box.clientWidth;
      const h = box.clientHeight;
      const cell = parseFloat(getComputedStyle(box).getPropertyValue("--cell")) || 88;
      const startX = (((w - cell) / 2) % cell + cell) % cell;
      const xs: number[] = [];
      for (let x = startX; x < w; x += cell) xs.push(Math.round(x));
      const ys: number[] = [];
      for (let y = cell; y < h; y += cell) ys.push(y);
      lines = { xs, ys, w, h };
    };

    const later = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        fn();
      }, ms);
      timers.add(id);
    };

    // only vertical grid lines carry meteors
    const pickLine = (): { key: string; pos: number } | null => {
      const free = lines.xs.filter((p) => !busy.has("v" + p));
      if (!free.length) return null;
      const pos = free[Math.floor(Math.random() * free.length)];
      return { key: "v" + pos, pos };
    };

    const launch = (slot: HTMLSpanElement, index: number) => {
      if (stopped) return;
      // off screen, tab hidden or spare slot on a small screen: check again in a moment
      if (!inView || document.hidden || !lines.w || (index >= SLOTS_SMALL && !desktop.matches)) {
        later(() => launch(slot, index), 1200);
        return;
      }
      const line = pickLine();
      if (!line) {
        later(() => launch(slot, index), 600);
        return;
      }

      const len = Math.round(rand(LEN_MIN, LEN_MAX));
      let top = 0;
      let bottom = lines.h;
      if (lines.h > window.innerHeight * 1.4) {
        const offset = box.getBoundingClientRect().top;
        top = Math.max(0, -offset);
        bottom = Math.min(lines.h, window.innerHeight - offset);
      }
      const span = Math.max(0, bottom - top);
      const speed = rand(SPEED_MIN, SPEED_MAX); // px per second
      const duration = ((span + len * 2) / speed) * 1000;

      slot.className = "hero__meteor hero__meteor--v";
      slot.style.setProperty("--len", len + "px");

      // always top to bottom
      const from = top - len;
      const to = bottom + len;
      const at = (p: number) => `translate3d(${line.pos}px, ${p}px, 0)`;

      busy.add(line.key);
      const anim = slot.animate(
        [
          { transform: at(from), opacity: 0 },
          { opacity: 1, offset: 0.08 },
          { opacity: 1, offset: 0.9 },
          { transform: at(to), opacity: 0 },
        ],
        { duration, easing: "linear", fill: "both" }
      );
      anims.add(anim);
      anim.onfinish = () => {
        anims.delete(anim);
        busy.delete(line.key);
        later(() => launch(slot, index), rand(1200, 3800));
      };
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(box);

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
    });
    io.observe(box);

    // let the preloader finish first, then start the slots one by one
    const slots: HTMLSpanElement[] = [];
    for (let i = 0; i < SLOTS; i++) {
      const el = document.createElement("span");
      el.className = "hero__meteor";
      box.appendChild(el);
      slots.push(el);
      later(() => launch(el, i), 900 + i * rand(500, 1100));
    }

    return () => {
      stopped = true;
      ro.disconnect();
      io.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
      anims.forEach((a) => a.cancel());
      slots.forEach((el) => el.remove());
    };
  }, []);

  return <div className={className} ref={boxRef} aria-hidden="true" />;
}