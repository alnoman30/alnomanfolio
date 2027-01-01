import type { Viewport } from "next";
import SiteShell from "@/components/site/SiteShell";
import { HERO_MEMOJI, HERO_MEMOJI_SIZES, HERO_MEMOJI_SRCSET } from "@/lib/memojis";
import structuredData from "@/lib/structured-data.json";

import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Toss from "@/components/sections/Toss";
import FeaturedWork from "@/components/sections/FeaturedWork";
import AllWork from "@/components/sections/AllWork";
import Tools from "@/components/sections/Tools";
import Resume from "@/components/sections/Resume";
import Gallery from "@/components/sections/Gallery";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";

/* the hero is light, so the browser bar on phones is too; the other pages start dark (app/layout.tsx) */
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#fffffc" };

/* Home page ("/"). Title, description and share card come from app/layout.tsx.
   The Work page is app/work/page.tsx: every page.tsx has the same file name, so check the folder before replacing one. */
export default function Home() {
  return (
    <>
      {/* hero memoji: the LCP image, fetched before anything else */}
      <link
        rel="preload"
        href={HERO_MEMOJI}
        as="image"
        fetchPriority="high"
        imageSrcSet={HERO_MEMOJI_SRCSET}
        imageSizes={HERO_MEMOJI_SIZES}
      />
      {/* the font of the preloader and the hero name, so the word never changes its letters while it shows */}
      <link rel="preload" href="/assets/fonts/marcellus-400.woff2" as="font" type="font/woff2" crossOrigin="" />
      <SiteShell path="/" jsonLd={structuredData}>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Toss />
        <FeaturedWork />
        <AllWork />
        <Tools />
        <Resume />
        <Gallery />
        <Faq />
        <Contact />
      </SiteShell>
    </>
  );
}
