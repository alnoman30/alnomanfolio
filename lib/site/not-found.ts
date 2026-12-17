// @ts-nocheck
// Ported 1:1 from the inline script of the original 404.html (typed out path, starfield,
// Lottie cat, press H to fly home, entrance). Type-checking is off for this file only.
export function initNotFound(): void {
        "use strict";
        var doc = document.documentElement;
        var $ = function (s) { return document.querySelector(s); };
        var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
        var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        var hasGSAP = typeof window.gsap !== "undefined";
        var motion = hasGSAP && !reduce;

        $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

        /* ---- show the broken path, typed out ---- */
        var raw = decodeURIComponent(location.pathname || "/");
        if (raw === "/404" || raw === "/404.html") raw = "/this-page";
        var pathEl = $("#bad-path");
        if (motion) {
          pathEl.textContent = "";
          var i = 0;
          setTimeout(function type() {
            pathEl.textContent = raw.slice(0, ++i);
            if (i < raw.length) setTimeout(type, 45 + Math.random() * 50);
          }, 900);
        } else {
          pathEl.textContent = raw;
        }

        /* ---- starfield ---- */
        var stars = $(".e404__stars");
        var count = window.innerWidth < 700 ? 40 : 90;
        for (var s = 0; s < count; s++) {
          var st = document.createElement("i");
          st.style.left = Math.random() * 100 + "%";
          st.style.top = Math.random() * 100 + "%";
          st.style.setProperty("--s", (Math.random() < .85 ? 1 + Math.random() * 1.5 : 2.5 + Math.random()) + "px");
          st.style.setProperty("--o", (.2 + Math.random() * .6).toFixed(2));
          st.style.setProperty("--d", (2.5 + Math.random() * 4).toFixed(2) + "s");
          st.style.setProperty("--dl", (-Math.random() * 5).toFixed(2) + "s");
          st.dataset.depth = (Math.random() * 1.6 + .2).toFixed(2);
          stars.appendChild(st);
        }

        /* ---- Lottie: "404 error page with cat" by Abdul Latif (LottieFiles, Lottie Simple License) ---- */
        var planet = $("#planet");
        var box = $("#lottie-404");
        var anim = null;
        if (window.lottie) {
          var lottie = window.lottie;
          anim = lottie.loadAnimation({
            container: box, renderer: "svg", loop: true, autoplay: !reduce,
            path: "/assets/lottie/404-cat.json",
            rendererSettings: { preserveAspectRatio: "xMidYMid meet" }
          });
          anim.addEventListener("data_ready", function () {
            var d = anim.animationData;
            if (d && d.w && d.h) box.style.aspectRatio = d.w + " / " + d.h;
            if (reduce) anim.goToAndStop(Math.round(anim.totalFrames / 3), true);
          });
          anim.addEventListener("data_failed", function () { planet.classList.add("is-failed"); });
        } else {
          planet.classList.add("is-failed");
        }

        /* ---- press H to fly home ---- */
        var key = $("#key-h");
        document.addEventListener("keydown", function (e) {
          if ((e.key === "h" || e.key === "H") && !e.metaKey && !e.ctrlKey && !e.altKey) {
            key.classList.add("is-down");
            if (hasGSAP && !reduce) {
              gsap.to(".e404__code", { y: -40, scale: .9, opacity: 0, duration: .45, ease: "power3.in" });
              setTimeout(function () { location.href = "/"; }, 420);
            } else {
              location.href = "/";
            }
          }
        });

        if (!motion) return;

        /* ---- entrance ---- */
        gsap.from(".e404__code", { opacity: 0, scale: .9, y: 30, duration: 1.2, ease: "power4.out", delay: .1 });
        gsap.from(".e404__rise:not(.e404__code)", { opacity: 0, y: 26, duration: 1, ease: "power4.out", stagger: .07, delay: .25, clearProps: "transform" });

        if (!fine) return;

        /* ---- magnetic buttons (same as the home page) ---- */
        $$("[data-magnetic]").forEach(function (el) {
          var xTo = gsap.quickTo(el, "x", { duration: .6, ease: "elastic.out(1, .4)" });
          var yTo = gsap.quickTo(el, "y", { duration: .6, ease: "elastic.out(1, .4)" });
          el.addEventListener("mousemove", function (e) {
            var r = el.getBoundingClientRect();
            xTo((e.clientX - r.left - r.width / 2) * .3);
            yTo((e.clientY - r.top - r.height / 2) * .4);
          });
          el.addEventListener("mouseleave", function () { xTo(0); yTo(0); });
        });

        /* custom cursor: /assets/js/cursor.js */
      }
