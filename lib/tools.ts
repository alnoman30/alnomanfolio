/* THE TOOLS
   One list for the "Tools showcase" on the home page (the first HOME_TOOLS cards), the Tools page
   (all of them) and the page of every tool (/tools/<slug>).

   To add a tool:
   1. put <slug>.mp4 (square) and <slug>.webp (its thumbnail) in public/assets/tools.
      The thumbnail is the frame at CLIP_START seconds, so the hover starts without a jump
   2. add a line below, next to a colour that suits it. `find` holds the other words people may
      type in the search box of the Tools page (the name itself is always searched)
   3. build the tool in components/tools and add it to components/tools/ToolApp.tsx
   4. write the texts of its page in lib/tool-content.ts
   5. add one <url> to public/sitemap.xml

   The order follows the colours of the clips, from sky blue round the colour wheel to mint,
   so neighbours always go together. */
const LIST = [
  { slug: "svg-optimizer", name: "SVG Optimizer", find: "compress minify smaller optimise clean icon logo vector image img" }, // sky blue
  { slug: "base64-encoder-decoder", name: "Base64 Encoder/Decoder", find: "base 64 encode decode data url text file image" }, // blue
  { slug: "code-to-screenshot", name: "Code to Screenshot", find: "snippet picture image png syntax highlight share" }, // purple
  { slug: "css-gradient-generator", name: "CSS Gradient Generator", find: "color colour background linear radial conic tailwind" }, // peach
  { slug: "json-formatter", name: "JSON Formatter", find: "beautify pretty validate validator minify error tree data api" }, // orange
  { slug: "pdf-page-reorder", name: "PDF Page Reorder", find: "rearrange organize sort rotate remove delete merge pages document" }, // red
  { slug: "box-shadow-generator", name: "Box Shadow Generator", find: "css drop shadows layers tailwind" }, // sand
  { slug: "color-contrast-checker", name: "Color Contrast Checker", find: "colour accessibility a11y wcag aa aaa ratio text background" }, // lime
  { slug: "webp-converter", name: "WebP Converter", find: "image img photo picture png jpg jpeg gif avif convert compress resize smaller" }, // green
  { slug: "regex-tester", name: "Regex Tester", find: "regexp regular expression pattern match replace javascript js" }, // mint
] as const;

export type ToolSlug = (typeof LIST)[number]["slug"];

export type Tool = {
  /** address of the page (/tools/<slug>) and file name of the clip and thumbnail */
  slug: ToolSlug;
  name: string;
  /** more words the search on the Tools page finds it by */
  find: string;
};

export const TOOLS: readonly Tool[] = LIST;

/** cards on the home page */
export const HOME_TOOLS = 4;

/** the second of the clip the thumbnail was taken at */
export const CLIP_START = 2.5;

/** The tools after this one in the list, round to the start again (the end of every tool page) */
export function moreTools(slug: ToolSlug, count: number): Tool[] {
  const at = TOOLS.findIndex((t) => t.slug === slug);
  return Array.from({ length: count }, (_, i) => TOOLS[(at + 1 + i) % TOOLS.length]);
}
