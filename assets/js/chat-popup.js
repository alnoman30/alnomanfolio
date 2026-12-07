/* ==========================================================================
   WELCOME CHAT POPUP
   Opens a few seconds after the intro loader finishes. Three messages type
   in one by one, then quick replies. Picking a reply shows a short answer
   and two links (contact section, email). The close button minimises it
   to a small avatar button; clicking that opens the chat again with the
   conversation kept. Auto-opens once per browser session; after that only
   the avatar button shows.
   ========================================================================== */
(function () {
  "use strict";

  var CONFIG = {
    name: "Al Noman",
    avatar: "assets/images/chat-avatar.webp",   // cropped from gallery/bob-marley-street-wall.webp
    status: "Web developer · Dhaka",
    delay: 60000,             // ms after the loader is gone (1 minute)
    messages: [
      "Assalamu alaikum! 👋",
      "Thanks for stopping by, it's really nice to have you here.",
      "Are you enjoying the site so far?"
    ],
    replies: [
      { label: "Loving it", answer: "That made my day, thank you! 😊" },
      { label: "It's nice", answer: "Thanks a lot! I keep improving it bit by bit." },
      { label: "Just looking around", answer: "Sure, take your time and look around. 👀" }
    ],
    outro: "If you ever need a website or web app, I'd be happy to help.",
    actions: [
      { label: "Start a project", href: "#contact", accent: true },
      { label: "Email me", href: "mailto:alnomaan30@gmail.com?subject=Hi%20Noman" }
    ],
    storageKey: "wchat-seen"
  };

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function seen() { try { return sessionStorage.getItem(CONFIG.storageKey) === "1"; } catch (e) { return false; } }
  function markSeen() { try { sessionStorage.setItem(CONFIG.storageKey, "1"); } catch (e) {} }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, reduce ? 0 : ms); }); }

  var root, body, footer, launcher, started = false;

  function build() {
    root = el("aside", "wchat");
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-label", "Message from " + CONFIG.name);
    root.setAttribute("data-lenis-prevent", "");

    var head = el("div", "wchat__head");
    var av = el("span", "wchat__avatar");
    var img = el("img");
    img.src = CONFIG.avatar; img.alt = ""; img.width = 46; img.height = 46;
    av.appendChild(img);
    var who = el("div");
    var name = el("p", "wchat__name", CONFIG.name);
    name.appendChild(el("span", "wchat__time", "just now"));
    who.appendChild(name);
    who.appendChild(el("p", "wchat__status", CONFIG.status));
    head.appendChild(av); head.appendChild(who);

    var close = el("button", "wchat__close");
    close.type = "button";
    close.setAttribute("aria-label", "Minimise chat");
    close.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    close.addEventListener("click", minimise);

    body = el("div", "wchat__body");
    body.setAttribute("aria-live", "polite");
    footer = el("div");

    root.appendChild(close); root.appendChild(head); root.appendChild(body); root.appendChild(footer);
    document.body.appendChild(root);

    // minimised state: a round avatar button in the same corner
    launcher = el("button", "wchat-launcher");
    launcher.type = "button";
    launcher.setAttribute("aria-label", "Open chat with " + CONFIG.name);
    var limg = el("img");
    limg.src = CONFIG.avatar; limg.alt = ""; limg.width = 58; limg.height = 58;
    launcher.appendChild(limg);
    launcher.addEventListener("click", open);
    document.body.appendChild(launcher);

    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && root.classList.contains("is-open")) minimise(); });
  }

  function scrollDown() { body.scrollTop = body.scrollHeight; }

  function typeMessage(text, mine) {
    if (mine) {
      body.appendChild(el("p", "wchat__msg wchat__msg--me", text));
      scrollDown();
      return Promise.resolve();
    }
    var dots = el("p", "wchat__msg wchat__typing");
    dots.setAttribute("aria-label", "typing");
    dots.innerHTML = "<span></span><span></span><span></span>";
    body.appendChild(dots); scrollDown();
    return wait(Math.min(1400, 500 + text.length * 18)).then(function () {
      dots.remove();
      body.appendChild(el("p", "wchat__msg", text));
      scrollDown();
      return wait(350);
    });
  }

  function series(list) {
    return list.reduce(function (p, t) { return p.then(function () { return typeMessage(t); }); }, Promise.resolve());
  }

  function showReplies() {
    footer.innerHTML = "";
    var hint = el("p", "wchat__hint");
    hint.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-1"/></svg>';
    hint.appendChild(document.createTextNode("Pick a quick reply"));
    var wrap = el("div", "wchat__replies");
    CONFIG.replies.forEach(function (r, i) {
      var b = el("button", "wchat__reply", r.label);
      b.type = "button";
      b.style.animationDelay = (i * 70) + "ms";
      b.addEventListener("click", function () { pick(r); });
      wrap.appendChild(b);
    });
    footer.appendChild(hint); footer.appendChild(wrap);
  }

  function pick(r) {
    footer.innerHTML = "";
    typeMessage(r.label, true)
      .then(function () { return wait(400); })
      .then(function () { return series([r.answer, CONFIG.outro]); })
      .then(showActions);
  }

  function showActions() {
    var wrap = el("div", "wchat__replies");
    wrap.style.marginTop = "14px";
    CONFIG.actions.forEach(function (a, i) {
      var link = el("a", "wchat__reply" + (a.accent ? " wchat__reply--accent" : ""), a.label);
      link.href = a.href;
      link.style.animationDelay = (i * 70) + "ms";
      link.addEventListener("click", function (e) {
        if (a.href.charAt(0) === "#") {
          var target = document.querySelector(a.href);
          if (target) {
            e.preventDefault();
            if (window.__lenis) window.__lenis.scrollTo(target, { offset: 0, duration: 1.4 });
            else target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
          }
        }
      });
      wrap.appendChild(link);
    });
    footer.appendChild(wrap);
  }

  function open() {
    if (!root) build();
    markSeen();
    launcher.classList.remove("is-shown");
    requestAnimationFrame(function () { root.classList.add("is-open"); });
    if (!started) {
      started = true;
      wait(500).then(function () { return series(CONFIG.messages); }).then(showReplies);
    }
  }

  function minimise() {
    root.classList.remove("is-open");
    launcher.classList.add("is-shown");
    launcher.focus({ preventScroll: true });
  }

  // already opened earlier in this session: only show the avatar button
  function showLauncher() {
    build();
    launcher.classList.add("is-shown");
  }

  // wait until the intro loader has been removed, then a few more seconds
  function start() {
    var tries = 0;
    (function check() {
      if (!document.querySelector(".loader") || tries > 40) {
        if (seen()) showLauncher();
        else setTimeout(open, CONFIG.delay);
      }
      else { tries++; setTimeout(check, 250); }
    })();
  }

  if (document.readyState === "complete") start();
  else window.addEventListener("load", start);
})();
