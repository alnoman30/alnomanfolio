/* =========================================================================
   Memoji dialog · opens from the memoji in the header.
   - the circle grows out of the header memoji and shrinks back into it
   - the face leans towards the pointer
   - every tap shows the next memoji, with its own line and a small burst
   - closes with the button, a click outside or Escape
   Faces and lines: lib/memojis.ts · Styles: styles/memoji-dialog.css
   ========================================================================= */
import { MEMOJIS } from "@/lib/memojis";
import { onWindowLoad } from "./ready";

const CLOSE_MS = 620; // same as the orb transition in memoji-dialog.css

export function initMemojiDialog(): void {
  const trigger = document.querySelector<HTMLButtonElement>("#memoji-open");
  const root = document.querySelector<HTMLElement>("#memoji-dialog");
  if (!trigger || !root || root.dataset.ready) return;
  root.dataset.ready = "1";

  const doc = document.documentElement;
  const orb = root.querySelector<HTMLElement>(".memo__orb")!;
  const stage = root.querySelector<HTMLButtonElement>(".memo__stage")!;
  const burst = root.querySelector<HTMLElement>(".memo__burst")!;
  const bubble = root.querySelector<HTMLElement>(".memo__bubble")!;
  const line = root.querySelector<HTMLElement>("[data-memo-line]")!;
  const closeBtn = root.querySelector<HTMLButtonElement>(".memo__close")!;
  const faces = Array.from(root.querySelectorAll<HTMLImageElement>(".memo__face"));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  let isOpen = false;
  let taps = 0; // 0 = the first face, saying its first line
  let closeTimer = 0;
  let leaning = false; // the lean loop is running

  /* ---------- pictures ---------- */
  function load(img: HTMLImageElement) {
    if (img.getAttribute("src")) return;
    img.addEventListener("load", () => img.classList.add("is-loaded"), { once: true });
    img.src = img.dataset.src || "";
  }
  const loadAll = () => faces.forEach(load);
  ["pointerenter", "pointerdown", "focus"].forEach((ev) => trigger.addEventListener(ev, loadAll, { once: true }));
  // the first face is ready before anyone clicks, without slowing the page load
  onWindowLoad(() => window.setTimeout(() => load(faces[0]), 2500));

  function show(n: number) {
    const i = n % MEMOJIS.length;
    const lines = MEMOJIS[i].lines;
    faces.forEach((f, k) => f.classList.toggle("is-on", k === i));
    line.textContent = lines[Math.floor(n / MEMOJIS.length) % lines.length];
  }

  /* ---------- open / close ---------- */
  // where the header memoji is, measured from the middle of the screen
  function startFromHeader() {
    const a = trigger!.getBoundingClientRect();
    orb.style.setProperty("--from-x", `${a.left + a.width / 2 - root!.clientWidth / 2}px`);
    orb.style.setProperty("--from-y", `${a.top + a.height / 2 - root!.clientHeight / 2}px`);
    orb.style.setProperty("--from-s", (a.width / orb.offsetWidth).toFixed(4));
  }

  function open() {
    if (isOpen) return;
    isOpen = true;
    window.clearTimeout(closeTimer);
    loadAll();
    taps = 0;
    show(0);
    // put the circle over the header memoji first. No transition for this step: it would
    // start sliding there from the middle, and the opening would begin from the wrong place
    if (!root!.classList.contains("is-shown")) {
      orb.style.transition = "none";
      root!.classList.add("is-shown");
      startFromHeader();
      void orb.offsetWidth;
      orb.style.transition = "";
    }
    root!.removeAttribute("inert");
    root!.setAttribute("aria-hidden", "false");
    trigger!.setAttribute("aria-expanded", "true");
    root!.classList.add("is-open");
    doc.classList.add("memo-open");
    window.__lenis?.stop();
    window.setTimeout(() => { if (isOpen) stage.focus({ preventScroll: true }); }, 60);
    if (!leaning) lean();
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    rest();
    startFromHeader();
    show(0); // back to the face that lives in the header
    root!.classList.remove("is-open");
    root!.setAttribute("aria-hidden", "true");
    root!.setAttribute("inert", "");
    trigger!.setAttribute("aria-expanded", "false");
    if (!document.body.classList.contains("menu-open")) window.__lenis?.start();
    trigger!.focus({ preventScroll: true });
    closeTimer = window.setTimeout(() => {
      root!.classList.remove("is-shown");
      doc.classList.remove("memo-open");
    }, reduce.matches ? 0 : CLOSE_MS);
  }

  trigger.addEventListener("click", open);
  root.querySelectorAll("[data-memo-close]").forEach((el) => el.addEventListener("click", close));

  /* keyboard: Escape closes, Tab stays inside, scroll keys do nothing.
     Capture + stopPropagation: the full-screen menu also listens for Escape. */
  document.addEventListener("keydown", (e) => {
    if (!isOpen) return;
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      close();
    } else if (e.key === "Tab") {
      e.preventDefault();
      (document.activeElement === stage ? closeBtn : stage).focus();
    } else if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"].includes(e.key)) {
      e.preventDefault();
    }
  }, true);

  /* ---------- lean towards the pointer ---------- */
  const aim = { x: 0, y: 0 };
  const now = { x: 0, y: 0 };
  root.addEventListener("pointermove", (e) => {
    const size = orb.offsetWidth || 1;
    const clamp = (v: number) => Math.max(-1, Math.min(1, v));
    aim.x = clamp((e.clientX - root.clientWidth / 2) / size);
    aim.y = clamp((e.clientY - root.clientHeight / 2) / size);
  }, { passive: true });
  // fingers lift off, mice leave the window: look straight ahead again
  function rest() { aim.x = aim.y = 0; }
  root.addEventListener("pointerleave", rest);
  root.addEventListener("pointercancel", rest);
  root.addEventListener("pointerup", (e) => { if (e.pointerType !== "mouse") rest(); });

  function lean() {
    if (reduce.matches) return;
    leaning = true;
    now.x += (aim.x - now.x) * 0.12;
    now.y += (aim.y - now.y) * 0.12;
    orb.style.setProperty("--lx", now.x.toFixed(4));
    orb.style.setProperty("--ly", now.y.toFixed(4));
    if (root!.classList.contains("is-shown")) requestAnimationFrame(lean);
    else { leaning = false; now.x = now.y = 0; }
  }

  /* ---------- tap: next memoji ---------- */
  stage.addEventListener("click", (e) => {
    if (!isOpen) return;
    taps += 1;
    show(taps);
    if (reduce.matches) return;

    // jelly squash on the face, pop on the bubble
    faces.forEach((f) => f.animate(
      [{ scale: "1" }, { scale: "1.07 .91", offset: 0.22 }, { scale: ".965 1.05", offset: 0.52 }, { scale: "1.012 .99", offset: 0.78 }, { scale: "1" }],
      { duration: 560, easing: "ease-out" },
    ));
    bubble.animate([{ scale: ".8" }, { scale: "1.05", offset: 0.6 }, { scale: "1" }], { duration: 380, easing: "ease-out" });

    // ice chips fly out from the pointer (from the middle when tapped with the keyboard)
    const box = orb.getBoundingClientRect();
    const byKey = e.detail === 0;
    const x = byKey ? box.width / 2 : e.clientX - box.left;
    const y = byKey ? box.height / 2 : e.clientY - box.top;
    const count = burst.childElementCount > 36 ? 0 : 12; // very fast tapping: let the old ones finish first
    for (let k = 0; k < count; k++) {
      const chip = document.createElement("i");
      if (k % 2) chip.className = "is-star";
      chip.style.left = `${x}px`;
      chip.style.top = `${y}px`;
      burst.appendChild(chip);
      const angle = ((k + Math.random() * 0.7) / count) * Math.PI * 2;
      const far = box.width * (0.16 + Math.random() * 0.16);
      const to = `translate(${Math.cos(angle) * far}px, ${Math.sin(angle) * far}px) rotate(${120 + Math.random() * 120}deg) scale(.2)`;
      chip.animate([{ transform: "none", opacity: 1 }, { transform: to, opacity: 0 }], {
        duration: 620 + Math.random() * 280,
        easing: "cubic-bezier(.16, .84, .3, 1)",
        fill: "forwards",
      }).onfinish = () => chip.remove();
    }
  });
}
