import { notFound } from "next/navigation";
import ToolPage from "@/components/pages/ToolPage";
import SiteShell from "@/components/site/SiteShell";
import { pageJsonLd, pageMeta } from "@/lib/page-meta";
import { TOOLS } from "@/lib/tools";

/* One page per tool of lib/tools.ts */
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => TOOLS.map(({ slug }) => ({ slug }));

async function load(params: Props["params"]) {
  const { slug } = await params;
  const tool = TOOLS.find((t) => t.slug === slug);
  if (!tool) notFound();
  const seo = {
    path: `/tools/${tool.slug}`,
    title: `${tool.name} | Tools by Abdullah Al Noman`,
    description: `${tool.name}, one of the small web tools by Abdullah Al Noman, a web developer in Dhaka, Bangladesh.`,
  } as const;
  return { tool, seo };
}

export const generateMetadata = async ({ params }: Props) => pageMeta((await load(params)).seo);

export default async function Page({ params }: Props) {
  const { tool, seo } = await load(params);
  return (
    <SiteShell path={seo.path} jsonLd={pageJsonLd(seo, tool.name, "WebPage")}>
      <ToolPage tool={tool} />
    </SiteShell>
  );
}
