/* The pages of the site, in menu order. One list for the header, the menu panel, the footer,
   the page transition and the "next page" band at the end of every page.
   To add a page: create app/<name>/page.tsx, add a line here and one <url> in public/sitemap.xml.
   (The menu panel has one row per link: also raise ROWS in lib/site/menu-grid.ts and
   the row counts in styles/header-hero.css, "Menu panel".) */
import type { DoodleName } from "./doodles";

export type SitePage = {
  href: string;
  label: string;
  face: DoodleName;
  /** how many grid columns the link moves to the right in the menu panel */
  indent: number;
  /** false: only in the menu panel and the footer, not in the short header bar */
  bar: boolean;
};

export const HOME = { href: "/", label: "Home", face: "star" as DoodleName };

export const PAGES: SitePage[] = [
  { href: "/about", label: "About", face: "star", indent: 1, bar: true },
  { href: "/services", label: "Services", face: "smile", indent: 2, bar: true },
  { href: "/work", label: "Work", face: "grumpy", indent: 0, bar: true },
  { href: "/tools", label: "Tools", face: "smile", indent: 1, bar: true },
  { href: "/resume", label: "Resume", face: "laugh", indent: 2, bar: true },
  { href: "/faq", label: "FAQ", face: "shy", indent: 3, bar: false },
  { href: "/contact", label: "Contact", face: "star", indent: 1, bar: true },
];

export type PagePath = "/" | "/about" | "/services" | "/work" | "/tools" | "/resume" | "/faq" | "/contact";
/** every address of the site: the menu pages and the page of each tool (lib/tools.ts) */
export type SitePath = PagePath | `/tools/${string}`;

/** "/about/", "/about.html" and "/about" are the same page. */
export const cleanPath = (path: string) => path.replace(/\.html$/, "").replace(/\/+$/, "") || "/";

export function pageOf(path: string): { href: string; label: string; face: DoodleName } | undefined {
  const p = cleanPath(path);
  return p === "/" ? HOME : PAGES.find((page) => page.href === p);
}

/** The menu page an address belongs to: itself, or for a tool ("/tools/json-formatter") the Tools page. */
export const parentPage = (path: string) => pageOf(path) ?? pageOf(cleanPath(path).split("/").slice(0, 2).join("/"));

/** The page after this one in the menu; the last one leads home. */
export function nextPage(path: string): { href: string; label: string; face: DoodleName } {
  return PAGES[PAGES.findIndex((p) => p.href === cleanPath(path)) + 1] ?? HOME;
}
