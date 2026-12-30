import WorkPage from "@/components/pages/WorkPage";
import SiteShell from "@/components/site/SiteShell";
import { pageJsonLd, pageMeta } from "@/lib/page-meta";
import { PROJECTS } from "@/lib/projects";

const SEO = {
  path: "/work",
  title: "Work and Projects | Abdullah Al Noman, Web Developer",
  description:
    "Thirteen projects by Abdullah Al Noman: a restaurant ordering website, an image tool, two AI apps, Laravel builds and front ends in React and Tailwind. With live sites and source code.",
} as const;

export const metadata = pageMeta(SEO);

const list = {
  "@type": "ItemList",
  name: "Projects by Abdullah Al Noman",
  itemListElement: PROJECTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: p.href })),
};

export default function Page() {
  return (
    <SiteShell path={SEO.path} jsonLd={pageJsonLd(SEO, "Work", "CollectionPage", { mainEntity: list })}>
      <WorkPage />
    </SiteShell>
  );
}
