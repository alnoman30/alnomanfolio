import structuredData from "@/lib/structured-data.json";

import IconSprite from "@/components/site/IconSprite";
import Preloader from "@/components/site/Preloader";
import PageEffects from "@/components/site/PageEffects";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import TalkModal from "@/components/site/TalkModal";
import MemojiDialog from "@/components/site/MemojiDialog";
import SiteScripts from "@/components/site/SiteScripts";

import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Toss from "@/components/sections/Toss";
import FeaturedWork from "@/components/sections/FeaturedWork";
import AllWork from "@/components/sections/AllWork";
import Resume from "@/components/sections/Resume";
import Gallery from "@/components/sections/Gallery";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";

/* Show the preloader from the very first paint (the site scripts start after
   hydration, so waiting for them would let the homepage flash first).
   If the scripts never start, drop it again after 8s. */
const EARLY_MOTION = `(function (d) {
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  d.classList.add("anim");
  setTimeout(function () {
    if (d.dataset.motion) return;
    d.classList.remove("anim");
  }, 8000);
})(document.documentElement);`;

export default function Home() {
  return (
    <>
      {/* hero photo: the LCP image, fetched before anything else */}
      <link
        rel="preload"
        href="/assets/images/noman-main-hero.webp?v=3"
        as="image"
        fetchPriority="high"
        imageSrcSet="/assets/images/noman-main-hero-800.webp?v=3 800w, /assets/images/noman-main-hero.webp?v=3 1127w"
        imageSizes="(max-width: 900px) min(100vw, 520px), min(96vh, 64vw)"
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      {/* runs while the page is parsed, before the first paint (home page only, as before) */}
      <script dangerouslySetInnerHTML={{ __html: EARLY_MOTION }} />
      <a className="skip-link" href="#main">Skip to content</a>
      <IconSprite />
      <Preloader />
      <PageEffects />
      <Header />

      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Toss />
        <FeaturedWork />
        <AllWork />
        <Resume />
        <Gallery />
        <Faq />
        <Contact />
      </main>

      <Footer />
      <TalkModal />
      <MemojiDialog />
      <SiteScripts />
    </>
  );
}
