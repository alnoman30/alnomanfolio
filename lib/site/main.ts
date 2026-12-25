// @ts-nocheck
// Ported 1:1 from the original vanilla script (assets/js/main.js) so every animation and
// interaction behaves exactly as before. Type-checking is off for this file only; the
// behaviour is unchanged apart from the small Next.js notes marked "Next.js:".
/* =========================================================================
   Abdullah Al Noman · Portfolio interactions
   GSAP 3 + ScrollTrigger + Lenis smooth scroll.

   Part 1 always runs (menu, music, filters, FAQ, copy email, etc.).
   Part 2 only runs when GSAP is present AND the visitor has not asked for
   reduced motion. Without it, the page is fully usable and static.
   ========================================================================= */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { onWindowLoad } from "./ready";
import { setFace, startTitleFaces } from "./doodle-faces";
import { createMenuGrid } from "./menu-grid";
import { initPageCover, uncover } from "./page-cover";
import { labelText, setLabelText } from "./text-roll";

export function initMain(): void {
  "use strict";

  var doc = document.documentElement;
  var body = document.body;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  var animate = hasGSAP && !reduce;
  var lenis = null;

  /* =======================================================================
     PART 1 · ALWAYS ON
     ===================================================================== */

  /* ---------- year + Dhaka clock ---------- */
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  function tickClock() {
    var t = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Dhaka" }).format(new Date());
    $$("[data-clock]").forEach(function (el) { el.textContent = t + " local"; });
  }
  tickClock();
  setInterval(tickClock, 30000);

  var hint = $(".work__hint");
  if (hint && window.innerWidth <= 900) hint.firstChild.textContent = "Swipe to explore ";

  /* background music: see music-player.ts */

  /* ---------- menu: a grid panel on the right, drawn by meteors (menu-grid.ts) ----------
     One timeline: played to open, reversed to close, so it can turn around at any point. */
  var burger = $(".nav__burger");
  var menu = $("#menu");
  var menuOpen = false;
  var menuGrid = menu ? createMenuGrid($(".menu__sheet", menu), $(".menu__grid", menu)) : null;
  var menuTl = null;
  function buildMenu() {
    var at = { t: 0 };
    var hide = function () { gsap.set(menu, { visibility: "hidden" }); menu.classList.remove("is-live"); };
    menuTl = gsap.timeline({ paused: true, onReverseComplete: hide, onComplete: function () { menu.classList.add("is-live"); } })
      .fromTo($(".menu__scrim", menu), { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power2.out" }, 0)
      .to(at, { t: menuGrid.duration, duration: menuGrid.duration, ease: "none", onUpdate: function () { menuGrid.draw(at.t); } }, 0)
      .fromTo($$(".menu__t", menu), { yPercent: 115 }, { yPercent: 0, stagger: 0.055, duration: 0.85, ease: "expo.out" }, 0.7)
      .fromTo($$(".menu__links .dface", menu), { scale: 0, rotate: -140 }, { scale: 1, rotate: 0, stagger: 0.055, duration: 0.7, ease: "back.out(1.8)" }, 0.88)
      .fromTo($$(".menu__cell", menu), { opacity: 0, y: 22 }, { opacity: 1, y: 0, stagger: 0.05, duration: 0.6, ease: "power3.out" }, 0.98)
      .fromTo($(".menu__face", menu), { scale: 0, rotate: -70 }, { scale: 1, rotate: 0, duration: 1, ease: "back.out(1.35)" }, 0.95);
  }
  function setMenu(open) {
    if (open === menuOpen) return;
    menuOpen = open;
    body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.setAttribute("aria-hidden", !open);
    if (animate) {
      if (!menuTl) buildMenu();
      if (open) {
        if (!menuTl.progress()) menuGrid.measure(); // new paths every time it opens
        gsap.set(menu, { visibility: "visible" });
        menuTl.timeScale(1).play();
      } else {
        menu.classList.remove("is-live");
        menuTl.timeScale(1.9).reverse();
      }
    } else {
      if (open) { menuGrid.measure(); menuGrid.draw(menuGrid.duration); }
      menu.style.visibility = open ? "visible" : "hidden";
    }
    if (lenis) open ? lenis.stop() : lenis.start();
  }
  if (burger && menu) {
    burger.addEventListener("click", function () { setMenu(!menuOpen); });
    $("[data-menu-close]", menu).addEventListener("click", function () { setMenu(false); });
    window.addEventListener("resize", function () { if (menuOpen) menuGrid.measure(); });
    // the wheel must not reach the page behind; it only scrolls the panel when that is too short for its links
    var panel = $(".menu__panel", menu);
    menu.addEventListener("wheel", function (e) {
      if (!panel.contains(e.target) || panel.scrollHeight <= panel.clientHeight) e.preventDefault();
    }, { passive: false });
  }
  document.addEventListener("keydown", function (e) {
    if (!menuOpen) return;
    var from = document.activeElement;
    // the calendar or the memoji can open on top of the menu: their keys are their own
    if (from && from !== body && !from.closest(".nav, .menu")) return;
    if (e.key === "Escape") { setMenu(false); burger.focus({ preventScroll: true }); return; }
    if (e.key === "Tab") { // stay between the header and the panel
      var stops = $$(".nav__bar a, .nav__bar button", document).concat($$("a", menu)).filter(function (el) { return getComputedStyle(el).visibility === "visible" && el.offsetWidth; });
      var edge = e.shiftKey ? stops[0] : stops[stops.length - 1];
      if (from === edge) { e.preventDefault(); (e.shiftKey ? stops[stops.length - 1] : stops[0]).focus({ preventScroll: true }); }
      return;
    }
    // the page behind the blur must not scroll; the arrows walk through the links instead
    if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End"].indexOf(e.key) < 0 && !(e.key === " " && !/^(BUTTON|A)$/.test(from.tagName))) return;
    e.preventDefault();
    var links = $$(".menu__links a", menu);
    var step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    var now = links.indexOf(from);
    links[now < 0 ? (step > 0 ? 0 : links.length - 1) : (now + step + links.length) % links.length].focus({ preventScroll: true });
  });

  // page-cover.ts: the page is left, or came back from the browser's memory
  window.addEventListener("menu:close", function (e) {
    if (!menuOpen) return;
    setMenu(false);
    if (e.detail !== "now" || !menuTl) return;
    menuTl.progress(0).pause();
    gsap.set(menu, { visibility: "hidden" });
  });

  /* ---------- smooth scroll (Lenis) ---------- */
  if (animate && typeof window.Lenis !== "undefined") {
    lenis = new Lenis({ duration: 1.15, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }, smoothWheel: true });
    window.__lenis = lenis;   // the gallery pauses scrolling while a photo is open
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
  }
  function scrollToTarget(target) {
    if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.4 });
    else if (typeof target === "number") window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
    else target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  }
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id.length < 2) return;
      var target = document.getElementById(id.slice(1));
      if (!target) return;
      e.preventDefault();
      var wasOpen = menuOpen;
      if (menuOpen) setMenu(false);
      setTimeout(function () { scrollToTarget(target); }, wasOpen ? 380 : 0);
      try { history.replaceState(null, "", id); } catch (err) { /* sandboxed frames */ }
    });
  });
  $$("[data-scrolltop]").forEach(function (b) { b.addEventListener("click", function () { scrollToTarget(0); }); });

  /* ---------- header: shrinks to an island on scroll (phones also hide it on the way down) ---------- */
  var nav = $(".nav");
  var lastY = 0;
  function onScroll() {
    var y = window.scrollY;
    nav.classList.toggle("is-scrolled", y > 40);
    if (!menuOpen) nav.classList.toggle("is-hidden", window.innerWidth <= 900 && y > lastY && y > 500);
    lastY = y;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var home = !!$(".hero"); // the other pages: the island shows the page itself (Header.tsx)
  var navLinks = $$(".nav__links a");
  // on the home page the island shows the section you are in, with its own face
  var here = $("[data-nav-here]");
  var hereFace = $(".nav__here .dface");
  var HERE = { home: ["Home", "star"], about: ["About", "smile"], services: ["Services", "laugh"], work: ["Work", "grumpy"], projects: ["All work", "star"], tools: ["Tools", "smile"], resume: ["Resume", "laugh"], gallery: ["Gallery", "star"], faq: ["FAQ", "shy"], contact: ["Contact", "smile"] };
  function setHere(id) {
    if (!here || !HERE[id] || here.textContent === HERE[id][0]) return;
    here.textContent = HERE[id][0];
    setFace(hereFace, HERE[id][1]);
    if (animate) {
      gsap.fromTo(here, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" });
      gsap.fromTo(hereFace, { rotate: -90, scale: 0.6 }, { rotate: 0, scale: 1, duration: 0.6, ease: "back.out(2)" });
    }
  }
  if (home && "IntersectionObserver" in window) {
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        setHere(en.target.id);
        var id = en.target.id === "projects" ? "work" : en.target.id;
        navLinks.forEach(function (l) { l.classList.toggle("is-active", l.getAttribute("href") === "/" + id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["home", "about", "services", "work", "projects", "tools", "resume", "gallery", "faq", "contact"].forEach(function (id) {
      var s = document.getElementById(id);
      if (s) navIO.observe(s);
    });
  }

  // over a white section the meteor around the island switches to its darker blues (.is-over-light)
  if ("IntersectionObserver" in window) {
    var lightUnder = new Set();
    var lightIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) lightUnder.add(en.target); else lightUnder.delete(en.target); });
      nav.classList.toggle("is-over-light", lightUnder.size > 0);
    }, { rootMargin: "-3% 0px -94% 0px" }); // a thin band at the height of the header
    $$('[data-theme="light"]').forEach(function (s) { lightIO.observe(s); });
  }

  /* ---------- copy email ---------- */
  $$("[data-copy]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      if (!navigator.clipboard) return;
      e.preventDefault();
      var label = $(".crow__a", el);
      navigator.clipboard.writeText(el.dataset.copy).then(function () {
        // the word is split for the hover roll (text-roll.ts), so it is changed through its helpers
        if (labelText(label) === "Copied!") return;
        var old = labelText(label);
        setLabelText(label, "Copied!");
        setTimeout(function () { setLabelText(label, old); }, 1800);
      }, function () { window.location.href = el.getAttribute("href"); });
    });
  });

  /* ---------- all work grid: search, category menu, load more, quick look ---------- */
  var tcards = $$(".tcard");
  var tsearch = $("[data-tsearch]");
  var tcatBtn = $("[data-tcat]");
  var tcatMenu = $("#tcat-menu");
  var tcatLabel = $("[data-tcat-label]");
  var tmore = $("[data-tmore]");
  var tempty = $("[data-tempty]");
  var tState = { cat: "all", q: "", all: false };
  var onCardsShown = null; // set in the motion part to animate newly shown cards

  function applyCards() {
    var q = tState.q.trim().toLowerCase();
    var filtering = q !== "" || tState.cat !== "all";
    var shown = [], extra = 0;
    tcards.forEach(function (c, i) {
      var match = (tState.cat === "all" || (c.dataset.cat || "").split(" ").indexOf(tState.cat) !== -1) &&
        (!q || (c.dataset.search || "").indexOf(q) !== -1);
      var beyond = !filtering && !tState.all && i >= 6; // same as FIRST_SHOWN in AllWork.tsx
      var wasVisible = !c.classList.contains("is-hidden") && !c.classList.contains("is-more");
      c.classList.toggle("is-hidden", !match);
      c.classList.toggle("is-more", match && beyond);
      if (match && beyond) extra++;
      if (match && !beyond && !wasVisible) shown.push(c);
    });
    if (tmore) tmore.hidden = extra === 0;
    if (tempty) tempty.hidden = tcards.some(function (c) { return !c.classList.contains("is-hidden"); });
    if (onCardsShown && shown.length) onCardsShown(shown);
    refresh();
  }

  if (tsearch) tsearch.addEventListener("input", function () { tState.q = tsearch.value; applyCards(); });
  // Next.js: the category control is now the Liquid Glass select (components/sections/CategorySelect.tsx)
  window.addEventListener("tcat:change", function (e) { tState.cat = e.detail || "all"; applyCards(); });
  if (tmore) tmore.addEventListener("click", function () { tState.all = true; applyCards(); });

  if (tcatBtn && tcatMenu) {
    var catItems = $$("[data-filter]", tcatMenu);
    function setMenu(open) {
      tcatMenu.hidden = !open;
      tcatBtn.setAttribute("aria-expanded", open);
      if (open) (catItems.filter(function (b) { return b.getAttribute("aria-checked") === "true"; })[0] || catItems[0]).focus();
    }
    tcatBtn.addEventListener("click", function () { setMenu(tcatMenu.hidden); });
    catItems.forEach(function (b, i) {
      b.addEventListener("click", function () {
        catItems.forEach(function (x) { x.setAttribute("aria-checked", x === b); });
        tState.cat = b.dataset.filter;
        tcatLabel.textContent = tState.cat === "all" ? "All categories" : b.textContent.trim();
        setMenu(false); tcatBtn.focus();
        applyCards();
      });
      b.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          catItems[(i + (e.key === "ArrowDown" ? 1 : catItems.length - 1)) % catItems.length].focus();
        }
      });
    });
    document.addEventListener("click", function (e) { if (!tcatMenu.hidden && !e.target.closest(".tcat")) setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !tcatMenu.hidden) { setMenu(false); tcatBtn.focus(); } });
  }

  /* quick look loads the card's full-page screenshot on demand */
  function loadFull(card, cb) {
    var full = $(".tcard__full", card);
    if (!full) return;
    if (full.getAttribute("src")) { if (cb) cb(full); return; }
    full.addEventListener("load", function () {
      var ratio = full.naturalHeight / full.naturalWidth || 4;
      card.style.setProperty("--dur", Math.min(9, Math.max(3, ratio * 1.1)).toFixed(1) + "s");
      if (cb) cb(full);
    }, { once: true });
    full.src = full.dataset.src;
  }

  /* quick look: whole page screenshot inside a browser window */
  var tlook = $("[data-tlook]");
  if (tlook && typeof tlook.showModal === "function") {
    var lookImg = $("[data-tlook-img]", tlook);
    var lookTitle = $("#tlook-title");
    var lookLink = $("[data-tlook-link]", tlook);
    var lookBody = $(".tlook__body", tlook);
    var lookFrom = null;
    $$("[data-look]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var card = btn.closest(".tcard");
        var link = $(".tcard__link", card);
        var title = card.dataset.title || "";
        lookFrom = btn;
        lookTitle.textContent = title;
        lookLink.href = link.href;
        setLabelText(lookLink, link.dataset.label || "Visit site");
        lookImg.alt = "Full page screenshot of " + title;
        lookImg.src = $(".tcard__shot", card).src; // instant, sharp version replaces it below
        loadFull(card, function (full) { lookImg.src = full.src; });
        lookBody.scrollTop = 0;
        tlook.showModal();
        if (lenis) lenis.stop();
      });
    });
    $("[data-tlook-close]", tlook).addEventListener("click", function () { tlook.close(); });
    tlook.addEventListener("click", function (e) { if (e.target === tlook) tlook.close(); });
    tlook.addEventListener("close", function () { if (lenis) lenis.start(); if (lookFrom) lookFrom.focus(); });
  } else {
    $$("[data-look]").forEach(function (btn) { btn.hidden = true; });
  }

  /* ---------- FAQ: smooth open / close (native <details> without JS) ---------- */
  $$(".faq__item").forEach(function (item) {
    var summary = $("summary", item);
    var panel = $(".faq__a", item);
    summary.addEventListener("click", function (e) {
      if (!animate) return;
      e.preventDefault();
      if (item.open) {
        gsap.to(panel, { height: 0, duration: 0.5, ease: "power3.inOut", onComplete: function () { item.open = false; gsap.set(panel, { clearProps: "height" }); refresh(); } });
      } else {
        item.open = true;
        gsap.fromTo(panel, { height: 0 }, { height: "auto", duration: 0.6, ease: "power3.out", onComplete: function () { gsap.set(panel, { clearProps: "height" }); refresh(); } });
      }
    });
  });

  /* ---------- project cards: scroll the full-page screenshot on hover ---------- */
  if (finePointer) {
    $$(".pcard").forEach(function (card) {
      var full = $(".pcard__full", card);
      var media = $(".pcard__media", card);
      if (!full || !media) return;
      var timer;
      function setDur() {
        var ratio = full.naturalHeight && full.naturalWidth ? full.naturalHeight / full.naturalWidth : 4;
        card.style.setProperty("--dur", Math.min(9, Math.max(3, ratio * 1.1)).toFixed(1) + "s");
      }
      card.addEventListener("mouseenter", function () {
        if (!full.getAttribute("src")) {
          full.addEventListener("load", setDur, { once: true });
          full.src = full.dataset.src;
        }
        clearTimeout(timer);
        timer = setTimeout(function () { card.classList.add("is-scrolling"); }, 120);
      });
      card.addEventListener("mouseleave", function () { clearTimeout(timer); card.classList.remove("is-scrolling"); });
    });
  }

  function refresh() { if (hasGSAP) ScrollTrigger.refresh(); }

  /* ---------- footer light beam: load its script only near the footer ---------- */
  (function () {
    var stage = $(".footer__stage");
    if (!stage || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting) return;
      io.disconnect();
      import("./footer-glow").then(function (m) { m.initFooterGlow(); });
    }, { rootMargin: "600px 0px" });
    io.observe(stage);
  })();

  /* ---------- links to other pages: the page transition ---------- */
  initPageCover(animate);

  /* ---------- stop here without GSAP or with reduced motion ---------- */
  if (!animate) {
    doc.classList.remove("anim", "is-covered", "cover-on"); // the inline head script turns it on early; no motion here
    var ld = $(".loader");
    if (ld) ld.remove();
    return;
  }

  /* =======================================================================
     PART 2 · MOTION (GSAP + ScrollTrigger)
     ===================================================================== */
  gsap.registerPlugin(ScrollTrigger);
  doc.classList.add("anim");
  doc.dataset.motion = "1"; // tells the inline head script the preloader is running
  body.classList.add("is-loading");
  if (lenis) lenis.stop();

  var isDesk = window.matchMedia("(min-width: 901px)").matches;
  var small = !isDesk;

  /* ---------- split titles into masked characters ----------
     Keeps nested elements (like the italic serif word) intact and gives the
     heading an aria-label so screen readers still hear whole words. */
  function splitChars(root) {
    if (root.dataset.split) return;
    root.dataset.split = "1";
    if (!root.hasAttribute("aria-label") && !root.closest("[aria-label]")) root.setAttribute("aria-label", root.textContent.replace(/\s+/g, " ").trim());
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 1) { walk(n); return; }
        if (n.nodeType !== 3 || !n.textContent.trim()) return;
        var frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
          var w = document.createElement("span");
          w.className = "w";
          w.setAttribute("aria-hidden", "true");
          part.split("").forEach(function (ch) {
            var c = document.createElement("span");
            c.className = "c";
            c.textContent = ch;
            w.appendChild(c);
          });
          frag.appendChild(w);
        });
        node.replaceChild(frag, n);
      });
    })(root);
  }
  // the contact title holds two split rows: label the heading as a whole
  var ct = $(".contact__title");
  if (ct) ct.setAttribute("aria-label", "Have a project? Let's build it.");
  $$(".split").forEach(splitChars);

  /* gradient accent words: give every letter its slice of one shared gradient */
  function gradChars() {
    $$(".split .serif").forEach(function (el) {
      var box = el.getBoundingClientRect();
      el.style.setProperty("--gw", box.width + "px");
      $$(".c", el).forEach(function (c) {
        c.style.setProperty("--gx", (c.getBoundingClientRect().left - box.left) + "px");
      });
    });
  }
  gradChars();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(gradChars);
  window.addEventListener("resize", gradChars);

  /* ---------- reveal engine ----------
     Checks real positions every scroll frame, so nothing can stay hidden
     because of stale trigger positions (lazy images, fonts, pinned sections). */
  var pending = [];
  function whenVisible(el, fn, line) { if (el) pending.push({ el: el, fn: fn, line: line || 0.9 }); }
  // atOnce: everything on the first screen goes straight to its finished state (page transition)
  function checkPending(atOnce) {
    if (!pending.length || body.classList.contains("is-loading")) return;
    var vh = window.innerHeight, n = 0;
    pending = pending.filter(function (p) {
      var top = p.el.getBoundingClientRect().top;
      if (atOnce === true && top < vh) {
        var tween = p.fn(0);
        if (tween && tween.progress) tween.progress(1);
        return false;
      }
      if (top < vh * p.line) { p.fn(Math.min(n++, 5) * 0.08); return false; }
      return true;
    });
  }
  var queued = false;
  function queueCheck() { if (queued) return; queued = true; requestAnimationFrame(function () { queued = false; checkPending(); }); }
  window.addEventListener("scroll", queueCheck, { passive: true });
  window.addEventListener("resize", queueCheck);

  /* ---------- opening of the page ----------
     Home page, opened directly: preloader, then the hero.
     Any page under the grid of the page transition: the first screen is put in its finished state
     behind the grid, then the grid is undrawn and uncovers it (page-cover.ts). */
  var covered = doc.classList.contains("cover-on");
  var fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  function unlockPage() {
    body.classList.remove("is-loading");
    ScrollTrigger.refresh();
    if (lenis) lenis.start();
    checkPending();
  }
  function showPage() {
    body.classList.remove("is-loading");
    ScrollTrigger.refresh();
    if (lenis) lenis.start();
    // a link to a section of another page ("/#gallery"): go there while the grid still covers everything
    var target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (target) goTo(target);
    setTimeout(function () { checkPending(true); uncover(); }, target ? 500 : 40);
  }
  // the sections above the target still settle for a moment (pinned parts, images), so the
  // position is set again a few times, unless the visitor has started to scroll
  function goTo(target) {
    var free = false;
    ["wheel", "touchstart", "pointerdown", "keydown"].forEach(function (ev) { window.addEventListener(ev, function () { free = true; }, { once: true, passive: true }); });
    var go = function () {
      if (free) return;
      if (lenis) lenis.scrollTo(target, { immediate: true, force: true }); else target.scrollIntoView();
    };
    go();
    [120, 400, 900, 1600, 2400].forEach(function (ms) { setTimeout(go, ms); });
  }
  if (home) heroIntro();
  else {
    Promise.race([fontsReady, new Promise(function (res) { setTimeout(res, 1200); })]).then(covered ? showPage : unlockPage);
  }

  function heroIntro() {
  /* ---------- hero start state ---------- */
  var heroWords = $$(".hero__word");
  /* one continuous name gradient: each word shifts its background by its own left offset */
  function setWordOffsets() { heroWords.forEach(function (w) { w.style.setProperty("--wx", w.offsetLeft + "px"); }); }
  setWordOffsets();
  window.addEventListener("resize", setWordOffsets);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(setWordOffsets);
  var loader = $(".loader");
  var imgReady = new Promise(function (res) {
    var im = $(".hero__portrait img");
    if (!im || im.complete) return res();
    im.addEventListener("load", res);
    im.addEventListener("error", res);
    setTimeout(res, 1500);
  });
  // coming from another page: no preloader and no entrance, the finished hero is uncovered by the grid
  if (covered) {
    if (loader) loader.remove();
    Promise.all([imgReady, fontsReady]).then(showPage);
    return;
  }
  gsap.set(heroWords, { yPercent: 70, opacity: 0 });
  gsap.set(".hero__portrait img", { yPercent: 28 });
  gsap.set(".tile", { opacity: 0, scale: 0.6 });
  gsap.set([".hero__intro > *", ".hero__actions > *", ".hero__note", ".nav"], { opacity: 0, y: 24 });

  /* ---------- preloader → intro ----------
     The grid of the page transition: drawn around the word, then taken away the same way it came. */
  var loaderBox = $(".loader__text");
  var loaderText = $$(".loader__lead, .loader__words");
  var steps = Math.max($$(".loader__word").length - 1, 0);
  var grid = createMenuGrid(loader, $(".loader__grid"), { cells: "page", maxDpr: 1.5 });
  var gridAt = { t: 0 };
  var drawGrid = function () { grid.draw(gridAt.t); };
  // the word gets the row nearest to the middle of the screen, and as many cells as it is wide
  function placeWord() {
    var l = grid.lines(), w = loader.clientWidth, h = loader.clientHeight;
    var half = (loaderText[1].getBoundingClientRect().right - loaderText[0].getBoundingClientRect().left) / 2 + 16;
    var row = 0;
    var off = function (j) { return Math.abs((l.ys[j] + l.ys[j + 1]) / 2 - h / 2); };
    for (var j = 1; j < l.ys.length - 1; j++) if (off(j) < off(row)) row = j;
    var left = Math.max.apply(null, l.xs.filter(function (x) { return x <= w / 2 - half; }).concat(0));
    var right = Math.min.apply(null, l.xs.filter(function (x) { return x >= w / 2 + half; }).concat(w));
    gsap.set(loaderBox, { left: left + 1, right: w - right, top: l.ys[row] + 1, height: l.ys[row + 1] - l.ys[row] - 1 });
  }
  function measureLoader() { grid.measure(); placeWord(); }
  measureLoader();
  fontsReady.then(placeWord); // it is as wide as its font; the grid stays as it is, it is being drawn
  window.addEventListener("resize", measureLoader);
  var stopKeys = function (e) { if (["ArrowDown", "PageDown", "End", " "].indexOf(e.key) >= 0) e.preventDefault(); };
  window.addEventListener("keydown", stopKeys); // the page must not scroll behind the preloader
  // the text fades in while the stack scrolls through every word in one smooth move, then holds
  var textDone = new Promise(function (res) {
    gsap.timeline({ onComplete: res })
      .to(gridAt, { t: grid.duration, duration: grid.duration, ease: "none", onUpdate: drawGrid }, 0)
      .to(loaderText, { opacity: 1, duration: 1, ease: "power1.out" }, 0.3)
      .to(".loader__stack", { yPercent: -100 * steps / (steps + 1), duration: 1.5, ease: "power3.inOut" }, 0.5)
      .to({}, { duration: 0.4 });
  });
  // the grid covers the page until the text has played and the hero photo and fonts are ready
  Promise.all([textDone, imgReady, fontsReady]).then(intro);

  function intro() {
    var tl = gsap.timeline({
      onComplete: function () {
        window.removeEventListener("scroll", hurry);
        window.removeEventListener("resize", measureLoader);
        if (loader) loader.remove();
      }
    });
    // Scrolling is free as soon as the grid is out of the way; the hero finishes its entrance
    // on its own. (Waiting for the whole entrance kept the page locked for about two more seconds.)
    function unlock() {
      window.removeEventListener("keydown", stopKeys);
      unlockPage();
      window.addEventListener("scroll", hurry, { passive: true });
    }
    // Scrolled before the entrance is over: finish it quickly. The note is handed over at once,
    // because the scroll parallax fades the same element.
    function hurry() {
      if (window.scrollY < 4) return;
      window.removeEventListener("scroll", hurry);
      noteIn.kill(); // only this tween: the parallax has its own one on the note
      gsap.set(".hero__note", { opacity: 1, clearProps: "transform" });
      tl.timeScale(3);
    }
    var OPEN = 0.15; // the word leaves first …
    var time = grid.duration / 1.15; // … then the grid, a little slower than between two pages
    var noteIn = gsap.to(".hero__note", { opacity: 1, y: 0, duration: 1.1, ease: "expo.out", clearProps: "transform" });
    tl.to(loaderBox, { opacity: 0, duration: 0.3, ease: "power2.in" }, 0)
      .call(function () { drawGrid(); loader.classList.add("is-open"); }, null, OPEN) // from here on only the canvas covers the page
      .to(gridAt, { t: 0, duration: time, ease: "none", onUpdate: drawGrid }, OPEN)
      .call(unlock, null, OPEN + time)
      // the hero comes in behind the grid, so every cell that empties already shows a piece of it
      .to(".hero__portrait img", { yPercent: 0, duration: 1.5, ease: "expo.out", clearProps: "transform" }, OPEN + 0.1)
      .to(heroWords, { yPercent: 0, opacity: 1, duration: 1.3, stagger: 0.12, ease: "expo.out" }, OPEN + 0.25)
      .fromTo(".hero__face", { rotate: -200, scale: 0.7 }, { rotate: 0, scale: 1, duration: 1.7, ease: "expo.out", clearProps: "transform" }, "<")
      .to([".hero__intro > *", ".hero__actions > *", ".nav"], { opacity: 1, y: 0, stagger: 0.07, duration: 1.1, ease: "expo.out", clearProps: "transform" }, OPEN + 0.12)
      .to(".tile", { opacity: 1, scale: 1, duration: 0.9, stagger: { each: 0.05, from: "random" }, ease: "back.out(1.7)", clearProps: "scale" }, OPEN + 0.45)
      .add(noteIn, OPEN + 0.8);
  }
  } // heroIntro

  /* ---------- scroll progress ---------- */
  gsap.to(".progress span", { scaleX: 1, ease: "none", scrollTrigger: { trigger: body, start: "top top", end: "bottom bottom", scrub: 0.3 } });

  /* ---------- hero: pinned scroll parallax (desktop) ----------
     The portrait rises, the name lifts while its outlined echoes fan out
     below it, and the tool tiles fly off one after another. */
  function heroParallax() {
    var stage = $(".hero__stage");
    if (!stage) return null;
    var tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: ".hero", start: "top top", end: "+=110%", pin: stage, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true }
    });
    tl.fromTo(".hero__portrait", { yPercent: 12, scale: 0.95 }, { yPercent: -4, scale: 1.04, duration: 1 }, 0)
      .fromTo(".hero__name", { yPercent: 0, scale: 1 }, { yPercent: -28, scale: 0.94, duration: 1 }, 0)
      .to(".hero__glow", { scale: 1.3, opacity: 0.5, duration: 1 }, 0)
      .to(".hero__grid", { yPercent: -12, opacity: 0, duration: 1 }, 0)
      .to(".hero__meteors", { yPercent: -12, opacity: 0, duration: 1 }, 0)
      .fromTo(".hero__note", { opacity: 1, y: 0 }, { opacity: 0, y: -30, duration: 0.3, immediateRender: false }, 0.1)
      .to(".hero__bar", { opacity: 0, y: 40, duration: 0.45 }, 0.55);
    $$(".hero__echo").forEach(function (el, i) {
      tl.fromTo(el, { yPercent: 0, opacity: 0 }, { yPercent: (i + 1) * 34, opacity: 0.9 - i * 0.25, duration: 0.8 }, 0.05 + i * 0.06);
    });
    // Tiles leave up and to the left, front tiles first, at slightly uneven speeds.
    function seeded(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
    var sr = stage.getBoundingClientRect();
    var tiles = $$(".tile");
    var ang = 60 * Math.PI / 180, ux = -Math.cos(ang), uy = -Math.sin(ang);
    var rects = tiles.map(function (el) { return el.getBoundingClientRect(); });
    var lowest = Math.max.apply(null, rects.map(function (r) { return r.bottom; })) - sr.top;
    var dist = (lowest + 180) / -uy;
    var order = tiles.map(function (el, i) {
      var r = rects[i];
      return { el: el, lead: (r.left + r.width / 2) * ux + (r.top + r.height / 2) * uy };
    }).sort(function (p, q) { return q.lead - p.lead; });
    var start = 0, dur = 0.62;
    order.forEach(function (o, k) {
      if (k) { start += 0.008 + seeded(k + 7) * 0.03; dur = Math.min(1 - start, dur + seeded(k + 17) * 0.035); }
      tl.fromTo(o.el, { x: 0, y: 0 }, { x: dist * ux, y: dist * uy, duration: dur, ease: "power1.in" }, start);
      tl.fromTo($(".tile__face", o.el), { opacity: 1 }, { opacity: 0, duration: dur * 0.3 }, start + dur * 0.7);
    });
    return tl;
  }
  if (home) gsap.matchMedia().add("(min-width: 901px)", function () {
    var tl = heroParallax();
    return function () {
      if (tl) { if (tl.scrollTrigger) tl.scrollTrigger.kill(true); tl.kill(); }
      gsap.set([".hero__portrait", ".hero__name", ".hero__echo", ".tile", ".tile__face", ".hero__bar", ".hero__glow", ".hero__grid", ".hero__meteors", ".hero__note"], { clearProps: "transform,opacity" });
    };
  });

  /* hero glow and portrait lean toward the pointer */
  if (home && finePointer) {
    var glow = $(".hero__glow");
    var gx = gsap.quickTo(glow, "x", { duration: 1.4, ease: "power3" });
    var gy = gsap.quickTo(glow, "y", { duration: 1.4, ease: "power3" });
    var nameX = gsap.quickTo(".hero__name", "x", { duration: 1.6, ease: "power3" });
    $(".hero").addEventListener("mousemove", function (e) {
      var dx = e.clientX - window.innerWidth / 2, dy = e.clientY - window.innerHeight / 2;
      gx(dx * 0.35); gy(dy * 0.35); nameX(dx * -0.02);
    });
  }

  /* ---------- section titles: character reveal ---------- */
  $$(".split").forEach(function (t) {
    var cs = $$(".c", t);
    gsap.set(cs, { yPercent: 115 });
    whenVisible(t, function () { return gsap.to(cs, { yPercent: 0, duration: 1.15, stagger: 0.022, ease: "power3.out", onComplete: function () { t.classList.add("is-revealed"); startTitleFaces(t); } }); }, 0.92);
  });

  /* ---------- generic reveals (phones get a plain fade) ---------- */
  $$("[data-reveal]").forEach(function (el) {
    whenVisible(el, function (d) {
      el.classList.add("is-in");
      if (small) return gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.9, ease: "sine.out" });
      return gsap.fromTo(el, { opacity: 0, y: 24 }, { opacity: 1, y: 0, delay: d * 1.5, duration: 1.2, ease: "power3.out", clearProps: "transform" });
    }, small ? 1.05 : 0.9);
  });

  /* handwritten notes pop in, eyebrows slide in */
  $$(".hand").forEach(function (n) {
    if (n.closest(".hero")) return;
    gsap.set(n, small ? { opacity: 0 } : { opacity: 0, scale: 0.6 });
    whenVisible(n, function () {
      return gsap.to(n, small ? { opacity: 1, duration: 0.9, delay: 0.2 } : { opacity: 1, scale: 1, duration: 1, delay: 0.25, ease: "back.out(1.6)", clearProps: "scale" });
    }, 0.92);
  });
  $$(".eyebrow").forEach(function (e) {
    if (e.closest(".hero")) return;
    gsap.set(e, { opacity: 0, x: -16 });
    whenVisible(e, function () { return gsap.to(e, { opacity: 1, x: 0, duration: 1, ease: "power3.out" }); }, 0.94);
  });

  /* Light sections are styled in CSS ([data-theme="light"]) and stay light;
     there is no scroll-driven page colour change any more. */

  /* ---------- about statement: letter-by-letter fill + photo reveal on scroll ----------
     Split into words + characters. Every character starts faint (opacity .2)
     and turns solid one after another as the paragraph scrolls through the
     viewport (scrubbed, so scrolling back up fades them again).
     - characters, not whole words: at 66px a whole word switching on reads
       as a jump; a short run of letters fading together reads as a sweep
     - opacity, not colour: no colour maths and repaint on every frame
     - each letter fades over 10 letters' worth of scroll (duration 1,
       stagger .1), so the edge of the fill is a soft gradient
     - the small photo inside the sentence sits on the same scrubbed
       timeline: it opens (clip + scale + untilt) exactly when the fill
       reaches it, and closes again when scrolling back up
     - split only after the web fonts have loaded, so line breaks and the
       ScrollTrigger start/end points don't move afterwards */
  var faces = $$(".about__face");
  var FACE_FROM = { clipPath: "inset(50% 50% 50% 50% round 30%)", scale: 0.4, rotate: -18 }; // CSS keeps its own -6deg tilt
  var FACE_TO = { clipPath: "inset(0% 0% 0% 0% round 30%)", scale: 1, rotate: 0 };
  faces.forEach(function (face) {
    gsap.set(face, FACE_FROM);
    var img = face.querySelector("img");
    if (img) gsap.set(img, { scale: 1.6 });
  });

  if (typeof window.SplitText !== "undefined") {
    gsap.registerPlugin(SplitText);
    var initStatementFill = function () {
      $$("[data-split-color]").forEach(function (el) {
        var split = SplitText.create(el, { type: "words,chars", wordsClass: "word", charsClass: "char" });
        var STEP = 0.1;
        var tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 50%", scrub: 0.6 }
        });
        tl.fromTo(split.chars, { opacity: 0.2 }, { opacity: 1, duration: 1, ease: "none", stagger: STEP }, 0);

        $$(".about__face", el).forEach(function (face) {
          // start the reveal when the letters just before the photo start filling
          var before = split.chars.filter(function (c) {
            return c.compareDocumentPosition(face) & Node.DOCUMENT_POSITION_FOLLOWING;
          }).length;
          var at = Math.max(0, before - 3) * STEP;
          var img = face.querySelector("img");
          tl.fromTo(face, FACE_FROM, Object.assign({ duration: 1.6, ease: "power3.out" }, FACE_TO), at);
          if (img) tl.fromTo(img, { scale: 1.6 }, { scale: 1, duration: 1.9, ease: "power3.out" }, at);
        });
      });
      ScrollTrigger.refresh();
    };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(initStatementFill);
    else initStatementFill();
  }

  /* photos outside a split statement (or if SplitText is missing): one-off
     clip reveal when they come into view */
  faces.forEach(function (face) {
    if (face.closest("[data-split-color]") && typeof window.SplitText !== "undefined") return;
    var img = face.querySelector("img");
    whenVisible(face, function (d) {
      var tl = gsap.timeline({ delay: (d || 0) + 0.15 });
      tl.to(face, Object.assign({ duration: 1.1, ease: "expo.out", clearProps: "clipPath,scale,rotate" }, FACE_TO), 0);
      if (img) tl.to(img, { scale: 1, duration: 1.4, ease: "expo.out", clearProps: "scale" }, 0);
    }, 0.85);
  });

  /* ---------- counters ---------- */
  // The real number stays in the HTML. It only drops to 0 at the moment the
  // count-up starts, so if the animation never runs (slow phone, reduced
  // motion, script error) the page still shows the right number, never "0".
  $$("[data-count]").forEach(function (el) {
    var end = parseInt(el.dataset.count, 10);
    if (isNaN(end)) return;
    var finalText = el.textContent;
    whenVisible(el, function () {
      var o = { v: 0 };
      gsap.to(o, {
        v: end, duration: 1.8, ease: "power3.out",
        onUpdate: function () { el.textContent = Math.round(o.v); },
        onComplete: function () { el.textContent = finalText; }
      });
    }, 0.95);
  });

  /* ---------- marquee: endless loop that speeds up and skews with scroll velocity ---------- */
  var track = $(".marquee__track");
  if (track) {
    var loop = gsap.to(track, { xPercent: -50, ease: "none", duration: 28, repeat: -1 });
    var dir = 1;
    ScrollTrigger.create({
      trigger: ".marquee", start: "top bottom", end: "bottom top",
      onUpdate: function (self) {
        var v = self.getVelocity();
        if (v !== 0) dir = v > 0 ? 1 : -1;
        var boost = 1 + Math.min(Math.abs(v) / 300, 5);
        gsap.to(loop, { timeScale: dir * boost, duration: 0.2, overwrite: true, onComplete: function () { gsap.to(loop, { timeScale: dir, duration: 1.2, ease: "power2.out" }); } });
        gsap.to(".marquee__item span", { skewX: gsap.utils.clamp(-8, 8, v / -250), duration: 0.4, overwrite: true });
      }
    });
  }

  /* ---------- work: horizontal pinned scroll (desktop) ---------- */
  var mm = gsap.matchMedia();
  if ($(".work__pin")) mm.add("(min-width: 901px)", function () {
    var pin = $(".work__pin");
    var tr = $(".work__track");
    var cards = $$(".pcard", tr);
    var dist = function () { return Math.max(0, tr.scrollWidth - window.innerWidth); };
    var tween = gsap.to(tr, {
      x: function () { return -dist(); }, ease: "none",
      scrollTrigger: { trigger: pin, start: "top top", end: function () { return "+=" + dist(); }, pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 }
    });
    // each screenshot drifts inside its frame as the track moves
    $$(".pcard__cover", tr).forEach(function (img) {
      gsap.fromTo(img, { xPercent: -5 }, { xPercent: 5, ease: "none", scrollTrigger: { trigger: img.closest(".pcard"), containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
    });
    // cards rise in with a clip reveal
    gsap.set(cards, { y: 70, opacity: 0 });
    gsap.set($$(".pcard__media", tr), { clipPath: "inset(18% 0% 0% 0% round 22px)" });
    whenVisible(pin, function () {
      gsap.to(cards, { y: 0, opacity: 1, stagger: 0.1, duration: 1.3, ease: "power3.out" });
      // from and to must use the same value format, or GSAP can't blend them and the clip snaps open at the end
      gsap.fromTo($$(".pcard__media", tr), { clipPath: "inset(18% 0% 0% 0% round 22px)" }, { clipPath: "inset(0% 0% 0% 0% round 22px)", stagger: 0.1, duration: 1.4, ease: "expo.out" });
    }, 0.8);
    return function () { gsap.set(cards.concat($$(".pcard__media", tr)), { clearProps: "all" }); };
  });

  /* ---------- all work grid: cards rise in as they reach the screen ---------- */
  function riseCards(list, now) {
    list.forEach(function (c, i) {
      gsap.set(c, { opacity: 0, y: 60 });
      var go = function (d) { gsap.to(c, { opacity: 1, y: 0, delay: now ? i * 0.06 : d * 1.4, duration: 1.1, ease: "power3.out", clearProps: "transform,opacity" }); };
      if (now) go(0); else whenVisible(c, go, 0.95);
    });
  }
  riseCards(tcards.filter(function (c) { return !c.classList.contains("is-more"); }));
  onCardsShown = function (list) { riseCards(list, true); };

  /* ---------- resume: a meteor runs down the timeline line with the scroll ---------- */
  $$(".timeline").forEach(function (t) {
    // percentages, not px: the head always ends on the very end of the line, whatever the tail length or line height
    gsap.fromTo($(".timeline__line i", t),
      { top: "0%", yPercent: -100 },
      { top: "100%", yPercent: -100, ease: "none", scrollTrigger: { trigger: t, start: "top 75%", end: "bottom 70%", scrub: true } });
  });

  /* ---------- off screen gallery: 3D ring lives in gallery-ring.js ---------- */

  /* ---------- contact photo: image reveal + slow parallax ---------- */
  var cardImg = $(".contact__card img");
  if (cardImg) {
    gsap.set(".contact__card", { clipPath: "inset(100% 0 0 0 round 28px)" });
    whenVisible($(".contact__card"), function () { return gsap.to(".contact__card", { clipPath: "inset(0% 0 0 0 round 28px)", duration: 1.2, ease: "expo.inOut" }); }, 0.95);
    gsap.fromTo(cardImg, { yPercent: -6, scale: 1.12 }, { yPercent: 6, scale: 1.12, ease: "none", scrollTrigger: { trigger: ".contact__card", start: "top bottom", end: "bottom top", scrub: true } });
  }

  /* ---------- footer: the navy haze fades in as the footer scrolls into view ---------- */
  var footer = $(".footer");
  if (footer) {
    // opacity and scale only: the GPU can do both without repainting the footer
    gsap.fromTo($(".footer__haze", footer), { opacity: 0, scaleX: 0.7, scaleY: 0.25 }, {
      opacity: 1, scaleX: 1, scaleY: 1, ease: "none",
      scrollTrigger: { trigger: footer, start: "top bottom", end: "bottom bottom", scrub: 1, invalidateOnRefresh: true }
    });
  }

  /* ---------- magnetic buttons ---------- */
  if (finePointer) {
    $$("[data-magnetic]").forEach(function (el) {
      var xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, .4)" });
      var yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, .4)" });
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.3);
        yTo((e.clientY - r.top - r.height / 2) * 0.4);
      });
      el.addEventListener("mouseleave", function () { xTo(0); yTo(0); });
    });
  }

  /* custom cursor lives in assets/js/cursor.js */

  /* ---------- keep trigger positions honest ---------- */
  onWindowLoad(function () { ScrollTrigger.refresh(); }); // Next.js: may run after "load" already fired
  if ("ResizeObserver" in window) {
    var lastH = 0, rt;
    new ResizeObserver(function () {
      var h = doc.scrollHeight;
      if (Math.abs(h - lastH) < 2) return;
      lastH = h;
      clearTimeout(rt);
      rt = setTimeout(function () { ScrollTrigger.refresh(); checkPending(); }, 200);
    }).observe(body);
  }
}
