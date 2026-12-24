import { notFound } from "next/navigation";
import ToolPage from "@/components/pages/ToolPage";
import SiteShell from "@/components/site/SiteShell";
import { pageJsonLd, pageMeta, SITE } from "@/lib/page-meta";
import { TOOL_CONTENT } from "@/lib/tool-content";
import { TOOLS } from "@/lib/tools";

/* One page per tool of lib/tools.ts. The texts come from lib/tool-content.ts */
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => TOOLS.map(({ slug }) => ({ slug }));

async function load(params: Props["params"]) {
  const { slug } = await params;
  const tool = TOOLS.find((t) => t.slug === slug);
  if (!tool) notFound();
  const content = TOOL_CONTENT[tool.slug];
  return { tool, content, seo: { path: `/tools/${tool.slug}`, ...content.seo } as const };
}

export const generateMetadata = async ({ params }: Props) => pageMeta((await load(params)).seo);

export default async function Page({ params }: Props) {
  const { tool, content, seo } = await load(params);
  const url = `${SITE}${seo.path}`;
  const jsonLd = pageJsonLd(seo, tool.name, "WebPage", { mainEntity: { "@id": `${url}#app` } }, [
    {
      "@type": "WebApplication",
      "@id": `${url}#app`,
      name: tool.name,
      url,
      description: content.lead,
      image: `${SITE}/assets/tools/${tool.slug}.webp`,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      featureList: content.can,
      author: { "@type": "Person", "@id": `${SITE}/#person`, name: "Abdullah Al Noman", url: `${SITE}/` },
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: content.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ]);
  return (
    <SiteShell path={seo.path} jsonLd={jsonLd}>
      <ToolPage tool={tool} />
    </SiteShell>
  );
}
