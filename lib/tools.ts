/* THE TOOLS PAGE (/tools)
   Every entry in TOOLS becomes one box on the shelf. The page fills itself:
   no other file needs to change. While the list is empty, the page shows the empty shelf.

   To add a tool, copy this between the [ ] below and change the text:

  {
    name: "Gradient maker",
    desc: "Pick two colours and copy the CSS.",
    href: "https://example.com",           // another website, or a page of this site: "/tools/gradient-maker"
    category: "Design",                    // optional: small label on the box
    icon: "/assets/images/tools/gradient-maker.svg", // optional: put the file in public/assets/images/tools
  },

   Without an icon the box gets one of the site's faces. */
export type Tool = {
  name: string;
  desc: string;
  href: string;
  category?: string;
  icon?: string;
};

export const TOOLS: Tool[] = [];
