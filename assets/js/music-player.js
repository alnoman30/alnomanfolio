/* =========================================================================
   Music player · glass modal opened from the header "Music" button

   Songs and covers are played from the site's own folders:
     assets/sounds/playlist/<name>.mp3   and   assets/images/covers/<name>.jpg
   If a file is missing (or `src` / `cover` is left empty), that song falls
   back to its iTunes cover and 30-second preview, so the player never breaks.

   Desktop: the card drops down right under the header "Music" button.
   Phones / small screens: the card opens in the middle of the screen.
   ========================================================================= */
(function () {
  "use strict";

  var PLAYLIST = [
    { title: "Snowfall",   artist: "Øneheart",             src: "assets/sounds/playlist/snowfall.mp3",   cover: "assets/images/covers/snowfall.jpg" },
    { title: "Cariño",     artist: "The Marías",           src: "assets/sounds/playlist/carino.mp3",     cover: "assets/images/covers/carino.jpg" },
    { title: "Apocalypse", artist: "Cigarettes After Sex", src: "assets/sounds/playlist/apocalypse.mp3", cover: "assets/images/covers/apocalypse.jpg" },
    { title: "Space Song", artist: "Beach House",          src: "assets/sounds/playlist/space-song.mp3", cover: "assets/images/covers/space-song.jpg" },
    { title: "Nights",     artist: "Frank Ocean",          src: "assets/sounds/playlist/nights.mp3",     cover: "assets/images/covers/nights.jpg" }
  ];

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var trigger = $("#music-toggle");
  var root = $("#mplayer");
  var audio = $("#bg-audio");
  if (!trigger || !root || !audio) return;

  var card = $(".mplayer__card", root);
  var stack = $(".mplayer__stack", root);
  var titleEl = $(".mplayer__title", root);
  var artistEl = $(".mplayer__artist", root);
  var playBtn = $('[data-mp="play"]', root);
  var seek = $(".mplayer__seek", root);
  var curEl = $("[data-mp-cur]", root);
  var leftEl = $("[data-mp-left]", root);

  var n = PLAYLIST.length;
  var index = 0;
  var loadedIndex = -1;
  var seeking = false;
  var lookups = null;
  var isOpen = false;
  audio.volume = 0.6;

  /* ---------- helpers ---------- */
  function norm(str) {
    return String(str || "").toLowerCase().replace(/ø/g, "o").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  }
  function fmt(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    var m = Math.floor(sec / 60), s = Math.floor(sec % 60);
    return m + ":" + (s < 10 ? "0" : "") + s;
  }
  function lenis(method) { if (window.__lenis && window.__lenis[method]) window.__lenis[method](); }

  /* iTunes Search API via JSONP (works on any static host, no CORS setup) */
  var jsonpId = 0;
  function itunes(term) {
    return new Promise(function (resolve, reject) {
      var cb = "__mpItunes" + (++jsonpId);
      var sc = document.createElement("script");
      var timer = setTimeout(function () { done(); reject(new Error("timeout")); }, 9000);
      function done() { clearTimeout(timer); delete window[cb]; sc.remove(); }
      window[cb] = function (data) { done(); resolve(data && data.results ? data.results : []); };
      sc.onerror = function () { done(); reject(new Error("network")); };
      sc.src = "https://itunes.apple.com/search?media=music&entity=song&limit=10&term=" + encodeURIComponent(term) + "&callback=" + cb;
      document.head.appendChild(sc);
    });
  }
  function resolveTrack(t) {
    if (t.src && t.cover) return Promise.resolve(t);
    return itunes(t.title + " " + t.artist).then(function (results) {
      var a = norm(t.artist), ti = norm(t.title);
      var pick = results.filter(function (r) { return norm(r.artistName).indexOf(a) > -1 && norm(r.trackName).indexOf(ti) === 0; })[0] ||
                 results.filter(function (r) { return norm(r.artistName).indexOf(a) > -1; })[0];
      if (!pick) throw new Error("not found");
      if (!t.cover && pick.artworkUrl100) t.cover = pick.artworkUrl100.replace(/\/\d+x\d+bb\./, "/600x600bb.");
      if (!t.src && pick.previewUrl) { t.src = pick.previewUrl; t.preview = true; }
      if (!t.src) throw new Error("no audio");
      return t;
    }).catch(function () { t.failed = !t.src; return t; });
  }
  function loadAll() {
    if (!lookups) lookups = PLAYLIST.map(function (t, i) { return resolveTrack(t).then(function () { paintCover(i); if (i === index) paintMeta(); }); });
    return lookups;
  }

  /* ---------- covers (stacked like a card deck) ---------- */
  var covers = PLAYLIST.map(function (t, i) {
    var el = document.createElement("button");
    el.type = "button";
    el.className = "mplayer__cover";
    el.tabIndex = -1;
    el.innerHTML = '<span class="mplayer__ph"><b></b><small></small></span>';
    $("b", el).textContent = t.title;
    $("small", el).textContent = t.artist;
    el.addEventListener("click", function () { var k = (i - index + n) % n; if (k) go(i, !audio.paused); });
    stack.appendChild(el);
    return el;
  });
  function paintCover(i) {
    var t = PLAYLIST[i];
    if (!t.cover || $("img", covers[i])) return;
    var img = new Image();
    img.alt = "";
    img.decoding = "async";
    img.onload = function () { covers[i].classList.add("has-art"); };
    img.onerror = function () {
      img.remove();
      if (t.coverFailed) return;
      t.coverFailed = true;
      t.cover = "";
      resolveTrack(t).then(function () { paintCover(i); if (i === index) paintMeta(); });
    };
    img.src = t.cover;
    covers[i].appendChild(img);
  }
  function layout() {
    covers.forEach(function (el, i) {
      var k = (i - index + n) % n;
      el.style.setProperty("--k", k);
      el.style.zIndex = String(n - k);
      el.classList.toggle("is-front", k === 0);
    });
  }
  function paintMeta() {
    var t = PLAYLIST[index];
    titleEl.textContent = t.title;
    artistEl.textContent = t.failed ? "Couldn't load this song" : t.artist + (t.preview ? " · 30s preview" : "");
    playBtn.disabled = !!t.failed;
    if ("mediaSession" in navigator && window.MediaMetadata) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: t.title, artist: t.artist,
        artwork: t.cover ? [{ src: t.cover, sizes: "600x600", type: "image/jpeg" }] : []
      });
    }
  }

  /* ---------- playback ---------- */
  function setPlaying(on) {
    root.classList.toggle("is-playing", on);
    trigger.classList.toggle("is-playing", on);
    playBtn.setAttribute("aria-label", on ? "Pause" : "Play");
  }
  function ensureSource() {
    var t = PLAYLIST[index];
    if (loadedIndex === index || !t.src) return;
    audio.src = t.src;
    loadedIndex = index;
    updateTime();
  }
  var wantPlay = false;
  function play() {
    wantPlay = true;
    var t = PLAYLIST[index];
    if (!t.src) {
      // not looked up yet (first click): fetch, then start
      return Promise.all(loadAll()).then(function () { if (PLAYLIST[index].src) play(); });
    }
    ensureSource();
    var p = audio.play();
    if (p && p.catch) p.catch(function () { setPlaying(false); });
  }
  function toggle() { if (audio.paused) play(); else { wantPlay = false; audio.pause(); } }
  function go(i, autoplay) {
    index = (i + n) % n;
    layout();
    paintMeta();
    audio.pause();
    loadedIndex = -1;
    seek.value = 0;
    seek.style.setProperty("--p", "0%");
    curEl.textContent = "0:00";
    leftEl.textContent = "-0:00";
    if (autoplay) play(); else { wantPlay = false; ensureSource(); }
  }
  function skip(sec) {
    if (!audio.src) return;
    audio.currentTime = Math.max(0, Math.min((audio.duration || 0) - 0.25, audio.currentTime + sec));
  }
  function updateTime() {
    var d = audio.duration, c = audio.currentTime;
    var ok = isFinite(d) && d > 0;
    if (!seeking) {
      var v = ok ? Math.round((c / d) * 1000) : 0;
      seek.value = v;
      seek.style.setProperty("--p", v / 10 + "%");
    }
    curEl.textContent = fmt(c);
    leftEl.textContent = "-" + fmt(ok ? d - c : 0);
  }

  audio.addEventListener("play", function () { setPlaying(true); });
  audio.addEventListener("pause", function () { setPlaying(false); });
  audio.addEventListener("timeupdate", updateTime);
  audio.addEventListener("loadedmetadata", updateTime);
  audio.addEventListener("ended", function () { go(index + 1, true); });
  audio.addEventListener("error", function () {
    if (!audio.getAttribute("src")) return;
    var t = PLAYLIST[index];
    var wanted = wantPlay;
    setPlaying(false);
    if (t.preview || t.srcFailed) { t.failed = true; paintMeta(); return; }
    // local file missing: use the iTunes preview instead
    t.srcFailed = true;
    t.src = "";
    var i = index;
    resolveTrack(t).then(function () {
      if (i !== index) return;
      loadedIndex = -1;
      paintMeta();
      if (wanted && t.src) play(); else ensureSource();
    });
  });

  seek.addEventListener("input", function () {
    seeking = true;
    seek.style.setProperty("--p", seek.value / 10 + "%");
    if (isFinite(audio.duration)) curEl.textContent = fmt((seek.value / 1000) * audio.duration);
  });
  seek.addEventListener("change", function () {
    seeking = false;
    if (isFinite(audio.duration) && audio.duration > 0) audio.currentTime = (seek.value / 1000) * audio.duration;
  });

  root.addEventListener("click", function (e) {
    var b = e.target.closest("[data-mp]");
    if (b) {
      var a = b.getAttribute("data-mp");
      if (a === "play") toggle();
      else if (a === "next") go(index + 1, !audio.paused);
      else if (a === "prev") (audio.currentTime > 3 && !audio.paused) ? (audio.currentTime = 0) : go(index - 1, !audio.paused);
      else if (a === "back") skip(-15);
      else if (a === "fwd") skip(15);
      return;
    }
    if (e.target.closest("[data-mp-close]")) close();
  });

  if ("mediaSession" in navigator) {
    try {
      navigator.mediaSession.setActionHandler("play", play);
      navigator.mediaSession.setActionHandler("pause", function () { audio.pause(); });
      navigator.mediaSession.setActionHandler("nexttrack", function () { go(index + 1, true); });
      navigator.mediaSession.setActionHandler("previoustrack", function () { go(index - 1, true); });
      navigator.mediaSession.setActionHandler("seekbackward", function () { skip(-15); });
      navigator.mediaSession.setActionHandler("seekforward", function () { skip(15); });
    } catch (err) { /* older browsers */ }
  }

  /* ---------- placement: under the button on desktop, centred on phones ---------- */
  var desktop = window.matchMedia("(min-width: 901px)");
  function place() {
    card.style.left = card.style.top = "";
    var r = trigger.getBoundingClientRect();
    var w = card.offsetWidth, h = card.offsetHeight, gap = 12, edge = 16;
    var top = r.bottom + gap;
    var fits = desktop.matches && top + h <= window.innerHeight - edge;
    root.classList.toggle("is-anchored", fits);
    if (!fits) return;
    var left = r.left + r.width / 2 - w / 2;
    left = Math.max(edge, Math.min(window.innerWidth - w - edge, left));
    card.style.left = left + "px";
    card.style.top = top + "px";
    card.style.setProperty("--arrow-x", (r.left + r.width / 2 - left) + "px");
  }
  window.addEventListener("resize", function () { if (isOpen) place(); });

  /* ---------- open / close ---------- */
  function open() {
    if (isOpen) return;
    isOpen = true;
    loadAll();
    place();
    root.removeAttribute("inert");
    root.setAttribute("aria-hidden", "false");
    root.classList.add("is-open");
    trigger.setAttribute("aria-expanded", "true");
    lenis("stop");
    setTimeout(function () { playBtn.focus({ preventScroll: true }); }, 60);
  }
  function close() {
    if (!isOpen) return;
    isOpen = false;
    root.classList.remove("is-open");
    root.setAttribute("aria-hidden", "true");
    root.setAttribute("inert", "");
    trigger.setAttribute("aria-expanded", "false");
    lenis("start");
    trigger.focus({ preventScroll: true });
  }
  trigger.addEventListener("click", function () { isOpen ? close() : open(); });
  document.addEventListener("keydown", function (e) {
    if (!isOpen) return;
    if (e.key === "Escape") { e.preventDefault(); close(); return; }
    if (e.key === "Tab") {
      var f = $$("button:not([disabled]), input", card).filter(function (el) { return el.tabIndex !== -1; });
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  layout();
  paintMeta();
})();
