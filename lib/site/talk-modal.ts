/* =========================================================================
   Let's talk · opens from the header "Let's talk" button.
   - the button grows into a panel in the middle and shrinks back into it
   - the panel holds the Cal.com calendar (official inline embed)
   - Cal.com loads only when someone reaches for the button, so it never
     slows the page down
   - closes with the button, a click outside or Escape
   Booking link and colours: lib/cal.ts · Styles: styles/talk-modal.css
   ========================================================================= */
import { CAL_COLORS, CAL_LINK, CAL_NAMESPACE, CAL_ORIGIN } from "@/lib/cal";

const CLOSE_MS = 640; // same as the panel transition in talk-modal.css
const GIVE_UP_MS = 15000; // still no calendar: offer the direct link

type CalApi = ((...args: unknown[]) => void) & { q?: unknown[] };
type CalGlobal = CalApi & { loaded?: boolean; ns?: Record<string, CalApi>; config?: Record<string, unknown> };
type CalEvent = CustomEvent<{ type: string; data: { iframeHeight?: number } }>;

declare global {
  interface Window {
    Cal?: CalGlobal;
    openTalk?: () => void;
  }
}

/** Cal.com's own loader snippet: queues calls until embed.js has arrived. */
function loadCal(onError: () => void): CalApi {
  const push = (api: CalApi, args: unknown[]) => { (api.q = api.q || []).push(args); };
  if (!window.Cal) {
    const cal: CalGlobal = (...args: unknown[]) => {
      if (!cal.loaded) {
        cal.loaded = true;
        cal.ns = {};
        cal.q = cal.q || [];
        const s = document.createElement("script");
        s.src = `${CAL_ORIGIN}/embed/embed.js`;
        s.onerror = onError;
        document.head.appendChild(s);
      }
      if (args[0] === "init" && typeof args[1] === "string") {
        const name = args[1];
        const api: CalApi = (...a: unknown[]) => push(api, a);
        cal.ns![name] = cal.ns![name] || api;
        push(cal.ns![name], args);
        push(cal, ["initNamespace", name]);
        return;
      }
      push(cal, args);
    };
    window.Cal = cal;
  }
  window.Cal("init", CAL_NAMESPACE, { origin: CAL_ORIGIN });
  window.Cal.config = { ...window.Cal.config, forwardQueryParams: true }; // utm tags reach the booking
  return (...args) => window.Cal!.ns![CAL_NAMESPACE](...args);
}

export function initTalkModal(): void {
  const trigger = document.querySelector<HTMLButtonElement>("#talk-toggle");
  const root = document.querySelector<HTMLElement>("#talk");
  if (!trigger || !root || root.dataset.ready) return;
  root.dataset.ready = "1";

  const doc = document.documentElement;
  const wrap = root.querySelector<HTMLElement>(".talk__wrap")!;
  const panel = root.querySelector<HTMLElement>(".talk__panel")!;
  const screen = root.querySelector<HTMLElement>(".talk__screen")!;
  const closeBtn = root.querySelector<HTMLButtonElement>(".talk__close")!;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  let isOpen = false;
  let closeTimer = 0;

  /* ---------- the calendar ---------- */
  let asked = false; // Cal.com has been asked for
  let ready = false;
  let height = 0;

  function fail() {
    if (!ready) root!.classList.add("is-failed");
  }
  function fit() {
    if (ready && height) screen.style.setProperty("--cal-h", `${height}px`);
  }

  function loadCalendar() {
    if (asked) return;
    asked = true;
    const cal = loadCal(fail);
    cal("inline", {
      elementOrSelector: "#talk-cal",
      calLink: CAL_LINK,
      config: { layout: "month_view", useSlotsViewOnSmallScreen: "true", theme: "dark" },
    });
    cal("ui", {
      theme: "dark",
      hideEventTypeDetails: false,
      layout: "month_view",
      cssVarsPerTheme: { light: CAL_COLORS, dark: CAL_COLORS },
    });
    // the panel is as tall as the step that is showing (calendar, form, confirmation)
    cal("on", {
      action: "__dimensionChanged",
      callback: (e: CalEvent) => { height = e.detail.data.iframeHeight || height; fit(); },
    });
    cal("on", {
      action: "linkReady",
      callback: () => {
        ready = true;
        root!.classList.remove("is-failed");
        root!.classList.add("is-ready");
        fit();
      },
    });
    cal("on", { action: "linkFailed", callback: fail });
  }
  ["pointerenter", "pointerdown", "focus"].forEach((ev) => trigger.addEventListener(ev, loadCalendar, { once: true }));

  /* ---------- open / close ---------- */
  // where the header button is, measured from the middle of the panel
  function startFromButton() {
    const a = trigger!.getBoundingClientRect();
    const b = wrap.getBoundingClientRect(); // the wrap never moves, only the panel inside it does
    const seen = a.width > 0; // phones have no button in the header: grow from the middle
    panel.style.setProperty("--from-x", seen ? `${a.left + a.width / 2 - (b.left + b.width / 2)}px` : "0px");
    panel.style.setProperty("--from-y", seen ? `${a.top + a.height / 2 - (b.top + b.height / 2)}px` : "0px");
    panel.style.setProperty("--from-w", `${(seen ? a.width : 120) / 2}px`);
    panel.style.setProperty("--from-h", `${(seen ? a.height : 44) / 2}px`);
  }

  function open() {
    if (isOpen) return;
    isOpen = true;
    window.clearTimeout(closeTimer);
    loadCalendar();
    if (!ready) window.setTimeout(fail, GIVE_UP_MS);
    // put the panel over the button first, without a transition (see memoji-dialog.ts)
    if (!root!.classList.contains("is-shown")) {
      panel.style.transition = "none";
      startFromButton();
      root!.classList.add("is-shown");
      void panel.offsetWidth;
      panel.style.transition = "";
    }
    root!.removeAttribute("inert");
    root!.setAttribute("aria-hidden", "false");
    trigger!.setAttribute("aria-expanded", "true");
    root!.classList.add("is-open");
    doc.classList.add("talk-open");
    window.__lenis?.stop();
    window.setTimeout(() => { if (isOpen) panel.focus({ preventScroll: true }); }, 60);
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    startFromButton();
    root!.classList.remove("is-open");
    root!.setAttribute("aria-hidden", "true");
    root!.setAttribute("inert", "");
    trigger!.setAttribute("aria-expanded", "false");
    if (!document.body.classList.contains("menu-open")) window.__lenis?.start();
    trigger!.focus({ preventScroll: true });
    closeTimer = window.setTimeout(() => {
      root!.classList.remove("is-shown");
      doc.classList.remove("talk-open");
    }, reduce.matches ? 0 : CLOSE_MS);
  }

  trigger.addEventListener("click", open);
  root.querySelectorAll("[data-talk-close]").forEach((el) => el.addEventListener("click", close));

  // Capture + stopPropagation: the full-screen menu also listens for Escape
  document.addEventListener("keydown", (e) => {
    if (!isOpen || e.key !== "Escape") return;
    e.preventDefault();
    e.stopPropagation();
    close();
  }, true);

  // Tab stays inside. The calendar is another site's page, so its keys never reach us:
  // the two empty stops at the ends of the dialog send the focus round instead.
  root.querySelector("[data-talk-edge=start]")!.addEventListener("focus", () => closeBtn.focus());
  root.querySelector("[data-talk-edge=end]")!.addEventListener("focus", () => {
    const frame = root.querySelector<HTMLIFrameElement>(".talk__cal iframe");
    (frame || closeBtn).focus();
  });

  // let other scripts open it: window.openTalk()
  window.openTalk = open;
}
