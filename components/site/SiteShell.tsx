/* Everything around the content that all pages share: header, menu, page transition,
   footer, dialogs and the scripts. */
import type { ReactNode } from "react";
import { HOME, type SitePath } from "@/lib/pages";
import Footer from "./Footer";
import Header from "./Header";
import HowdyPopup from "./HowdyPopup";
import IconSprite from "./IconSprite";
import MemojiDialog from "./MemojiDialog";
import PageCover from "./PageCover";
import PageEffects from "./PageEffects";
import Preloader from "./Preloader";
import SiteScripts from "./SiteScripts";
import TalkModal from "./TalkModal";

/* Runs while the page is parsed, before the first paint (the site scripts start after
   hydration, so waiting for them would let the page flash first).
   - home page, opened directly: the preloader
   - every other case: the page starts under the grid, and page-cover.ts takes it away
   If the scripts never start, everything is dropped again after 8s. */
const earlyMotion = (home: boolean) => `(function (d) {
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var cover = ${home ? "false" : "true"};
  try {
    var at = +sessionStorage.getItem("page-cover");
    sessionStorage.removeItem("page-cover");
    var nav = performance.getEntriesByType("navigation")[0];
    if (at && Date.now() - at < 20000 || nav && nav.type === "back_forward") cover = true;
  } catch (e) {}
  d.classList.add("anim");
  if (cover) d.classList.add("is-covered", "cover-on");
  setTimeout(function () {
    if (d.dataset.motion) return;
    d.classList.remove("anim", "is-covered", "cover-on");
  }, 8000);
})(document.documentElement);`;

/* Chromium fetches a page as soon as the pointer rests on its link, so it is there when the grid is drawn */
const PREFETCH = JSON.stringify({
  prefetch: [{ where: { and: [{ href_matches: "/*" }, { not: { href_matches: "/assets/*" } }] }, eagerness: "moderate" }],
});

export default function SiteShell({ path, jsonLd, children }: { path: SitePath; jsonLd?: unknown; children: ReactNode }) {
  const home = path === HOME.href;
  return (
    <>
      {jsonLd ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} /> : null}
      <script dangerouslySetInnerHTML={{ __html: earlyMotion(home) }} />
      <script type="speculationrules" dangerouslySetInnerHTML={{ __html: PREFETCH }} />
      <a className="skip-link" href="#main">Skip to content</a>
      <IconSprite />
      <PageCover />
      {home ? <Preloader /> : null}
      <PageEffects />
      <Header path={path} />
      <main id="main">{children}</main>
      <Footer />
      <TalkModal />
      <MemojiDialog />
      <HowdyPopup />
      <SiteScripts />
    </>
  );
}
