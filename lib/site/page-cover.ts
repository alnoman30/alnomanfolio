/* ==========================================================================
   PAGE TRANSITION
   1. Leaving: a click on a link to another page of this site draws the menu panel's
      grid (menu-grid.ts) over the page, then the browser goes there. Nothing of the
      new page is shown yet.
   2. Arriving: the new page is already under the finished grid at its first paint
      (SiteShell.tsx, styles/page-cover.css). It is put in its finished state there
      (main.ts), and then the grid is undrawn, the same way the menu closes: every
      cell that empties uncovers the piece of the page behind it.

   With reduced motion, or when the scripts do not run, links are plain links.
   ========================================================================== */
import { gsap } from "gsap";
import { cleanPath, pageOf } from "@/lib/pages";
import { createMenuGrid, type MenuGrid } from "./menu-grid";

const COVER_SPEED = 1.6; // 1 = as fast as the menu opens
const UNCOVER_SPEED = 1.3; // a little slower: this is the part that shows the page
const HEADER_AT = 0.5; // the links in the header come back when the grid has passed them

let root: HTMLElement; // <html>; set on init, this file is also read on the server
let cover: HTMLElement | null = null;
let grid: MenuGrid | null = null;
const at = { t: 0 };
let running: gsap.core.Timeline | null = null;
let leaving = false;

const draw = () => {
  grid?.draw(at.t);
  grid?.markHeader("cover"); // the sheet is light: the header on it turns dark, piece by piece
};

/** Takes the grid away and uncovers the page with it. Call it when the page behind is ready to be seen. */
export function uncover(): void {
  if (!cover || !grid || !root.classList.contains("cover-on")) return;
  running?.kill();
  const g = grid;
  at.t = g.duration;
  g.measure();
  draw();
  root.classList.add("cover-live"); // the canvas has taken over from the plain CSS grid

  const time = g.duration / UNCOVER_SPEED;
  running = gsap.timeline({ onComplete: () => root.classList.remove("cover-on", "cover-live", "is-covered") })
    .to(at, { t: 0, duration: time, ease: "none", onUpdate: draw }, 0)
    .call(() => root.classList.remove("is-covered"), undefined, time * HEADER_AT);
}

function leave(url: URL) {
  if (leaving || !cover || !grid) return;
  leaving = true;
  const g = grid;
  running?.kill();
  at.t = 0;
  root.classList.add("cover-on", "cover-live", "is-covered");
  window.__lenis?.stop();
  g.measure();

  running = gsap.timeline({
    onComplete: () => {
      try { sessionStorage.setItem("page-cover", String(Date.now())); } catch { /* storage is off: the home page plays its preloader */ }
      window.location.href = url.href;
    },
  }).to(at, { t: g.duration, duration: g.duration / COVER_SPEED, ease: "none", onUpdate: draw }, 0);
}

/** The page behind a click, or null when the browser should handle it itself. */
function pageLink(e: MouseEvent): URL | null {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
  const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>("a[href]");
  if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return null;
  const url = new URL(a.href, window.location.href);
  if (url.origin !== window.location.origin || !pageOf(url.pathname) && !/^\/tools\/[^.]+$/.test(url.pathname)) return null;
  return url;
}

export function initPageCover(animate: boolean): void {
  root = document.documentElement;
  cover = document.getElementById("page-cover");
  const canvas = cover?.querySelector<HTMLCanvasElement>(".cover__grid");
  if (!cover || !canvas) return;
  if (animate) grid = createMenuGrid(cover, canvas, { cells: "page", maxDpr: 1.5 });

  document.addEventListener("click", (e) => {
    const url = pageLink(e);
    if (!url) return;
    if (cleanPath(url.pathname) === cleanPath(window.location.pathname)) {
      if (url.hash) return; // a section of this page: main.ts scrolls there
      e.preventDefault(); // already here: close the menu and go to the top
      window.dispatchEvent(new CustomEvent("menu:close"));
      if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.2 });
      else window.scrollTo({ top: 0 });
      return;
    }
    if (!animate) return;
    e.preventDefault();
    leave(url);
  });

  window.addEventListener("resize", () => { if (root.classList.contains("cover-live")) grid?.measure(); });

  // Back button: the browser may bring the page back from memory, still under the grid
  window.addEventListener("pageshow", (e) => {
    if (!e.persisted || !leaving) return;
    leaving = false;
    try { sessionStorage.removeItem("page-cover"); } catch { /* nothing stored */ }
    window.dispatchEvent(new CustomEvent("menu:close", { detail: "now" }));
    window.__lenis?.start();
    uncover();
  });
}
