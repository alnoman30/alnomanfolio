import ResumePage from "@/components/pages/ResumePage";
import SiteShell from "@/components/site/SiteShell";
import { pageJsonLd, pageMeta } from "@/lib/page-meta";

const SEO = {
  path: "/resume",
  title: "Resume of Abdullah Al Noman | Web Developer in Dhaka",
  description:
    "Experience, projects, education and skills of Abdullah Al Noman, a web developer in Dhaka working with React, Next.js, Laravel and Tailwind CSS. View or download the PDF.",
} as const;

export const metadata = pageMeta(SEO);

export default function Page() {
  return (
    <SiteShell path={SEO.path} jsonLd={pageJsonLd(SEO, "Resume", "WebPage")}>
      <ResumePage />
    </SiteShell>
  );
}
