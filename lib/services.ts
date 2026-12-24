/* The five services: the stacking cards on the home page (components/sections/Services.tsx)
   and the Services page (components/pages/ServicesPage.tsx) both read this list. */
import type { PillIconName } from "@/components/sections/PillIcon";

export type Service = {
  id: string; // file name of the clip and poster in /assets/services, and the #anchor on the Services page
  name: string; // the service itself: already written in the clip, so on the home page card it is for screen readers and search only
  title: [string, string]; // two lines on the card: what the client gets, never a repeat of the clip
  desc: string;
  tags: string[];
  icon: PillIconName;
  /** Services page: what is in it */
  gets: string[];
  /** Services page: names of projects in lib/projects.ts built this way */
  seen: string[];
};

export const SERVICES: Service[] = [
  {
    id: "figma",
    name: "Figma to code",
    title: ["Design in,", "site out"],
    desc: "I turn your Figma designs into clean, responsive HTML, Tailwind CSS and JavaScript that looks right on every screen, with smooth animation where it helps.",
    tags: ["HTML", "CSS", "JavaScript", "Tailwind CSS"],
    icon: "figma",
    gets: [
      "Pages that match the design, built mobile-first",
      "Semantic HTML that search engines and screen readers understand",
      "Scroll and hover animation with GSAP, Lenis and Splide.js",
      "Light images and clean code you can keep working with",
    ],
    seen: ["Tormuz", "Syrah"],
  },
  {
    id: "react",
    name: "React interfaces",
    title: ["Built to", "feel fast"],
    desc: "Fast, component-based front ends with React and Tailwind CSS, for landing pages, dashboards and full web apps.",
    tags: ["React", "Vite", "Tailwind CSS", "TypeScript"],
    icon: "react",
    gets: [
      "Landing pages, dashboards and web app screens",
      "Reusable components instead of copied markup",
      "React with Vite, or Next.js when the project needs it",
      "Connected to your API, or to one I build",
    ],
    seen: ["Panto", "Canvix", "Task Assistant"],
  },
  {
    id: "laravel",
    name: "Laravel back ends",
    title: ["Behind", "the scenes"],
    desc: "Full-stack features with Laravel, PHP and MySQL: product catalogues, carts and checkout, admin panels and blogs.",
    tags: ["Laravel", "PHP", "MySQL"],
    icon: "laravel",
    gets: [
      "Product catalogues, carts, coupons and checkout",
      "Admin panels, so you can run the site yourself",
      "Blogs with posts, categories, tags and users",
      "A REST API for a React front end",
    ],
    seen: ["Aahari", "Ultras", "Clickverse"],
  },
  {
    id: "shopify",
    name: "Shopify stores",
    title: ["Open for", "business"],
    desc: "I set up and customise Shopify stores so your products look good and buying is quick and simple.",
    tags: ["Shopify", "E-commerce"],
    icon: "shopify",
    gets: [
      "Store setup, from the theme to the first products",
      "A theme customised to fit your brand",
      "Product pages that make buying quick and simple",
    ],
    seen: [],
  },
  {
    id: "ai",
    name: "AI tools & automation",
    title: ["Less", "busywork"],
    desc: "I use AI tools and prompt engineering to speed up development, build AI features into web apps and take repetitive tasks off your plate.",
    tags: ["AI tools", "Prompt engineering", "Automation"],
    icon: "robot",
    gets: [
      "AI features inside your web app, like a chat that knows your documents",
      "Apps that understand Bangla and English",
      "Automation for the tasks you repeat every week",
    ],
    seen: ["OpenLoop", "MemoryVault AI"],
  },
];
