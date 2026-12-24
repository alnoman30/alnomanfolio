/* THE TOOLS
   One list for the "Tools showcase" on the home page (the first HOME_TOOLS cards), the Tools page
   (all of them) and the page of every tool (/tools/<slug>).

   To add a tool:
   1. put <slug>.mp4 (square) and <slug>.webp (its thumbnail) in public/assets/tools.
      The thumbnail is the frame at CLIP_START seconds, so the hover starts without a jump
   2. add a line below, next to a colour that suits it
   3. add one <url> to public/sitemap.xml

   The order follows the colours of the clips, from sky blue round the colour wheel to mint,
   so neighbours always go together. */
export type Tool = {
  /** address of the page (/tools/<slug>) and file name of the clip and thumbnail */
  slug: string;
  name: string;
};

export const TOOLS: Tool[] = [
  { slug: "svg-optimizer", name: "SVG Optimizer" }, // sky blue
  { slug: "base64-encoder-decoder", name: "Base64 Encoder/Decoder" }, // blue
  { slug: "code-to-screenshot", name: "Code to Screenshot" }, // purple
  { slug: "css-gradient-generator", name: "CSS Gradient Generator" }, // peach
  { slug: "json-formatter", name: "JSON Formatter" }, // orange
  { slug: "pdf-page-reorder", name: "PDF Page Reorder" }, // red
  { slug: "box-shadow-generator", name: "Box Shadow Generator" }, // sand
  { slug: "color-contrast-checker", name: "Color Contrast Checker" }, // lime
  { slug: "webp-converter", name: "WebP Converter" }, // green
  { slug: "regex-tester", name: "Regex Tester" }, // mint
];

/** cards on the home page */
export const HOME_TOOLS = 4;

/** the second of the clip the thumbnail was taken at */
export const CLIP_START = 2.5;
