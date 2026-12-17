// @ts-nocheck
// Ported 1:1 from the original vanilla script (assets/js/click-sound.js) so every animation and
// interaction behaves exactly as before. Type-checking is off for this file only; the
// behaviour is unchanged apart from the small Next.js notes marked "Next.js:".
/* =========================================================================
   Click sound (global)
   Plays assets/sounds/mouse-click.mp3 when a link or button is clicked
   (mouse, touch or keyboard).

   - Web Audio: the file is decoded once, so every click starts instantly
     and rapid clicks can overlap. Falls back to a small <audio> pool on
     old browsers.
   - The sound path is resolved from this script's own URL, so it works on
     index.html ("/assets/...") and 404.html ("/assets/...") alike.
   - Skips the ~50ms of silence at the start of the mp3 so it feels snappy.
   ========================================================================= */
export function initClickSound(): void {
  "use strict";

  var VOLUME = 0.6;
  var OFFSET = 0.05;          // seconds of leading silence to skip
  var TARGET = "a, button, [role=button], summary";

  var me = null; // Next.js: no <script> element; the path below resolves from the site root
  var SRC = new URL("/assets/sounds/mouse-click.mp3", location.href).href;

  var AC = window.AudioContext || window.webkitAudioContext;
  var ctx = null, gain = null, buffer = null, loading = false;

  function loadBuffer() {
    if (loading || !AC || !window.fetch) return;
    loading = true;
    try {
      ctx = new AC();
      gain = ctx.createGain();
      gain.gain.value = VOLUME;
      gain.connect(ctx.destination);
    } catch (e) { ctx = null; return; }

    fetch(SRC)
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      .then(function (data) {
        // Safari's old decodeAudioData only supports callbacks
        return new Promise(function (ok, fail) { ctx.decodeAudioData(data, ok, fail); });
      })
      .then(function (b) { buffer = b; })
      .catch(function () { ctx = null; });
  }

  // Fallback pool for browsers without Web Audio
  var pool = [], idx = 0;
  function playFallback() {
    if (!pool.length) {
      for (var i = 0; i < 4; i++) {
        var a = new Audio(SRC);
        a.preload = "auto";
        a.volume = VOLUME;
        pool.push(a);
      }
    }
    var au = pool[idx];
    idx = (idx + 1) % pool.length;
    try { au.currentTime = OFFSET; } catch (e) {}
    var p = au.play();
    if (p && p.catch) p.catch(function () {});
  }

  function play() {
    if (ctx && buffer) {
      if (ctx.state === "suspended") ctx.resume();
      var s = ctx.createBufferSource();
      s.buffer = buffer;
      s.connect(gain);
      s.start(0, OFFSET);
    } else {
      playFallback();
    }
  }

  // Start loading after the page is ready so it never slows the first paint
  if (document.readyState === "complete") loadBuffer();
  else window.addEventListener("load", loadBuffer);

  document.addEventListener("click", function (e) {
    var el = e.target && e.target.closest && e.target.closest(TARGET);
    if (!el || el.disabled || el.getAttribute("aria-disabled") === "true") return;
    play();
  }, true); // capture: still fires if another handler stops propagation
}
