"use client";

/* The working part of every tool page, by slug. Each tool is its own chunk, so a page only
   downloads the tool it shows. Add a new tool here and in lib/tools.ts and lib/tool-content.ts. */
import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { ToolSlug } from "@/lib/tools";

const APPS: Record<ToolSlug, ComponentType> = {
  "svg-optimizer": dynamic(() => import("./SvgOptimizer")),
  "base64-encoder-decoder": dynamic(() => import("./Base64Tool")),
  "code-to-screenshot": dynamic(() => import("./CodeShot")),
  "css-gradient-generator": dynamic(() => import("./GradientGenerator")),
  "json-formatter": dynamic(() => import("./JsonFormatter")),
  "pdf-page-reorder": dynamic(() => import("./PdfReorder")),
  "box-shadow-generator": dynamic(() => import("./ShadowGenerator")),
  "color-contrast-checker": dynamic(() => import("./ContrastChecker")),
  "webp-converter": dynamic(() => import("./WebpConverter")),
  "regex-tester": dynamic(() => import("./RegexTester")),
};

export default function ToolApp({ slug }: { slug: ToolSlug }) {
  const App = APPS[slug];
  return <App />;
}
