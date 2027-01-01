/* THE TOOLS
   One list for the "Tools showcase" on the home page (the first HOME_TOOLS cards), the Tools page
   (all of them) and the page of every tool (/tools/<slug>).

   To add a tool:
   1. put <slug>.mp4 (square) and <slug>.webp (its thumbnail) in public/assets/tools.
      The thumbnail is the frame at CLIP_START seconds, so the hover starts without a jump
   2. add a line below, next to a colour that suits it. `does` says in a few words what it is for.
      `find` holds the other words people may type in the search box of the Tools page or in the
      chat (the name itself is always searched). The chat (lib/site/chat-popup.ts) reads this list
      too, so a new tool is in its answers by itself
   3. build the tool in components/tools and add it to components/tools/ToolApp.tsx
   4. write the texts of its page in lib/tool-content.ts
   The tools are left out of public/sitemap.xml on purpose.

   The clips use the palette of the site (styles/base.css); neighbours never share a colour. */
const LIST = [
  { slug: "svg-optimizer", name: "SVG Optimizer", does: "Makes SVG files smaller", find: "compress minify smaller optimise clean icon logo vector image img" }, // electric aqua
  { slug: "base64-encoder-decoder", name: "Base64 Encoder/Decoder", does: "Text and files to Base64, and back", find: "base 64 encode decode data url text file image" }, // baby blue ice
  { slug: "code-to-screenshot", name: "Code to Screenshot", does: "Turns code into a clean picture", find: "snippet picture image png syntax highlight share" }, // periwinkle
  { slug: "css-gradient-generator", name: "CSS Gradient Generator", does: "Linear, radial and conic gradients", find: "color colour background linear radial conic tailwind" }, // mauve
  { slug: "json-formatter", name: "JSON Formatter", does: "Formats JSON and finds the mistake in it", find: "beautify pretty validate validator minify error tree data api" }, // apricot cream
  { slug: "pdf-page-reorder", name: "PDF Page Reorder", does: "Reorders, rotates and removes PDF pages", find: "rearrange organize sort rotate remove delete merge pages document" }, // powder blush
  { slug: "box-shadow-generator", name: "Box Shadow Generator", does: "CSS shadows with a live preview", find: "css drop shadows layers tailwind" }, // cream
  { slug: "color-contrast-checker", name: "Color Contrast Checker", does: "Checks text and background against WCAG", find: "colour accessibility a11y wcag aa aaa ratio text background" }, // tea green
  { slug: "webp-converter", name: "WebP Converter", does: "Images to WebP, and back to JPG or PNG", find: "image img photo picture png jpg jpeg gif avif convert compress resize smaller" }, // electric aqua
  { slug: "regex-tester", name: "Regex Tester", does: "Tests JavaScript patterns live", find: "regexp regular expression pattern match replace javascript js" }, // periwinkle
] as const;

export type ToolSlug = (typeof LIST)[number]["slug"];

export type Tool = {
  /** address of the page (/tools/<slug>) and file name of the clip and thumbnail */
  slug: ToolSlug;
  name: string;
  /** what it is for, in a few words (the chat) */
  does: string;
  /** more words the search on the Tools page and the chat find it by */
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
