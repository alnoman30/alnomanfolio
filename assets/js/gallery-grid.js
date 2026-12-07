/* =========================================================================
   Off screen gallery · draggable zoom grid (photos + videos)
   Based on the "draggable zoom grid gallery using GSAP" demo, rebuilt for
   this site:
   - The photos/videos listed in .zg__canvas are repeated across a big grid.
   - The grid drifts on its own (autoplay) and bounces off its edges. Drag it
     to explore (with inertia); it starts drifting again a moment later.
   - Zoom out / Normal / Zoom in / Fit, like the original controls.
   - Click a picture: it flies to the left half of the screen with its number
     and caption on the right. Videos open with sound. Esc / click to close.
   - Videos in the grid only play while they are on screen.
   - Reduced motion: no drift, no intro; dragging and opening still work.
   - Every photo / video poster is loaded first; files that fail are left
     out of the grid, so there are no empty tiles.
   Needs gsap + Draggable (+ InertiaPlugin for the throw). Without them the
   source list stays a simple static grid (see CSS).
   ========================================================================= */
(function () {
  "use strict";

  var sec = document.querySelector("[data-zgrid]");
  if (!sec || typeof window.gsap === "undefined" || typeof window.Draggable === "undefined") return;
  var gsap = window.gsap;
  gsap.registerPlugin(window.Draggable);
  var hasInertia = typeof window.InertiaPlugin !== "undefined";
  if (hasInertia) gsap.registerPlugin(window.InertiaPlugin);

  var vp = sec.querySelector(".zg__viewport");
  var canvas = sec.querySelector(".zg__canvas");
  var open = sec.querySelector(".zg-open");
  var pctEl = sec.querySelector(".zg__pct");
  var zoomBtns = Array.prototype.slice.call(sec.querySelectorAll("[data-zoom]"));

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var isPhone = function () { return window.innerWidth < 700; };

  /* ---------- source list → data ---------- */
  var allSources = Array.prototype.slice.call(canvas.querySelectorAll(".zg__media")).map(function (fig) {
    var el = fig.querySelector("img, video");
    if (!el) return null;
    var isVideo = el.tagName === "VIDEO";
    return {
      video: isVideo,
      src: el.getAttribute("src"),
      poster: isVideo ? (el.getAttribute("data-poster") || el.getAttribute("poster")) : null,
      alt: (isVideo ? el.getAttribute("aria-label") : el.getAttribute("alt")) || ""
    };
  }).filter(function (s) { return s && s.src; });
  if (!allSources.length) return;

  /* ---------- load every photo (and video poster) first ----------
     The grid is built only from files that really loaded, so a missing or
     broken file never shows up as an empty tile. A file that is just slow
     (very weak network) is kept, but its tiles stay hidden until it arrives. */
  var PROBE_TIMEOUT = 8000;
  function probe(s) {
    return new Promise(function (resolve) {
      var url = s.video ? s.poster : s.src;
      if (!url) { resolve("ok"); return; }            // video without a poster: let it through
      var img = new Image(), done = false;
      var finish = function (state) { if (!done) { done = true; resolve(state); } };
      img.onload = function () { finish(img.naturalWidth > 0 ? "ok" : "fail"); };
      img.onerror = function () { finish("fail"); };
      setTimeout(function () { finish("slow"); }, PROBE_TIMEOUT);
      img.decoding = "async";
      img.src = url;
    });
  }

  canvas.innerHTML = "";
  vp.classList.add("is-ready");
  Promise.all(allSources.map(probe)).then(function (states) {
    var loaded = allSources.filter(function (s, i) { return states[i] === "ok"; });
    var usableList = allSources.filter(function (s, i) { s.slow = states[i] === "slow"; return states[i] !== "fail"; });
    // Enough photos arrived: use only those, so no tile waits empty.
    // Very weak network: also keep the slow ones (hidden until they arrive).
    var list = loaded.length >= 8 ? loaded : usableList;
    if (!list.length) { sec.hidden = true; return; }  // nothing to show: hide the whole section
    init(list);
  });

  function init(sources) {
  var n = sources.length;

  /* ---------- grid ---------- */
  var W = 300, H = 375;                 // tile size at 100% (4:5 like the photos)
  var COLS = 9, ROWS = 6;
  var tiles = [];
  var zoom = isPhone() ? 0.45 : 0.6;
  var gap = gapFor(zoom);
  var pos = { x: 0, y: 0 };

  function gapFor(z) { return z >= 1 ? 16 : z >= 0.55 ? 28 : z >= 0.4 ? 40 : 56; }
  function gridW(g) { return COLS * (W + g) - g; }
  function gridH(g) { return ROWS * (H + g) - g; }

  for (var r = 0; r < ROWS; r++) {
    for (var c = 0; c < COLS; c++) {
      var si = (r * COLS + c + r * 4) % n;     // shift each row so neighbours differ
      var s = sources[si];
      var tile = document.createElement("div");
      tile.className = "zg__item";
      tile.setAttribute("data-cursor", s.video ? "Play" : "Open");
      var m;
      if (s.video) {
        m = document.createElement("video");
        m.src = s.src; if (s.poster) m.poster = s.poster;
        m.muted = true; m.loop = true; m.playsInline = true; m.preload = "none";
        m.setAttribute("muted", ""); m.setAttribute("playsinline", "");
      } else {
        m = document.createElement("img");
        m.alt = s.alt; m.decoding = "async"; m.draggable = false;   // already loaded above, so no lazy loading
      }
      watchMedia(tile, m, s);
      if (!s.video) m.src = s.src;
      tile.appendChild(m);
      canvas.appendChild(tile);
      tiles.push({ el: tile, media: m, src: s, index: si, row: r, col: c });
    }
  }

  // Slow files: tile stays hidden until the picture arrives.
  // Broken files (or a video that fails to play): tile is removed from view and can't be clicked.
  function watchMedia(tile, m, s) {
    if (s.slow) {
      tile.classList.add("is-wait");
      if (s.video) {
        var poster = new Image();
        poster.onload = function () { tile.classList.remove("is-wait"); };
        poster.onerror = function () { tile.classList.add("is-broken"); };
        poster.src = s.poster;
      } else {
        m.addEventListener("load", function () { tile.classList.remove("is-wait"); });
      }
    }
    m.addEventListener("error", function () { tile.classList.remove("is-wait"); tile.classList.add("is-broken"); });
  }
  function usable(t) { return t && !t.el.classList.contains("is-wait") && !t.el.classList.contains("is-broken"); }

  function placeTiles(g) {
    tiles.forEach(function (t) {
      t.el.style.width = W + "px"; t.el.style.height = H + "px";
      t.el.style.left = t.col * (W + g) + "px"; t.el.style.top = t.row * (H + g) + "px";
    });
    canvas.style.width = gridW(g) + "px"; canvas.style.height = gridH(g) + "px";
  }

  function bounds(z, g) {
    var vw = vp.clientWidth, vh = vp.clientHeight;
    var sw = gridW(g) * z, sh = gridH(g) * z, mx = g * z, my = g * z;
    var b = {};
    if (sw <= vw) b.minX = b.maxX = (vw - sw) / 2; else { b.maxX = mx; b.minX = vw - sw - mx; }
    if (sh <= vh) b.minY = b.maxY = (vh - sh) / 2; else { b.maxY = my; b.minY = vh - sh - my; }
    return b;
  }
  function clampPos(p, b) {
    return { x: Math.min(b.maxX, Math.max(b.minX, p.x)), y: Math.min(b.maxY, Math.max(b.minY, p.y)) };
  }
  function syncPos() { pos.x = gsap.getProperty(canvas, "x"); pos.y = gsap.getProperty(canvas, "y"); }

  placeTiles(gap);
  vp.classList.add("is-ready");
  // start centred
  pos = clampPos({ x: (vp.clientWidth - gridW(gap) * zoom) / 2, y: (vp.clientHeight - gridH(gap) * zoom) / 2 }, bounds(zoom, gap));
  gsap.set(canvas, { x: pos.x, y: pos.y, scale: zoom });
  setPct(zoom);

  /* ---------- drag ---------- */
  var idleUntil = 0;
  var drag = window.Draggable.create(canvas, {
    type: finePointer ? "x,y" : "x",              // phones: vertical swipes keep scrolling the page
    allowNativeTouchScrolling: !finePointer,
    bounds: bounds(zoom, gap),
    edgeResistance: 0.8,
    inertia: hasInertia,
    zIndexBoost: false,
    minimumMovement: 4,
    onPressInit: function () { this.update(); },   // pick up where the drift left the canvas
    onDragStart: function () { document.body.classList.add("zg-dragging"); },
    onDragEnd: function () { document.body.classList.remove("zg-dragging"); idleUntil = performance.now() + 1800; },
    onThrowComplete: function () { syncPos(); idleUntil = performance.now() + 1200; },
    onClick: function (e) {
      var t = e.target.closest && e.target.closest(".zg__item");
      if (t) openTile(tiles.filter(function (x) { return x.el === t; })[0]);
    }
  })[0];

  /* ---------- autoplay drift ---------- */
  var inView = false, isOpen = false, zooming = false;
  var vx = -26, vy = -15;   // px per second on screen
  gsap.ticker.add(function (time, deltaMs) {
    if (reduce || !inView || isOpen || zooming || drag.isDragging || drag.isThrowing || performance.now() < idleUntil) return;
    var dt = Math.min(0.05, deltaMs / 1000);
    var b = bounds(zoom, gap);
    syncPos();
    var x = pos.x + vx * dt, y = pos.y + vy * dt;
    if (b.minX === b.maxX) x = b.minX; else if (x < b.minX) { x = b.minX; vx = Math.abs(vx); } else if (x > b.maxX) { x = b.maxX; vx = -Math.abs(vx); }
    if (b.minY === b.maxY) y = b.minY; else if (y < b.minY) { y = b.minY; vy = Math.abs(vy); } else if (y > b.maxY) { y = b.maxY; vy = -Math.abs(vy); }
    gsap.set(canvas, { x: x, y: y });
    pos.x = x; pos.y = y;
  });

  /* ---------- zoom levels ---------- */
  function fitZoom() {
    var g = 56;
    var z = Math.min((vp.clientWidth - 60) / gridW(g), (vp.clientHeight - 170) / gridH(g));
    return Math.max(0.1, Math.min(1, z));
  }
  function setPct(z) { if (pctEl) pctEl.textContent = Math.round(z * 100) + "%"; }

  function setZoom(z, btn) {
    if (isOpen) return;
    zoomBtns.forEach(function (b) { b.classList.toggle("is-current", b === btn); });
    if (drag.isThrowing && drag.tween) drag.tween.kill();
    syncPos();
    var vw = vp.clientWidth, vh = vp.clientHeight;
    // keep the point at the centre of the view in the centre
    var fx = ((vw / 2 - pos.x) / zoom) / gridW(gap);
    var fy = ((vh / 2 - pos.y) / zoom) / gridH(gap);
    var g = z <= 0.3 ? 56 : gapFor(z);
    var b = bounds(z, g);
    var next = clampPos({ x: vw / 2 - fx * gridW(g) * z, y: vh / 2 - fy * gridH(g) * z }, b);
    zooming = true;
    drag.disable();
    var d = reduce ? 0 : 1.1;
    tiles.forEach(function (t) {
      gsap.to(t.el, { left: t.col * (W + g), top: t.row * (H + g), duration: d, ease: "power3.inOut" });
    });
    gsap.to(canvas, {
      x: next.x, y: next.y, scale: z, width: gridW(g), height: gridH(g), duration: d, ease: "power3.inOut",
      onUpdate: function () { setPct(gsap.getProperty(canvas, "scale")); },
      onComplete: function () {
        zoom = z; gap = g; pos = next; setPct(z);
        drag.applyBounds(bounds(zoom, gap));
        drag.enable(); drag.update();
        zooming = false; idleUntil = performance.now() + 900;
      }
    });
  }
  zoomBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      var v = b.getAttribute("data-zoom");
      setZoom(v === "fit" ? fitZoom() : parseFloat(v), b);
    });
  });

  /* ---------- on-screen tiles: dim the rest, play videos ---------- */
  if ("IntersectionObserver" in window) {
    var tileIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var t = en.target, v = t.querySelector("video");
        t.classList.toggle("is-out", !en.isIntersecting);
        if (v) {
          if (en.isIntersecting && inView && !isOpen) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
          else v.pause();
        }
      });
    }, { root: vp, threshold: 0.15 });
    tiles.forEach(function (t) { tileIO.observe(t.el); });

    var introDone = reduce;
    new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      if (!inView) tiles.forEach(function (t) { var v = t.media; if (v.tagName === "VIDEO") v.pause(); });
      else {
        tiles.forEach(function (t) { var v = t.media; if (v.tagName === "VIDEO" && !t.el.classList.contains("is-out")) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } });
        if (!introDone) { introDone = true; intro(); }
      }
    }, { threshold: 0.2 }).observe(vp);
  } else inView = true;

  /* ---------- intro: tiles fly out from the centre into the grid ---------- */
  function intro() {
    syncPos();
    var cx = (vp.clientWidth / 2 - pos.x) / zoom - W / 2;
    var cy = (vp.clientHeight / 2 - pos.y) / zoom - H / 2;
    tiles.forEach(function (t) { t.el.style.transition = "none"; });
    gsap.from(tiles.map(function (t) { return t.el; }), {
      x: function (i) { return cx - tiles[i].col * (W + gap); },
      y: function (i) { return cy - tiles[i].row * (H + gap); },
      scale: 0.8, opacity: 0, duration: 0.9, ease: "power3.out",
      stagger: { amount: 1.2, grid: [ROWS, COLS], from: "center" },
      onComplete: function () {
        tiles.forEach(function (t) { t.el.style.transition = ""; gsap.set(t.el, { clearProps: "transform,opacity" }); });
      }
    });
  }

  /* ---------- open a photo / video (split screen) ---------- */
  document.body.appendChild(open);          // fixed layer must sit outside any transformed parent
  var numEl = open.querySelector(".zg-open__num span");
  var titleEl = open.querySelector(".zg-open__title a");
  var metaEl = open.querySelector(".zg-open__meta a");
  var targetEl = open.querySelector(".zg-open__target");
  var closeBtn = open.querySelector(".zg-open__close");
  var texts = [numEl, titleEl, metaEl];
  var fly = null, current = null;

  function rectOf(el) { var r = el.getBoundingClientRect(); return { left: r.left, top: r.top, width: r.width, height: r.height }; }
  function fitRect() {                       // biggest 4:5 box inside the left half
    var r = targetEl.getBoundingClientRect(), ar = 4 / 5;
    var w = Math.min(r.width, r.height * ar), h = w / ar;
    return { left: r.left + (r.width - w) / 2, top: r.top + (r.height - h) / 2, width: w, height: h };
  }
  function pad(x) { return (x < 10 ? "0" : "") + x; }

  function openTile(t) {
    if (!usable(t) || isOpen) return;
    isOpen = true; current = t;
    if (window.__lenis) window.__lenis.stop();
    tiles.forEach(function (x) { if (x.media.tagName === "VIDEO") x.media.pause(); });

    fly = document.createElement("div");
    fly.className = "zg-fly";
    var m;
    if (t.src.video) {
      m = document.createElement("video");
      m.src = t.src.src; if (t.src.poster) m.poster = t.src.poster;
      m.loop = true; m.playsInline = true; m.setAttribute("playsinline", "");
      try { m.currentTime = t.media.currentTime || 0; } catch (e) {}
      m.muted = false;                       // opened by a click, so sound is allowed
      var p = m.play(); if (p && p.catch) p.catch(function () { m.muted = true; m.play(); });
    } else {
      m = document.createElement("img"); m.src = t.src.src; m.alt = t.src.alt;
    }
    fly.appendChild(m);
    document.body.appendChild(fly);
    var from = rectOf(t.el);
    gsap.set(fly, from);
    gsap.set(t.el, { opacity: 0 });

    numEl.textContent = pad(t.index + 1) + " / " + pad(n);

    open.classList.add("is-active");
    open.setAttribute("aria-hidden", "false"); open.inert = false;
    var d = reduce ? 0 : 1;
    gsap.to(open, { opacity: 1, duration: d * 0.8, ease: "power2.out" });
    gsap.set(texts, { yPercent: 110 });
    gsap.to(fly, Object.assign(fitRect(), {
      borderRadius: 10, duration: d * 1.1, ease: "expo.inOut",
      onComplete: function () { if (fly) fly.classList.add("is-open"); }
    }));
    gsap.to(texts, { yPercent: 0, duration: d * 0.8, ease: "power3.out", stagger: 0.08, delay: d * 0.75 });
    gsap.fromTo(closeBtn, { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: d * 0.6, ease: "power2.out", delay: d * 0.8 });
    fly.addEventListener("click", closeTile);
    closeBtn.focus({ preventScroll: true });
  }

  function closeTile(instant) {
    if (!isOpen || !fly) return;
    var t = current, f = fly;
    fly = null;
    f.classList.remove("is-open");
    var d = reduce || instant === true ? 0 : 1;
    var v = f.querySelector("video"); if (v) v.muted = true;
    gsap.to(texts, { yPercent: -110, duration: d * 0.35, ease: "power2.in" });
    gsap.to(closeBtn, { x: 40, opacity: 0, duration: d * 0.3, ease: "power2.in" });
    gsap.to(open, { opacity: 0, duration: d * 0.7, ease: "power2.out", delay: d * 0.2 });
    gsap.to(f, Object.assign(rectOf(t.el), {
      borderRadius: 6, duration: d * 1, ease: "expo.inOut",
      onComplete: function () {
        gsap.set(t.el, { clearProps: "opacity" });
        f.remove();
        open.classList.remove("is-active");
        open.setAttribute("aria-hidden", "true"); open.inert = true;
        isOpen = false; current = null;
        idleUntil = performance.now() + 800;
        if (window.__lenis) window.__lenis.start();
        tiles.forEach(function (x) {
          if (x.media.tagName === "VIDEO" && inView && !x.el.classList.contains("is-out")) { var p = x.media.play(); if (p && p.catch) p.catch(function () {}); }
        });
      }
    }));
  }

  closeBtn.addEventListener("click", function () { closeTile(); });
  open.querySelector(".zg-open__left").addEventListener("click", function (e) { if (e.target === e.currentTarget || e.target === targetEl) closeTile(); });
  open.querySelector(".zg-open__right").addEventListener("click", function (e) { if (e.target === e.currentTarget) closeTile(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && isOpen) closeTile(); });

  /* ---------- resize ---------- */
  var rz;
  window.addEventListener("resize", function () {
    clearTimeout(rz);
    rz = setTimeout(function () {
      if (isOpen) closeTile(true);
      syncPos();
      var b = bounds(zoom, gap);
      pos = clampPos(pos, b);
      gsap.set(canvas, { x: pos.x, y: pos.y });
      drag.applyBounds(b); drag.update();
    }, 150);
  });
  } // end init
})();
