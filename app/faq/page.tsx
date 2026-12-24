import FaqPage from "@/components/pages/FaqPage";
import SiteShell from "@/components/site/SiteShell";
import { FAQ_JSON_LD } from "@/lib/faq";
import { pageJsonLd, pageMeta } from "@/lib/page-meta";

const SEO = {
  path: "/faq",
  title: "FAQ | Working with Abdullah Al Noman, Web Developer",
  description:
    "Answers about working with Abdullah Al Noman: how to start a project, which technology you need, Figma designs, Shopify stores, AI, remote work and on-site roles in Dhaka.",
} as const;

export const metadata = pageMeta(SEO);

export default function Page() {
  return (
    <SiteShell path={SEO.path} jsonLd={pageJsonLd(SEO, "FAQ", "FAQPage", { mainEntity: FAQ_JSON_LD })}>
      <FaqPage />
    </SiteShell>
  );
}
