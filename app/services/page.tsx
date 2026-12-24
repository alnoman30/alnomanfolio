import ServicesPage from "@/components/pages/ServicesPage";
import SiteShell from "@/components/site/SiteShell";
import { pageJsonLd, pageMeta } from "@/lib/page-meta";
import { SERVICES } from "@/lib/services";

const SEO = {
  path: "/services",
  title: "Web Development Services | Abdullah Al Noman",
  description:
    "Figma to code, React interfaces, Laravel back ends, Shopify stores and AI features, built by Abdullah Al Noman, a web developer in Dhaka working with clients worldwide.",
} as const;

export const metadata = pageMeta(SEO);

const services = SERVICES.map((s) => ({
  "@type": "Service",
  "@id": `https://alnoman.vercel.app/services#${s.id}`,
  name: s.name,
  description: s.desc,
  provider: { "@id": "https://alnoman.vercel.app/#person" },
  areaServed: "Worldwide",
}));

export default function Page() {
  return (
    <SiteShell path={SEO.path} jsonLd={pageJsonLd(SEO, "Services", "WebPage", {}, services)}>
      <ServicesPage />
    </SiteShell>
  );
}
