import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE = "https://alnoman.vercel.app";
const TITLE = "Abdullah Al Noman | Web Developer in Dhaka, Bangladesh";
const SOCIAL_DESC =
  "Abdullah Al Noman builds fast, responsive websites and web apps in Dhaka with React, Laravel, Tailwind CSS, Shopify and AI tools. See his projects and get in touch.";
const OG_IMAGE = `${SITE}/assets/images/abdullah-al-noman-web-developer-thumbnail.jpg?v=10`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description:
    "Abdullah Al Noman is a web developer in Dhaka, Bangladesh, building fast websites and web apps with React, Laravel, Tailwind CSS, Shopify and AI tools.",
  authors: [{ name: "Abdullah Al Noman" }],
  robots: { index: true, follow: true, "max-image-preview": "large" },
  alternates: { canonical: `${SITE}/` },
  verification: { google: "FKYt7Ak8JwVgbNhyg7GFQEOBe58USLN4EbkJj9M9nRU" },
  openGraph: {
    type: "website",
    siteName: "Abdullah Al Noman",
    locale: "en_US",
    title: TITLE,
    description: SOCIAL_DESC,
    url: `${SITE}/`,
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
    title: TITLE,
    description: SOCIAL_DESC,
    images: [{ url: OG_IMAGE, alt: "Abdullah Al Noman, web developer in Dhaka, Bangladesh" }],
  },
  // the memoji on one solid colour (--g-ice), square; after changing a file raise the number after ?v=
  icons: {
    icon: [
      { url: "/assets/images/favicon/favicon-512.png?v=3", type: "image/png", sizes: "512x512" },
      { url: "/assets/images/favicon/favicon.ico?v=3", sizes: "any" },
      { url: "/assets/images/favicon/favicon-32.png?v=3", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/assets/images/favicon/favicon-180.png?v=3", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1e1e1e",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // the home page's early script and the site scripts add classes to <html>/<body> before React hydrates
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/assets/fonts/marcellus-400.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/assets/fonts/syne-var.woff2" as="font" type="font/woff2" crossOrigin="" />
        {/* first paint only once the header and the page transition are parsed, so nothing blinks between two pages */}
        <link rel="expect" href="#menu" blocking="render" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
