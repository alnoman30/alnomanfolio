import type { Metadata } from "next";
import { parentPage, type SitePath } from "./pages";

export const SITE = "https://alnoman.vercel.app";
export const OG_IMAGE = `${SITE}/assets/images/abdullah-al-noman-web-developer-thumbnail.jpg?v=10`;

type PageSeo = { path: SitePath; title: string; description: string };

/** Title, description, canonical and share card of one page (the rest comes from app/layout.tsx). */
export function pageMeta({ path, title, description }: PageSeo): Metadata {
  const url = `${SITE}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "Abdullah Al Noman",
      locale: "en_US",
      title,
      description,
      url,
      images: [
        {
          url: OG_IMAGE,
          secureUrl: OG_IMAGE,
          type: "image/jpeg",
          width: 1200,
          height: 630,
          alt: "Abdullah Al Noman, web developer in Dhaka, in front of his name with his tech stack",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: OG_IMAGE, alt: "Abdullah Al Noman, web developer in Dhaka, Bangladesh" }],
    },
  };
}

/** Structured data of one page: the page itself (tied to the site and the person) and its breadcrumb. */
export function pageJsonLd(
  { path, title, description }: PageSeo,
  label: string,
  type: "AboutPage" | "ProfilePage" | "CollectionPage" | "ContactPage" | "FAQPage" | "WebPage",
  extra: Record<string, unknown> = {},
  more: Record<string, unknown>[] = [],
) {
  const url = `${SITE}${path}`;
  const parent = parentPage(path);
  const trail = [{ name: "Home", item: `${SITE}/` }];
  if (parent && parent.href !== path) trail.push({ name: parent.label, item: `${SITE}${parent.href}` });
  trail.push({ name: label, item: url });
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: "en",
        isPartOf: { "@type": "WebSite", "@id": `${SITE}/#website`, url: `${SITE}/`, name: "Abdullah Al Noman" },
        about: { "@type": "Person", "@id": `${SITE}/#person`, name: "Abdullah Al Noman", url: `${SITE}/` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        ...extra,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: trail.map((step, i) => ({ "@type": "ListItem", position: i + 1, ...step })),
      },
      ...more,
    ],
  };
}
