"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

import { initAnalytics } from "@/lib/site/analytics";
import { initMain } from "@/lib/site/main";
import { initCursor } from "@/lib/site/cursor";
import { initDoodleFaces } from "@/lib/site/doodle-faces";
import { initHeroMemoji } from "@/lib/site/hero-memoji";
import { initMusicPlayer } from "@/lib/site/music-player";
import { initMemojiDialog } from "@/lib/site/memoji-dialog";
import { initTalkModal } from "@/lib/site/talk-modal";
import { initHowdyPopup } from "@/lib/site/howdy-popup";
import { initClickSound } from "@/lib/site/click-sound";
import { initToss } from "@/lib/site/toss";
import { initContactGradient } from "@/lib/site/contact-gradient";
import { initChatPopup } from "@/lib/site/chat-popup";
import { initServiceStack } from "@/lib/site/service-stack";
import { initInnerPages } from "@/lib/site/inner-pages";
import { initAboutPage } from "@/lib/site/about-page";
import { initTextRoll } from "@/lib/site/text-roll";
import { initToolCards } from "@/lib/site/tool-cards";
import { initToolSearch } from "@/lib/site/tool-search";
import { initWorkFilter } from "@/lib/site/work-filter";
import { onWindowLoad } from "@/lib/site/ready";

declare global {
  interface Window {
    gsap?: typeof gsap;
    ScrollTrigger?: typeof ScrollTrigger;
    SplitText?: typeof SplitText;
    Lenis?: typeof Lenis;
    __lenis?: Lenis | null;
    __siteBooted?: boolean;
  }
}

/**
 * Starts every page behaviour once, after React has put the server-rendered
 * markup on the page. Same order as the old <script defer> tags, so the
 * animations run exactly as on the HTML site.
 */
export default function SiteScripts() {
  useEffect(() => {
    // The scripts wire up the DOM directly; run them only once per page load
    // (React Strict Mode runs effects twice in development).
    if (window.__siteBooted) return;
    window.__siteBooted = true;

    // the original scripts read these as globals
    window.gsap = gsap;
    window.ScrollTrigger = ScrollTrigger;
    window.SplitText = SplitText;
    window.Lenis = Lenis;
    gsap.registerPlugin(ScrollTrigger, SplitText);

    initAnalytics();
    initMain();
    initDoodleFaces();
    initHeroMemoji();
    initCursor();
    initMusicPlayer();
    initTalkModal();
    initMemojiDialog();
    initHowdyPopup();
    initClickSound();
    initToss();
    initContactGradient();
    initChatPopup();
    initServiceStack();
    initInnerPages();
    initAboutPage();
    initToolCards();
    initToolSearch();
    initWorkFilter();
    initTextRoll();

    // the gallery is not needed for the first screen: load it after the page
    if (document.querySelector("[data-zwheel]")) onWindowLoad(() => {
      import("@/lib/site/gallery-wheel")
        .then((m) => m.initGalleryWheel())
        .finally(() => ScrollTrigger.refresh());
    });
  }, []);

  return null;
}
