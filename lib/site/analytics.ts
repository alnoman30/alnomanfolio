// @ts-nocheck
// Ported 1:1 from the original vanilla script (assets/js/analytics.js) so every animation and
// interaction behaves exactly as before. Type-checking is off for this file only; the
// behaviour is unchanged apart from the small Next.js notes marked "Next.js:".
/* Google Analytics 4 (gtag.js) + a few custom events.
   Put your GA4 Measurement ID below (Admin → Data streams → Web → Measurement ID).
   Nothing is loaded while the ID is still the placeholder, or on localhost. */
export function initAnalytics(): void {
  var GA_ID = "G-JVXKW3DMFP";

  if (!/^G-[A-Z0-9]+$/.test(GA_ID) || GA_ID === "G-XXXXXXXXXX") return;
  var host = location.hostname;
  if (!host || host === "localhost" || host === "127.0.0.1") return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", GA_ID);

  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(s);

  var SOCIAL = {
    "github.com/alnoman30": "github",
    "linkedin.com": "linkedin",
    "instagram.com": "instagram",
    "facebook.com": "facebook"
  };

  function text(el) {
    return (el && el.textContent ? el.textContent : "").replace(/\s+/g, " ").trim().slice(0, 80);
  }

  function projectName(a) {
    var n = a.querySelector(".prow__name");
    if (n) return text(n);
    var card = a.closest(".pcard");
    var meta = card && card.querySelector(".pcard__meta span");
    if (meta) return text(meta);
    return a.hostname + a.pathname;
  }

  // One delegated listener catches every link, including ones added later.
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var href = a.getAttribute("href") || "";

    if (href.indexOf("mailto:") === 0) {
      gtag("event", "contact_click", { method: "email", link_text: text(a) });
      return;
    }
    if (href.indexOf("tel:") === 0) {
      gtag("event", "contact_click", { method: "phone", link_text: text(a) });
      return;
    }
    if (/resume.*\.pdf$/i.test(href)) {
      gtag("event", "resume_download", { link_text: text(a) });
      return;
    }
    if (a.closest(".pcard, .prow")) {
      gtag("event", "project_click", { project_name: projectName(a), link_url: a.href });
      return;
    }
    for (var key in SOCIAL) {
      if (a.href.indexOf(key) !== -1) {
        var section = a.closest("section, footer, header");
        gtag("event", "social_click", {
          network: SOCIAL[key],
          location: section ? (section.id || section.tagName.toLowerCase()) : "page"
        });
        return;
      }
    }
  }, true);
}
