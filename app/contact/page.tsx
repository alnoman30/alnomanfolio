import ContactPage from "@/components/pages/ContactPage";
import SiteShell from "@/components/site/SiteShell";
import { pageJsonLd, pageMeta } from "@/lib/page-meta";

const SEO = {
  path: "/contact",
  title: "Contact Abdullah Al Noman | Web Developer in Dhaka",
  description:
    "Send Abdullah Al Noman a short brief about your website or web app, or book a 30-minute call. Based in Dhaka, Bangladesh, working with clients worldwide.",
} as const;

export const metadata = pageMeta(SEO);

export default function Page() {
  return (
    <SiteShell path={SEO.path} jsonLd={pageJsonLd(SEO, "Contact", "ContactPage")}>
      <ContactPage />
    </SiteShell>
  );
}
