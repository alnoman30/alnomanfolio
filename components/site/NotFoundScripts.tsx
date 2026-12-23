"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { initAnalytics } from "@/lib/site/analytics";
import { initCursor } from "@/lib/site/cursor";
import { initClickSound } from "@/lib/site/click-sound";
import { initNotFound } from "@/lib/site/not-found";
import { initTextRoll } from "@/lib/site/text-roll";

declare global {
  interface Window {
    lottie?: unknown;
    __404Booted?: boolean;
  }
}

/** Loads a classic script once (same file the old 404.html loaded). */
function loadScript(src: string): Promise<void> {
  return new Promise((resolve) => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = s.onerror = () => resolve();
    document.head.appendChild(s);
  });
}

/** Starts the 404 page behaviour once, in the same order as the old page. */
export default function NotFoundScripts() {
  useEffect(() => {
    if (window.__404Booted) return;
    window.__404Booted = true;
    window.gsap = gsap;
    initAnalytics();
    loadScript("/assets/js/vendor/lottie_light.min.js").then(() => {
      initNotFound();
      initCursor();
      initClickSound();
      initTextRoll();
    });
  }, []);
  return null;
}
