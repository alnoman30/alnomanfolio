import ToolsPage from "@/components/pages/ToolsPage";
import SiteShell from "@/components/site/SiteShell";
import { pageJsonLd, pageMeta } from "@/lib/page-meta";

const SEO = {
  path: "/tools",
  title: "Tools | Abdullah Al Noman, Web Developer",
  description: "A shelf of small, handy tools for people who build websites, collected by Abdullah Al Noman, a web developer in Dhaka.",
} as const;

export const metadata = pageMeta(SEO);

export default function Page() {
  return (
    <SiteShell path={SEO.path} jsonLd={pageJsonLd(SEO, "Tools", "CollectionPage")}>
      <ToolsPage />
    </SiteShell>
  );
}
