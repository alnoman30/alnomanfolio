// @ts-nocheck
// Ported 1:1 from the original vanilla script (assets/js/chat-popup.js) so every animation and
// interaction behaves exactly as before. Type-checking is off for this file only; the
// behaviour is unchanged apart from the small Next.js notes marked "Next.js:".
import { TOOLS } from "@/lib/tools";

/* ==========================================================================
   CHAT ASSISTANT with a WhatsApp hand-off  (assets/css/chat-popup.css)
   A small chat window that answers common questions on the spot
   (services, stack, past work, the free tools, hiring) and walks a visitor through a
   short project brief. Everything they say is then handed to WhatsApp
   (or email) as a ready-to-send message, so the real conversation
   continues with Noman directly.
   No backend and no third-party widget: plain JS, nothing is sent
   anywhere until the visitor taps "Send".
   Every answer below is taken from the content of this site.
   ========================================================================== */
export function initChatPopup(): void {
  "use strict";

  var WA_NUMBER = "8801741619995";              // the phone number in the contact section
  var EMAIL = "alnomaan30@gmail.com";
  var AVATAR = "/assets/images/noman-main-hero-chat.webp?v=2";
  var SITE = "alnoman.vercel.app";
  var CV = "/assets/resume/Abdullah-Al-Noman-Resume.pdf";
  var GITHUB = "https://github.com/alnoman30";
  var LINKEDIN = "https://www.linkedin.com/in/abdullah-al-noman30/";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var touch = !window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- small helpers ---------- */
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, reduce ? Math.min(ms, 120) : ms); }); }

  var ICON = {
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43 2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.24 9.43-9.44 9.43m8.03-17.47A11.28 11.28 0 0 0 12.05.7C5.79.7.7 5.79.7 12.05c0 2 .52 3.95 1.52 5.67L.6 23.3l5.71-1.5a11.33 11.33 0 0 0 5.73 1.47h.01c6.25 0 11.34-5.1 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>'
  };

  /* ---------- what the assistant knows (taken from the site itself) ---------- */
  var ANSWERS = {
    figma: "Yes. I turn Figma designs into clean, responsive HTML, Tailwind CSS and JavaScript that looks right on every screen, with smooth animation (GSAP, Lenis) where it helps.",
    react: "I build fast, component-based front ends with React, Next.js and Tailwind CSS, for landing pages, dashboards and full web apps.",
    laravel: "Yes. I build full-stack features with Laravel, PHP and MySQL: product catalogues, carts and checkout, admin panels and blogs. Aahari, Ultras and Clickverse on this site are built that way.",
    shopify: "Yes. I set up and customise Shopify stores so your products look good and buying is quick and simple.",
    ai: "I use AI tools and prompt engineering to build faster, and I build AI features into web apps. OpenLoop and MemoryVault AI on this site are AI apps I built with Next.js, Supabase and Gemini, and both understand Bangla and English.",
    stack: "My main stack is HTML, Tailwind CSS and JavaScript, with GSAP, Splide.js and Lenis for smooth animation. For bigger projects I use React, Next.js and Laravel, plus Shopify for online stores. Not sure which fits? Tell me about the project and I'll suggest one.",
    seo: "I build mobile-first layouts with semantic HTML, keep images light and pages fast, and follow accessibility basics, so the site works well for every visitor and is ready for good SEO.",
    remote: "Yes. I'm based in Dhaka and work remotely with clients worldwide over email, chat and video calls.",
    team: "Yes. At Getweb Inc. I work with the team as a Web Developer, AI Shopify Store & Product Builder and Junior Sales Development Representative, so I talk with clients as well as write code. I use Git and GitHub for every project."
  };
  var WORK = [
    { name: "Aahari", type: "Restaurant ordering website · React, Laravel 12", url: "https://aahari.vercel.app/" },
    { name: "Social Media Image Resizer", type: "Free image tool · React, TypeScript", url: "https://social-media-image-resizer.vercel.app/" },
    { name: "OpenLoop", type: "AI personal assistant · Next.js, Gemini", url: "https://openloop-alnoman.vercel.app/" },
    { name: "MemoryVault AI", type: "AI document vault · Next.js, Supabase", url: "https://memoryvault-ai-alnoman30s-projects.vercel.app/" },
    { name: "Tormuz", type: "Startup agency website · Tailwind CSS", url: "https://alnoman30.github.io/Tormuz/" }
  ];

  /* ---------- availability, by the time in Dhaka ---------- */
  function dhakaHour() {
    try {
      return parseInt(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hour12: false, timeZone: "Asia/Dhaka" }).format(new Date()), 10);
    } catch (e) { return new Date().getUTCHours() + 6; }
  }
  function online() { var h = dhakaHour() % 24; return h >= 9 && h < 23; }

  /* ---------- build the launcher now, the window on first open ---------- */
  var root = el("div", "wchat");
  root.setAttribute("data-open", "false");
  var launch = el("button", "wchat__launch",
    '<img src="' + AVATAR + '" alt="" width="62" height="62" decoding="async">' +
    '<span class="wchat__icon wchat__icon--chat">' + ICON.chat + "</span>" +
    '<span class="wchat__icon wchat__icon--close">' + ICON.close + "</span>" +
    '<span class="wchat__dot" aria-hidden="true"></span>');
  launch.type = "button";
  launch.setAttribute("aria-label", "Chat with Noman");
  launch.setAttribute("aria-expanded", "false");
  launch.setAttribute("aria-controls", "wchat-panel");
  root.appendChild(launch);

  var panel, log, chipsBox, form, input, built = false;
  var brief = {};
  var expecting = null;        // what the next typed message answers: 'name', 'notes', 'message' or null
  var busy = Promise.resolve();

  function build() {
    if (built) return;
    built = true;
    var on = online();
    panel = el("section", "wchat__panel");
    panel.id = "wchat-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Chat with Abdullah Al Noman");
    panel.setAttribute("data-lenis-prevent", "");
    panel.innerHTML =
      '<header class="wchat__head">' +
        '<span class="wchat__avatar"><img src="' + AVATAR + '" alt="" width="42" height="42"><i class="' + (on ? "is-on" : "") + '"></i></span>' +
        '<span class="wchat__who"><strong>Al Noman</strong>' +
          '<span class="wchat__status">' + (on ? "Online · replies within an hour" : "Away · replies by morning (Dhaka)") + "</span></span>" +
        '<a class="wchat__wa" href="https://wa.me/' + WA_NUMBER + '" target="_blank" rel="noopener" aria-label="Open WhatsApp">' + ICON.wa + "<span>WhatsApp</span></a>" +
        '<button type="button" class="wchat__x" aria-label="Close chat">' + ICON.close + "</button>" +
      "</header>" +
      '<div class="wchat__log" role="log" aria-live="polite"></div>' +
      '<div class="wchat__chips"></div>' +
      '<form class="wchat__form" autocomplete="off">' +
        '<input type="text" name="m" maxlength="400" placeholder="Type a message…" aria-label="Message">' +
        '<button type="submit" aria-label="Send">' + ICON.send + "</button>" +
      "</form>" +
      '<p class="wchat__foot">Chats continue on WhatsApp · <a href="mailto:' + EMAIL + '">Email instead</a></p>';
    root.appendChild(panel);
    log = panel.querySelector(".wchat__log");
    chipsBox = panel.querySelector(".wchat__chips");
    form = panel.querySelector(".wchat__form");
    input = form.querySelector("input");
    panel.querySelector(".wchat__x").addEventListener("click", close);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = input.value.trim();
      if (!v) return;
      input.value = "";
      typed(v);
    });
    start();
  }

  /* ---------- messages ---------- */
  function scrollDown() { log.scrollTop = log.scrollHeight; }
  function bubble(who, html) {
    var row = el("div", "wchat__msg wchat__msg--" + who);
    row.appendChild(el("div", "wchat__bubble", html));
    log.appendChild(row);
    scrollDown();
    return row;
  }
  // the assistant "types" for a moment, longer for longer messages
  function say(html, extra) {
    busy = busy.then(function () {
      var dots = el("div", "wchat__msg wchat__msg--bot wchat__msg--typing", '<div class="wchat__bubble"><i></i><i></i><i></i></div>');
      log.appendChild(dots); scrollDown();
      var len = html.replace(/<[^>]+>/g, "").length;
      return wait(Math.min(1300, 380 + len * 9)).then(function () {
        dots.remove();
        var row = bubble("bot", html);
        if (extra) row.appendChild(extra);
        scrollDown();
      });
    });
    return busy;
  }
  function me(text) { bubble("me", esc(text)); }
  function chips(list) {
    busy = busy.then(function () {
      chipsBox.innerHTML = "";
      list.forEach(function (c, i) {
        var b = el("button", "wchat__chip" + (c.primary ? " wchat__chip--primary" : ""), esc(c.label));
        b.type = "button";
        b.style.setProperty("--i", i);
        b.addEventListener("click", function () {
          chipsBox.innerHTML = "";
          if (!c.silent) me(c.label);
          c.go();
        });
        chipsBox.appendChild(b);
      });
      scrollDown();
    });
  }
  function ask(kind, placeholder) {
    expecting = kind;
    busy.then(function () {
      input.placeholder = placeholder;
      if (!touch) input.focus();
    });
  }
  function back() { return { label: "Back", go: function () { menu(); } }; }

  /* ---------- the hand-off ---------- */
  function message() {
    var lines = ["Hi Noman! I found you on your website."];
    var rows = [["Project", brief.type], ["Design", brief.design], ["Budget", brief.budget], ["Timeline", brief.time], ["Name", brief.name], ["Details", brief.notes], ["Message", brief.message]];
    var body = rows.filter(function (r) { return r[1]; }).map(function (r) { return r[0] + ": " + r[1]; });
    if (body.length) lines.push("", body.join("\n"));
    lines.push("", "(Sent from " + SITE + ")");
    return lines.join("\n");
  }
  function handoff(intro) {
    var text = message();
    var wa = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text);
    var mail = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Project enquiry" + (brief.type ? ": " + brief.type : "")) + "&body=" + encodeURIComponent(text);
    var card = el("div", "wchat__card",
      '<pre class="wchat__preview">' + esc(text) + "</pre>" +
      '<a class="wchat__go" href="' + wa + '" target="_blank" rel="noopener">' + ICON.wa + "<span>Send on WhatsApp</span></a>" +
      '<a class="wchat__alt" href="' + mail + '">' + ICON.mail + "<span>Email it instead</span></a>");
    say(intro || "Here's your message. Tap the button and WhatsApp opens with it ready to send.", card);
    chips([{ label: "Start over", go: restart }, { label: "Ask something else", go: menu }]);
  }

  /* ---------- the conversation ---------- */
  function start() {
    say("Assalamu alaikum! 👋 I'm Noman, a web developer from Dhaka.");
    say("I build websites, web apps and Shopify stores, and use AI tools to ship them faster. What can I help you with?");
    menu(true);
  }
  function menu(first) {
    expecting = null;
    if (input) input.placeholder = "Type a message…";
    if (!first) say("What else would you like to know?");
    chips([
      { label: "🚀 Start a project", go: project },
      { label: "🛠 What do you build?", go: services },
      { label: "🗂 See my work", go: work },
      { label: "🧰 Free tools", go: tools },
      { label: "💼 Hiring for a role?", go: hiring },
      { label: "💬 Talk to Noman", go: talk },
      { label: "📄 View Resume", go: cv }
    ]);
  }
  function restart() { brief = {}; say("Sure, let's start again."); menu(true); }

  function pick(key, list, next) {
    chips(list.map(function (v) { return { label: v, go: function () { brief[key] = v; next(); } }; }));
  }
  function project() {
    brief = {};
    say("Great, let's plan it. What are you building?");
    pick("type", ["Business website", "Landing page", "Shopify store", "Web app", "Figma to code", "Website redesign", "AI feature"], design);
  }
  function design() {
    say("Do you already have a design?");
    pick("design", ["Yes, in Figma", "I have reference sites", "No, I need design too"], budget);
  }
  function budget() {
    say("What budget do you have in mind? A rough range is fine.");
    pick("budget", ["Under $100", "$100 – $500", "$500 – $1,500", "$1,500+", "Not sure yet"], time);
  }
  function time() {
    say("And when would you like it live?");
    pick("time", ["As soon as possible", "In 2–4 weeks", "In 1–2 months", "I'm flexible"], name);
  }
  function name() {
    say("Nice. What's your name?");
    ask("name", "Your name…");
  }
  function notes() {
    say("Thanks, " + esc(brief.name) + "! Anything else I should know? Pages, features or a link to your current site.");
    ask("notes", "Pages, features, links…");
    chips([{ label: "Skip", go: function () { expecting = null; finish(); } }]);
  }
  function finish() {
    expecting = null;
    input.placeholder = "Type a message…";
    handoff("All set! Here's your brief. Send it on WhatsApp and I'll reply with the next steps.");
  }

  function services() {
    var card = el("div", "wchat__plans",
      "<div><b>Figma to code</b><span>Responsive HTML, Tailwind CSS and JavaScript</span></div>" +
      "<div><b>React interfaces</b><span>Landing pages, dashboards and web apps</span></div>" +
      "<div><b>Laravel back ends</b><span>Catalogues, carts, checkout, admin panels, blogs</span></div>" +
      "<div><b>Shopify stores</b><span>Store setup and customisation</span></div>" +
      "<div><b>AI tools &amp; automation</b><span>AI features in web apps, faster builds</span></div>");
    say("From a single landing page to a full-stack web app:", card);
    say("Pick one, or hand me the whole build, from design file to launch.");
    chips([{ label: "Start a project", go: project, primary: true }, { label: "Which stack fits me?", go: function () { topic("stack"); } }, back()]);
  }
  function work() {
    var list = el("div", "wchat__work", WORK.map(function (w) {
      return '<a href="' + w.url + '" target="_blank" rel="noopener"><b>' + esc(w.name) + "</b><span>" + esc(w.type) + "</span>" + ICON.arrow + "</a>";
    }).join(""));
    say("A few things I built, all live:", list);
    say('There are 13 projects on the <a href="/work">Work page</a>, and more code on <a href="' + GITHUB + '" target="_blank" rel="noopener">GitHub</a>.');
    chips([{ label: "Start a project", go: project, primary: true }, back()]);
  }
  /* ---------- the free tools (lib/tools.ts) ---------- */
  function toolLinks(list, cls) {
    return el("div", cls, list.map(function (t) {
      return '<a href="/tools/' + t.slug + '"><b>' + esc(t.name).replace("/", "/<wbr>") + "</b>" + (cls === "wchat__work" ? "<span>" + esc(t.does) + "</span>" + ICON.arrow : "") + "</a>";
    }).join(""));
  }
  function tools() {
    say("I made " + TOOLS.length + " free tools for web work. They run in your browser, with no sign-up:", toolLinks(TOOLS, "wchat__tools"));
    say('Pick one, or tell me what you need, like “compress an image”. They are all on the <a href="/tools">Tools page</a> too.');
    chips([{ label: "Start a project", go: project, primary: true }, back()]);
  }
  function foundTools(list) {
    say(list.length === 1 ? "Yes, I have a free tool for that. It runs in your browser:" : "Yes, these free tools can help. They run in your browser:", toolLinks(list, "wchat__work"));
    chips([{ label: "See all tools", go: tools, primary: true }, { label: "Start a project", go: project }, back()]);
  }
  // Which tools a typed message asks for. A word that belongs to one tool only ("json", "webp") is enough.
  // Otherwise there has to be something to do ("compress", "convert") and two words that fit the tool.
  var PLAIN = /^(to|css|code|page|color|box|generator|checker|tester|formatter|converter|optimizer|encoder|decoder|reorder)$/;
  var TASK = /\b(convert|compress|minify|optimi[sz]e|shrink|resize|encode|decode|format|beautify|validate|rearrange|rotate|merge|check)/;
  function wordsOf(s) { return (s.toLowerCase().match(/[a-z0-9]+/g) || []).map(function (w) { return w.length > 3 ? w.replace(/s$/, "") : w; }); }
  function matchTools(t) {
    // about a project or the resume, not about a tool
    if (/laravel|php|mysql|back[- ]?end|react|next\.?js|shopify|figma|web ?site|web ?app|resume|résumé|\bcv\b/.test(t)) return [];
    var said = wordsOf(t);
    var has = function (w) { return said.indexOf(w) !== -1; };
    var named = TOOLS.filter(function (x) { return wordsOf(x.name).some(function (w) { return !PLAIN.test(w) && has(w); }); });
    if (named.length) return named;
    if (!TASK.test(t)) return [];
    var best = 2, found = [];
    TOOLS.forEach(function (x) {
      var hits = wordsOf(x.name + " " + x.find).filter(function (w, i, all) { return all.indexOf(w) === i && has(w); }).length;
      if (hits > best) { best = hits; found = [x]; } else if (hits === best) found.push(x);
    });
    return found;
  }

  function hiring() {
    say("Yes, I'm looking for a full-time on-site role as a Website Developer or Sales Development Representative (SDR) in Dhaka, and I'm open to hybrid work too.");
    say('Right now I work at Getweb Inc. as a Junior Web Developer &amp; SDR. My resume and <a href="' + LINKEDIN + '" target="_blank" rel="noopener">LinkedIn</a> have the details.');
    chips([{ label: "View Resume", go: cv, primary: true }, { label: "Talk to Noman", go: talk }, back()]);
  }
  function cv() {
    var card = el("div", "wchat__card",
      '<a class="wchat__go wchat__go--cv" href="' + CV + '" target="_blank" rel="noopener">' + ICON.doc + "<span>View Resume (PDF)</span></a>");
    say("Here's my resume: experience, education and the tools I use.", card);
    chips([{ label: "Start a project", go: project, primary: true }, back()]);
  }
  function talk() {
    say("Sure! Tell me in a line what you need, and I'll open WhatsApp with your message.");
    ask("message", "What do you need?");
  }

  // typed messages: answer the open question, or match a known topic
  function typed(v) {
    me(v);
    chipsBox.innerHTML = "";
    if (expecting === "name") { brief.name = v.slice(0, 60); expecting = null; notes(); return; }
    if (expecting === "notes") { brief.notes = v; finish(); return; }
    if (expecting === "message") { brief.message = v; expecting = null; handoff(); return; }
    var t = v.toLowerCase();
    if (/\b(hi|hello|hey|salam|assalam|hola)\b/.test(t) && t.length < 25) { say("Hello! 👋 How can I help?"); menu(true); return; }
    if (/\b(job|hire you|hiring|vacancy|recruit|on-?site|full[- ]?time|role|position|join|interview|sdr)\b/.test(t)) return hiring();
    var fits = matchTools(t);
    if (fits.length) return foundTools(fits.slice(0, 3));
    // "your tools" are the free ones; "what tools do you use" is about the stack
    if (/\btools?\b/.test(t) && !/\bai\b|\byou (use|know|work)|tech|stack|language|framework/.test(t)) return tools();
    if (/shopify|e-?commerce|store|shop\b/.test(t)) return topic("shopify");
    if (/\bai\b|chat ?bot|gpt|openai|gemini|automation|prompt/.test(t)) return topic("ai");
    if (/laravel|php|mysql|backend|back[- ]end|database|admin panel|api/.test(t)) return topic("laravel");
    if (/react|next\.?js|nextjs|dashboard|web ?app/.test(t)) return topic("react");
    if (/figma|\bxd\b|psd|design/.test(t)) return topic("figma");
    if (/seo|speed|fast|google|rank|mobile|responsive|accessib/.test(t)) return topic("seo");
    if (/stack|tech|tools?\b|language|framework|wordpress|webflow|tailwind|gsap/.test(t)) return topic("stack");
    if (/team|git\b|github|getweb|experience/.test(t)) return topic("team");
    if (/abroad|outside|usa|uk|europe|uae|remote|international|country/.test(t)) return topic("remote");
    if (/\bcv\b|resume|résumé/.test(t)) return cv();
    if (/portfolio|work|projects?|example|sample/.test(t)) return work();
    if (/service|what do you (do|build)|offer/.test(t)) return services();
    if (/whatsapp|call|talk|contact|phone|number|email/.test(t)) { brief.message = v; return handoff(); }
    brief.message = v;
    handoff("Good question! I'll answer this one myself. Send it on WhatsApp:");
  }
  function topic(k) {
    say(ANSWERS[k]);
    chips([{ label: "Start a project", go: project, primary: true }, { label: "Talk to Noman", go: talk }, back()]);
  }

  /* ---------- open / close ---------- */
  function open() {
    build();
    root.setAttribute("data-open", "true");
    launch.setAttribute("aria-expanded", "true");
    launch.setAttribute("aria-label", "Close chat");
    if (window.innerWidth <= 560) {
      document.documentElement.classList.add("wchat-lock");
      if (window.__lenis) window.__lenis.stop();
    }
    busy.then(function () { if (!touch) input.focus(); });
  }
  function close() {
    root.setAttribute("data-open", "false");
    launch.setAttribute("aria-expanded", "false");
    launch.setAttribute("aria-label", "Chat with Noman");
    document.documentElement.classList.remove("wchat-lock");
    if (window.__lenis) window.__lenis.start();
    launch.focus({ preventScroll: true });
  }
  launch.addEventListener("click", function () { root.getAttribute("data-open") === "true" ? close() : open(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && root.getAttribute("data-open") === "true") close(); });
  function mount() {
    document.body.appendChild(root);
    // show the launcher once the intro loader is gone
    var ready = function () { return !document.body.classList.contains("is-loading") && !document.querySelector(".loader"); };
    var reveal = function () { root.classList.add("is-ready"); };
    if (ready()) return reveal();
    var tries = 0;
    (function check() {
      if (ready() || tries > 60) reveal();
      else { tries++; setTimeout(check, 250); }
    })();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
}
