// @ts-nocheck
// Ported 1:1 from the original vanilla script (assets/js/gallery-wheel.js) so every animation and
// interaction behaves exactly as before. Type-checking is off for this file only; the
// behaviour is unchanged apart from the small Next.js notes marked "Next.js:".
/* =========================================================================
   Off screen gallery · photo wheel
   - 12 cards stand on the rim of a big wheel, 30 degrees apart. Only the top
     of the wheel is visible, so they look like a fan.
   - Scrolling past the section turns the wheel; dragging or swiping sideways
     spins it, with a soft throw. Left alone it drifts very slowly.
   - A card is refilled with the next photo/video while it is hidden at the
     bottom, so every item in the list comes round, in order.
   - Click a card: it straightens up and flies to the left half of the screen,
     with its number and the Instagram link on the right. Videos open with
     sound. Esc / click to close.
   - Videos only play while they can be seen.
   - Reduced motion: the wheel only moves when it is dragged.
   Needs gsap. Without it the source list stays a simple strip (see CSS).
   ========================================================================= */
import { gsap as gsapModule } from "gsap";

export function initGalleryWheel(): void {
  if (!window.gsap) window.gsap = gsapModule;
  "use strict";

  /* ---------- settings ---------- */
  var SLOTS = 12;            // cards on the wheel
  var SCROLL_TURN = 80;      // degrees turned while the section crosses the screen
  var DRIFT = 1.6;           // idle turning, degrees per second (0 = off)
  var VISIBLE = 88;          // cards within this angle of the top can be seen

  var sec = document.querySelector("[data-zwheel]");
  if (!sec || typeof window.gsap === "undefined") return;
  var gsap = window.gsap;
  var vp = sec.querySelector(".zg__viewport");
  var list = sec.querySelector(".zg__canvas");
  var open = sec.querySelector(".zg-open");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var STEP = 360 / SLOTS;

  /* ---------- source list → data ---------- */
  var sources = Array.prototype.slice.call(list.querySelectorAll("img, video")).map(function (el) {
    var isVideo = el.tagName === "VIDEO";
    return {
      video: isVideo,
      src: el.getAttribute("src"),
      poster: isVideo ? el.getAttribute("data-poster") : null,
      alt: (isVideo ? el.getAttribute("aria-label") : el.getAttribute("alt")) || ""
    };
  }).filter(function (s) { return s.src; });
  if (!sources.length) return;

  /* ---------- build the wheel ---------- */
  var wheel = document.createElement("div");
  wheel.className = "zg__wheel";
  var slots = [];
  for (var k = 0; k < SLOTS; k++) {
    var slot = document.createElement("div");
    slot.className = "zg__slot";
    slot.style.setProperty("--a", k * STEP + "deg");
    var card = document.createElement("div");
    card.className = "zg__card";
    card.setAttribute("role", "button");
    slot.appendChild(card);
    wheel.appendChild(slot);
    slots.push({ el: slot, card: card, k: k, v: null, src: null, media: null, shown: null });
  }

  var started = false;
  function start() {                       // photos are requested only when the section is near
    if (started) return;
    started = true;
    list.remove();
    vp.appendChild(wheel);
    vp.classList.add("is-ready");
    render();
  }

  /* ---------- fill a card ---------- */
  function mod(a, b) { return ((a % b) + b) % b; }
  function fill(s) {
    var src = sources[mod(-s.v, sources.length)];   // scrolling down brings them in list order
    if (s.src === src) return;
    if (s.media && s.src.video) s.media.pause();
    s.src = src;
    s.card.textContent = "";
    var m;
    if (src.video) {
      m = document.createElement("video");
      m.muted = true; m.loop = true; m.playsInline = true; m.preload = "none";
      m.setAttribute("muted", ""); m.setAttribute("playsinline", "");
      if (src.poster) m.poster = src.poster;
    } else {
      m = document.createElement("img");
      m.alt = ""; m.decoding = "async"; m.draggable = false;
      m.onerror = function () { drop(src); };
    }
    m.src = src.src;
    s.media = m;
    s.shown = null;
    s.card.appendChild(m);
    s.card.setAttribute("aria-label", "Open: " + src.alt);
    s.card.setAttribute("data-cursor", src.video ? "Play" : "Open");
  }
  function drop(src) {                     // broken file: leave it out of the wheel
    var i = sources.indexOf(src);
    if (i < 0) return;
    sources.splice(i, 1);
    if (!sources.length) { sec.hidden = true; return; }
    slots.forEach(fill);
  }
  function play(m) { var p = m.play(); if (p && p.catch) p.catch(function () {}); }

  /* ---------- turning ----------
     angle = scroll part (eased) + everything added by drag, throw and drift */
  var inView = false, isOpen = false, hover = false;
  var scrollA = null, extra = 0, angle = 0, speed = 0, idleUntil = 0;

  function scrollTarget() {
    if (reduce) return SCROLL_TURN / 2;
    var r = vp.getBoundingClientRect();
    var p = (window.innerHeight - r.top) / (window.innerHeight + r.height);
    return Math.min(1, Math.max(0, p)) * SCROLL_TURN;
  }

  function render() {
    if (scrollA === null) scrollA = scrollTarget();
    angle = scrollA + extra;
    wheel.style.transform = "rotate(" + angle.toFixed(3) + "deg)";
    slots.forEach(function (s) {
      var a = s.k * STEP + angle;
      var turn = Math.round(a / 360);
      a -= turn * 360;                     // -180..180, 0 = top of the wheel
      s.a = a;
      var v = s.k - SLOTS * turn;
      if (v !== s.v) { s.v = v; fill(s); }
      var z = String(1 + Math.round((a + 180) / STEP));   // right-hand card overlaps its left neighbour
      if (s.z !== z) { s.z = z; s.el.style.zIndex = z; }
      var shown = inView && !isOpen && Math.abs(a) < VISIBLE;
      if (shown !== s.shown) {
        s.shown = shown;
        if (Math.abs(a) < VISIBLE) s.card.tabIndex = 0; else s.card.removeAttribute("tabindex");
        if (s.src.video) { if (shown) play(s.media); else s.media.pause(); }
      }
    });
  }

  gsap.ticker.add(function (time, deltaMs) {
    if (!started || !inView || isOpen) return;
    var dt = Math.min(0.05, deltaMs / 1000);
    scrollA += (scrollTarget() - scrollA) * (1 - Math.exp(-dt * 2));
    if (!drag) {
      if (Math.abs(speed) > 0.5) { extra += speed * dt; speed *= Math.exp(-dt * 2.4); idleUntil = performance.now() + 900; }
      else {
        speed = 0;
        if (!reduce && !hover && performance.now() > idleUntil) extra += DRIFT * dt;
      }
    }
    render();
  });

  /* ---------- drag / swipe ---------- */
  var drag = null, moved = false;
  function degPerPx() { return 180 / Math.PI / (slots[0].el.offsetHeight * 1.5); }
  vp.addEventListener("pointerdown", function (e) {
    if (!started || isOpen || drag || (e.pointerType === "mouse" && e.button !== 0)) return;
    drag = { id: e.pointerId, x0: e.clientX, x: e.clientX, t: e.timeStamp };
    moved = false; speed = 0;
  });
  window.addEventListener("pointermove", function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    if (!moved) {
      if (Math.abs(e.clientX - drag.x0) < 6) return;
      moved = true;
      document.body.classList.add("zg-dragging");
      drag.x = e.clientX; drag.t = e.timeStamp;
      return;
    }
    var d = (e.clientX - drag.x) * degPerPx(), dt = Math.max(1, e.timeStamp - drag.t) / 1000;
    extra += d;
    speed = speed * 0.6 + (d / dt) * 0.4;
    drag.x = e.clientX; drag.t = e.timeStamp;
  });
  function endDrag(e) {
    if (!drag || e.pointerId !== drag.id) return;
    if (e.timeStamp - drag.t > 90 || reduce) speed = 0;   // held still before letting go: no throw
    speed = Math.max(-160, Math.min(160, speed));
    drag = null;
    idleUntil = performance.now() + 1200;
    document.body.classList.remove("zg-dragging");
  }
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);
  vp.addEventListener("pointerover", function (e) { hover = e.pointerType === "mouse" && !!e.target.closest(".zg__card"); });
  vp.addEventListener("pointerleave", function () { hover = false; });

  function slotOf(el) {
    var c = el.closest && el.closest(".zg__card");
    return c ? slots.filter(function (s) { return s.card === c; })[0] : null;
  }
  vp.addEventListener("click", function (e) {
    if (moved) { moved = false; return; }
    var s = slotOf(e.target);
    if (s) openCard(s);
  });
  vp.addEventListener("keydown", function (e) {
    var s = slotOf(e.target);
    if (s && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openCard(s); }
  });
  vp.addEventListener("focusin", function (e) { if (e.target.matches(":focus-visible")) idleUntil = Infinity; });
  vp.addEventListener("focusout", function () { idleUntil = performance.now() + 1200; });

  /* ---------- only work near / on screen ---------- */
  if ("IntersectionObserver" in window) {
    var near = new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) { near.disconnect(); start(); }
    }, { rootMargin: "900px 0px" });
    near.observe(vp);
    new IntersectionObserver(function (en) {
      inView = en[en.length - 1].isIntersecting;
      if (started) render();
    }).observe(vp);
  } else { inView = true; start(); }

  /* ---------- open a photo / video (split screen) ---------- */
  document.body.appendChild(open);          // fixed layer must sit outside any transformed parent
  var numEl = open.querySelector(".zg-open__num span");
  var texts = [numEl, open.querySelector(".zg-open__title a"), open.querySelector(".zg-open__meta a")];
  var targetEl = open.querySelector(".zg-open__target");
  var closeBtn = open.querySelector(".zg-open__close");
  var fly = null, current = null;

  function poseOf(s) {                       // where the tilted card is, as an upright box + rotation
    var r = s.el.getBoundingClientRect(), w = s.el.offsetWidth, h = s.el.offsetHeight;
    return { left: r.left + (r.width - w) / 2, top: r.top + (r.height - h) / 2, width: w, height: h, rotation: s.a };
  }
  function openPose() {                      // biggest 4:5 box inside the left half
    var r = targetEl.getBoundingClientRect(), ar = 4 / 5;
    var w = Math.min(r.width, r.height * ar), h = w / ar;
    return { left: r.left + (r.width - w) / 2, top: r.top + (r.height - h) / 2, width: w, height: h, rotation: 0 };
  }
  function pad(x) { return (x < 10 ? "0" : "") + x; }

  function openCard(s) {
    if (isOpen) return;
    isOpen = true; current = s; speed = 0;
    if (window.__lenis) window.__lenis.stop();
    render();                                // pauses the videos on the wheel

    fly = document.createElement("div");
    fly.className = "zg-fly";
    var m;
    if (s.src.video) {
      m = document.createElement("video");
      m.src = s.src.src; if (s.src.poster) m.poster = s.src.poster;
      m.loop = true; m.playsInline = true; m.setAttribute("playsinline", "");
      try { m.currentTime = s.media.currentTime || 0; } catch (e) {}
      m.muted = false;                       // opened by a click, so sound is allowed
      var p = m.play(); if (p && p.catch) p.catch(function () { m.muted = true; play(m); });
    } else {
      m = document.createElement("img"); m.src = s.src.src; m.alt = s.src.alt;
    }
    fly.appendChild(m);
    document.body.appendChild(fly);
    gsap.set(fly, poseOf(s));
    s.el.style.visibility = "hidden";

    numEl.textContent = pad(sources.indexOf(s.src) + 1) + " / " + pad(sources.length);
    open.classList.add("is-active");
    open.setAttribute("aria-hidden", "false"); open.inert = false;
    var d = reduce ? 0 : 1;
    gsap.to(open, { opacity: 1, duration: d * 0.8, ease: "power2.out" });
    gsap.set(texts, { yPercent: 110 });
    gsap.to(fly, Object.assign(openPose(), {
      borderRadius: 10, duration: d * 1.1, ease: "expo.inOut",
      onComplete: function () { if (fly) fly.classList.add("is-open"); }
    }));
    gsap.to(texts, { yPercent: 0, duration: d * 0.8, ease: "power3.out", stagger: 0.08, delay: d * 0.75 });
    gsap.fromTo(closeBtn, { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: d * 0.6, ease: "power2.out", delay: d * 0.8 });
    fly.addEventListener("click", function () { closeCard(); });
    closeBtn.focus({ preventScroll: true });
  }

  function closeCard(instant) {
    if (!isOpen || !fly) return;
    var s = current, f = fly;
    fly = null;
    f.classList.remove("is-open");
    var d = reduce || instant === true ? 0 : 1;
    var v = f.querySelector("video"); if (v) v.muted = true;
    gsap.killTweensOf([open, f, closeBtn].concat(texts));
    gsap.to(texts, { yPercent: -110, duration: d * 0.35, ease: "power2.in" });
    gsap.to(closeBtn, { x: 40, opacity: 0, duration: d * 0.3, ease: "power2.in" });
    gsap.to(open, { opacity: 0, duration: d * 0.7, ease: "power2.out", delay: d * 0.2 });
    gsap.to(f, Object.assign(poseOf(s), {
      borderRadius: 8, duration: d, ease: "expo.inOut",
      onComplete: function () {
        s.el.style.visibility = "";
        f.remove();
        open.classList.remove("is-active");
        s.card.focus({ preventScroll: true });
        open.setAttribute("aria-hidden", "true"); open.inert = true;
        isOpen = false; current = null;
        idleUntil = performance.now() + 800;
        if (window.__lenis) window.__lenis.start();
        render();
      }
    }));
  }

  closeBtn.addEventListener("click", function () { closeCard(); });
  open.querySelector(".zg-open__left").addEventListener("click", function (e) { if (e.target === e.currentTarget || e.target === targetEl) closeCard(); });
  open.querySelector(".zg-open__right").addEventListener("click", function (e) { if (e.target === e.currentTarget) closeCard(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeCard(); });

  window.addEventListener("resize", function () { if (isOpen) closeCard(true); });
}
