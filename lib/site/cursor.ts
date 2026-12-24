// @ts-nocheck
// Ported 1:1 from the original vanilla script (assets/js/cursor.js) so every animation and
// interaction behaves exactly as before. Type-checking is off for this file only; the
// behaviour is unchanged apart from the small Next.js notes marked "Next.js:".
/* ==========================================================================
   LIQUID CURSOR
   A small dot that follows the pointer closely, plus a soft white blob that
   trails behind it and stretches in the direction of movement (it squashes
   back into a circle when the pointer stops). Uses mix-blend-mode: difference,
   so it inverts whatever is underneath it.

   States
   - default ............ 30px blob + 8px dot
   - links / buttons .... blob grows to 64px
   - [data-cursor="Txt"]  blob grows to 96px and shows the label, dot hides
   - text fields ........ custom cursor hides, the normal text cursor shows

   Markup (already on every page):
   <div class="cursor" aria-hidden="true">
     <div class="cursor__dot"></div>
     <div class="cursor__ring"><span class="cursor__label"></span></div>
   </div>

   Only runs on devices with a real mouse (fine pointer + hover).
   No dependencies.
   ========================================================================== */
export function initCursor(): void {
  "use strict";

  var fine = window.matchMedia("(hover: hover) and (pointer: fine)");
  if (!fine.matches) return;

  var root = document.documentElement;
  var cur = document.querySelector(".cursor");
  if (!cur) return;
  var dot = cur.querySelector(".cursor__dot");
  var blob = cur.querySelector(".cursor__ring");
  var label = cur.querySelector(".cursor__label");
  if (!dot || !blob || !label) return;

  var reduceMQ = window.matchMedia("(prefers-reduced-motion: reduce)");

  var SIZE = { base: 30, hover: 64, view: 96, tool: 38 }; // tool: the small buttons inside a tool (.tw) must stay readable
  var HOVER_SEL = "a, button, summary, label, [role=button], .pill";
  var FIELD_SEL = "input:not([type=button]):not([type=submit]):not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]), textarea, select, [contenteditable=true]";

  var mouse = { x: innerWidth / 2, y: innerHeight / 2 };
  var dotPos = { x: mouse.x, y: mouse.y };
  var blobPos = { x: mouse.x, y: mouse.y };
  var size = SIZE.base;
  var visible = false;   // pointer is inside the window
  var hidden = false;    // over a text field
  var running = false;
  var rafId = 0;

  root.classList.add("has-cursor");

  // A modal <dialog> (quick look) opens in the browser's "top layer", which sits
  // above every z-index on the page, so the cursor ended up hidden behind it.
  // Making the cursor a manual popover puts it in the top layer too; re-showing
  // it after a dialog opens moves it back to the very top.
  var canTop = typeof cur.showPopover === "function";
  function raise() {
    if (!canTop) return;
    try {
      if (cur.matches(":popover-open")) cur.hidePopover();
      cur.showPopover();
    } catch (err) { /* ignore */ }
  }
  if (canTop) {
    cur.setAttribute("popover", "manual");
    root.classList.add("cursor-top");
    raise();
    new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        var t = list[i].target;
        if (t.tagName === "DIALOG" && t.open) { raise(); return; }
      }
    }).observe(document.body, { attributes: true, attributeFilter: ["open"], subtree: true });
  }

  function setState(target) {
    var field = target && target.closest ? target.closest(FIELD_SEL) : null;
    var view = !field && target && target.closest ? target.closest("[data-cursor]") : null;
    var hover = !field && !view && target && target.closest ? target.closest(HOVER_SEL) : null;

    hidden = !!field;
    cur.classList.toggle("is-field", hidden);
    cur.classList.toggle("is-view", !!view);
    cur.classList.toggle("is-hover", !!hover);

    if (view) label.textContent = view.getAttribute("data-cursor") || "";
    size = view ? SIZE.view : hover ? (hover.closest(".tw") ? SIZE.tool : SIZE.hover) : SIZE.base;
    blob.style.width = blob.style.height = size + "px";
    wake();
  }

  function show() {
    cur.classList.toggle("is-visible", visible);
  }

  function tick() {
    var reduce = reduceMQ.matches;
    var dotEase = reduce ? 1 : 0.4;
    var blobEase = reduce ? 1 : 0.16;

    var ddx = mouse.x - dotPos.x, ddy = mouse.y - dotPos.y;
    var bdx = mouse.x - blobPos.x, bdy = mouse.y - blobPos.y;

    dotPos.x += ddx * dotEase;
    dotPos.y += ddy * dotEase;
    blobPos.x += bdx * blobEase;
    blobPos.y += bdy * blobEase;

    // stretch: the further the blob lags behind, the more it stretches.
    // Bigger blobs stretch less so labels stay readable.
    var dist = reduce ? 0 : Math.hypot(bdx, bdy);
    var s = Math.min(dist / 200, 0.35) * (SIZE.base / size);
    var angle = Math.atan2(bdy, bdx);
    var sx = 1 + s, sy = 1 - s * 0.6;

    dot.style.transform = "translate3d(" + dotPos.x + "px," + dotPos.y + "px,0) translate(-50%,-50%)";
    blob.style.transform = "translate3d(" + blobPos.x + "px," + blobPos.y + "px,0) translate(-50%,-50%) rotate(" + angle + "rad) scale(" + sx + "," + sy + ")";
    // keep the label upright and un-stretched
    label.style.transform = cur.classList.contains("is-view")
      ? "rotate(" + -angle + "rad) scale(" + 1 / sx + "," + 1 / sy + ")" // applied inside the rotated blob
      : "";

    // stop the loop when everything has caught up (saves battery)
    if (Math.hypot(ddx, ddy) < 0.05 && Math.hypot(bdx, bdy) < 0.05) {
      running = false;
      return;
    }
    rafId = requestAnimationFrame(tick);
  }

  function wake() {
    if (running) return;
    running = true;
    rafId = requestAnimationFrame(tick);
  }

  window.addEventListener("pointermove", function (e) {
    if (e.pointerType && e.pointerType !== "mouse") return;
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    if (!visible) {
      // first move: jump straight to the pointer instead of flying in
      visible = true;
      dotPos.x = blobPos.x = mouse.x;
      dotPos.y = blobPos.y = mouse.y;
      show();
    }
    wake();
  }, { passive: true });

  document.addEventListener("pointerover", function (e) { setState(e.target); });
  document.addEventListener("pointerout", function (e) { if (!e.relatedTarget) setState(null); });
  // content can change under a still pointer after a click (menus, gallery)
  document.addEventListener("click", function (e) { setState(e.target); });

  root.addEventListener("mouseleave", function () { visible = false; show(); });
  root.addEventListener("mouseenter", function () { visible = true; show(); });
  window.addEventListener("blur", function () { visible = false; show(); });

  setState(null);
}
