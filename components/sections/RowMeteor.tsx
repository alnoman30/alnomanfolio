"use client";

import { useEffect, useRef } from "react";

/*
  ROW METEOR
  One streak of light that runs left to right along a border line of the
  services list, same look as the hero meteors. It is placed inside a .svc
  row and sits exactly on its bottom border (or on the top border of the list
  with edge="top"), so it follows the line whatever the row height is.
*/

const SPEED_MIN = 70; // px per second (slowest)
const SPEED_MAX = 130; // px per second (fastest)
const LEN_MIN = 50; // px, shortest tail
const LEN_MAX = 90; // px, longest tail
const PAUSE_MIN = 700; // ms between two runs on the same line
const PAUSE_MAX = 3200;

const rand = (min: number, max: number) => min + Math.random() * (max - min);

export default function RowMeteor({ edge = "bottom" }: { edge?: "top" | "bottom" }) {
  const lineRef = useRef<HTMLSpanElement>(null);
  const meteorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const line = lineRef.current;
    const meteor = meteorRef.current;
    if (!line || !meteor) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer = 0;
    let anim: Animation | null = null;

    const launch = () => {
      const len = Math.round(rand(LEN_MIN, LEN_MAX));
      const width = line.clientWidth;
      meteor.style.setProperty("--len", len + "px");
      anim = meteor.animate(
        [
          { transform: `translate3d(${-len}px, 0, 0)`, opacity: 0 },
          { opacity: 1, offset: 0.08 },
          { opacity: 1, offset: 0.9 },
          { transform: `translate3d(${width}px, 0, 0)`, opacity: 0 },
        ],
        { duration: ((width + len) / rand(SPEED_MIN, SPEED_MAX)) * 1000, easing: "linear" }
      );
      anim.onfinish = () => {
        timer = window.setTimeout(launch, rand(PAUSE_MIN, PAUSE_MAX));
      };
    };

    const stop = () => {
      window.clearTimeout(timer);
      if (anim) anim.cancel();
      anim = null;
    };

    // runs only while its line is on screen; random delay so rows never move in step
    const io = new IntersectionObserver(([entry]) => {
      stop();
      if (entry.isIntersecting) timer = window.setTimeout(launch, rand(100, line.clientWidth > 900 ? 4500 : 1500));
    });
    io.observe(line);

    return () => {
      io.disconnect();
      stop();
    };
  }, []);

  return (
    <span className={`svc__line svc__line--${edge}`} ref={lineRef} aria-hidden="true">
      <span className="hero__meteor hero__meteor--h" ref={meteorRef} />
    </span>
  );
}
