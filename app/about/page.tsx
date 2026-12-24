import AboutPage from "@/components/pages/AboutPage";
import SiteShell from "@/components/site/SiteShell";
import { pageJsonLd, pageMeta } from "@/lib/page-meta";

const SEO = {
  path: "/about",
  title: "About Abdullah Al Noman | Web Developer in Dhaka",
  description:
    "Who Abdullah Al Noman is: a web developer from Dhaka who started with the front end, moved on to React, Next.js and Laravel, and now builds apps with AI inside.",
} as const;

export const metadata = pageMeta(SEO);

export default function Page() {
  return (
    <SiteShell path={SEO.path} jsonLd={pageJsonLd(SEO, "About", "ProfilePage", { mainEntity: { "@type": "Person", "@id": "https://alnoman.vercel.app/#person", name: "Abdullah Al Noman", url: "https://alnoman.vercel.app/", jobTitle: "Web Developer", image: "https://alnoman.vercel.app/assets/images/noman-about.webp" } })}>
      <AboutPage />
    </SiteShell>
  );
}
