// @ts-nocheck
// Ported 1:1 from the original vanilla script (assets/js/talk-modal.js) so every animation and
// interaction behaves exactly as before. Type-checking is off for this file only; the
// behaviour is unchanged apart from the small Next.js notes marked "Next.js:".
/* ==========================================================================
   Let's talk · glass modal opened from the header "Let's talk" button
   Same behaviour as the music player: under the button on desktop,
   centred on phones; closes on outside click, the X button or Escape.
   ========================================================================== */
export function initTalkModal(): void {
  "use strict";

  var trigger = document.getElementById("talk-toggle");
  var root = document.getElementById("talk");
  if (!trigger || !root) return;

  var card = root.querySelector(".talk__card");
  var closeBtn = root.querySelector("[data-talk-close]");
  var isOpen = false;

  /* ---------- placement: under the button on desktop, centred on phones ---------- */
  var desktop = window.matchMedia("(min-width: 901px)");
  var nav = trigger.closest(".nav");

  // how far the header is currently slid up (it hides on scroll down)
  function navShift() {
    if (!nav) return 0;
    var t = getComputedStyle(nav).transform;
    if (!t || t === "none") return 0;
    try { return new DOMMatrixReadOnly(t).m42; } catch (err) { return 0; }
  }

  function place() {
    card.style.left = card.style.top = "";
    var r = trigger.getBoundingClientRect();
    var w = card.offsetWidth, h = card.offsetHeight, gap = 12, edge = 16;
    var top = 80; // same as the music player: 80px from the top
    var fits = desktop.matches && top + h <= window.innerHeight - edge;
    root.classList.toggle("is-anchored", fits);
    if (!fits) return;
    var left = r.right - w; // right edge lines up with the button
    left = Math.max(edge, Math.min(window.innerWidth - w - edge, left));
    card.style.left = left + "px";
    card.style.top = top + "px";
    card.style.setProperty("--origin-x", (r.left + r.width / 2 - left) + "px");
  }
  window.addEventListener("resize", function () { if (isOpen) place(); });

  /* ---------- open / close ---------- */
  function open() {
    if (isOpen) return;
    isOpen = true;
    root.removeAttribute("inert");
    root.setAttribute("aria-hidden", "false");
    place();
    root.classList.add("is-open");
    trigger.setAttribute("aria-expanded", "true");
    setTimeout(function () { card.focus({ preventScroll: true }); }, 60);
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    root.classList.remove("is-open");
    root.setAttribute("aria-hidden", "true");
    root.setAttribute("inert", "");
    trigger.setAttribute("aria-expanded", "false");
    if (root.contains(document.activeElement)) trigger.focus({ preventScroll: true });
  }

  trigger.addEventListener("click", function (e) {
    e.preventDefault();
    isOpen ? close() : open();
  });
  if (closeBtn) closeBtn.addEventListener("click", close);

  // close after choosing Gmail / Call / WhatsApp
  root.querySelectorAll(".talk__item").forEach(function (a) {
    a.addEventListener("click", function () { setTimeout(close, 150); });
  });

  // click anywhere outside the card closes it
  document.addEventListener("click", function (e) {
    if (!isOpen) return;
    if (card.contains(e.target) || trigger.contains(e.target)) return;
    close();
  });

  document.addEventListener("keydown", function (e) {
    if (isOpen && e.key === "Escape") { e.preventDefault(); close(); }
  });

  // let other scripts (e.g. chat popup) open it: window.openTalk()
  window.openTalk = open;
}
