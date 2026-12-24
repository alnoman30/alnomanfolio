import SiteShell from "@/components/site/SiteShell";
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

/* Home page ("/"). Title, description and share card come from app/layout.tsx.
   The Work page is app/work/page.tsx: every page.tsx has the same file name, so check the folder before replacing one. */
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
