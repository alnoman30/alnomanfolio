/* =========================================================================
   Howdy popup · opens by itself, 30 seconds after someone enters the site.
   - the 30 seconds run on from page to page, they do not start again
   - once per visit: after it has been shown it stays away until the
     browser tab is closed (sessionStorage)
   - it waits while the visitor is busy: menu, calendar, chat, an open photo,
     typing in a form, or another browser tab in front
   - closes with the button, a click outside or Escape
   Markup: components/site/HowdyPopup.tsx · Styles: styles/howdy-popup.css
   ========================================================================= */
import { onWindowLoad } from "./ready";

const DELAY_MS = 30000; // time on the site before it opens
const PRELOAD_MS = 6000; // the photo and the font are fetched this long before that
const SETTLE_MS = 1500; // the least time on a new page before it opens there
const RETRY_MS = 1000; // visitor is busy: look again after this
const CLOSE_MS = 320; // same as the closing transition in howdy-popup.css

const SINCE_KEY = "howdy-since";
const SEEN_KEY = "howdy-seen";

// storage can be switched off: then the popup simply counts per page
function read(key: string): string | null {
  try { return sessionStorage.getItem(key); } catch { return null; }
}
function write(key: string, value: string) {
  try { sessionStorage.setItem(key, value); } catch { /* storage is off */ }
}

/** Something else has the visitor's attention right now. */
function busy(): boolean {
  const doc = document.documentElement;
  const focus = document.activeElement;
  return document.hidden
    || doc.matches(".cover-on, .talk-open, .memo-open")
    || document.body.matches(".is-loading, .menu-open")
    || !!document.querySelector('.loader, dialog[open], .wchat[data-open="true"], .zg-open.is-active')
    || focus instanceof HTMLIFrameElement
    || !!focus?.matches("input, textarea, select, [contenteditable=true]");
}

export function initHowdyPopup(): void {
  const root = document.querySelector<HTMLElement>("#howdy");
  if (!root || root.dataset.ready || read(SEEN_KEY)) return;
  root.dataset.ready = "1";

  const doc = document.documentElement;
  const card = root.querySelector<HTMLElement>(".howdy__card")!;
  const photo = root.querySelector<HTMLImageElement>(".howdy__photo img")!;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  let isOpen = false;
  let before: HTMLElement | null = null; // had the focus before the popup opened

  /* ---------- when ---------- */
  const since = Number(read(SINCE_KEY)) || Date.now();
  write(SINCE_KEY, String(since));
  const left = Math.max(since + DELAY_MS - Date.now(), SETTLE_MS);

  let files: Promise<unknown> | null = null;
  function load() {
    if (files) return files;
    photo.src = photo.dataset.src || "";
    return (files = Promise.allSettled([photo.decode(), document.fonts?.load('1em "Bangers"')]));
  }
  onWindowLoad(() => window.setTimeout(load, Math.max(left - PRELOAD_MS, 0)));

  function tryOpen() {
    if (busy()) { window.setTimeout(tryOpen, RETRY_MS); return; }
    open();
  }
  window.setTimeout(() => {
    // slow connection: open anyway after 3 more seconds
    Promise.race([load(), new Promise((res) => window.setTimeout(res, 3000))]).then(tryOpen);
  }, left);

  /* ---------- open / close ---------- */
  function open() {
    if (isOpen) return;
    isOpen = true;
    write(SEEN_KEY, "1");
    before = document.activeElement as HTMLElement | null;
    root!.classList.add("is-shown");
    void card.offsetWidth; // start from the closed state
    root!.removeAttribute("inert");
    root!.setAttribute("aria-hidden", "false");
    root!.classList.add("is-open");
    doc.classList.add("howdy-open");
    window.__lenis?.stop();
    card.focus({ preventScroll: true });
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    root!.classList.remove("is-open");
    root!.setAttribute("aria-hidden", "true");
    root!.setAttribute("inert", "");
    window.__lenis?.start();
    if (before && before !== document.body) before.focus({ preventScroll: true });
    window.setTimeout(() => {
      root!.classList.remove("is-shown");
      doc.classList.remove("howdy-open");
    }, reduce.matches ? 0 : CLOSE_MS);
  }

  root.querySelectorAll("[data-howdy-close]").forEach((el) => el.addEventListener("click", close));

  // Escape closes, Tab stays inside. Capture: other dialogs listen for Escape as well
  document.addEventListener("keydown", (e) => {
    if (!isOpen) return;
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      close();
    } else if (e.key === "Tab") {
      const stops = Array.from(root.querySelectorAll<HTMLElement>("a[href], button"));
      const at = stops.indexOf(document.activeElement as HTMLElement);
      const next = at < 0 ? (e.shiftKey ? stops.length - 1 : 0) : (at + (e.shiftKey ? -1 : 1) + stops.length) % stops.length;
      e.preventDefault();
      stops[next].focus();
    }
  }, true);
}
