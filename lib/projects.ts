/* Every project on the site, in one place: the "All work" grid on the home page
   (components/sections/AllWork.tsx) and the Work page (components/pages/WorkPage.tsx) both read this list.
   To add a project: put its cover (1920 × 1200) in public/assets/images/projects/grid,
   its full-page screenshot in public/assets/images/projects, and add an entry here.
   Images are cached for 30 days: when a cover changes, raise the number after ?v= (here, FeaturedWork.tsx, AboutPage.tsx). */

export type Project = {
  name: string;
  kind: string;
  /** its categories (lib/project-categories.ts), for the filters on the home page and the Work page */
  cat: string;
  stack: string;
  tag: string;
  href: string;
  label: "Visit site" | "View code";
  cover: string;
  full: string;
  alt: string;
  desc: string;
  /** what it does, for the search on the Work page */
  does?: string[];
};

const DIR = "/assets/images/projects";

export const PROJECTS: Project[] = [
  {
    name: "Aahari", kind: "Restaurant ordering website", cat: "react laravel", stack: "React · Laravel 12 · Tailwind CSS", tag: "Live site",
    href: "https://aahari.vercel.app/", label: "Visit site",
    cover: `${DIR}/grid/aahari-restaurant-ordering-website-cover.webp?v=2`, full: `${DIR}/aahari-restaurant-ordering-website.webp`,
    alt: "Aahari restaurant ordering website by Abdullah Al Noman, home page and admin dashboard",
    desc: "A full restaurant website. Guests order food or book a table, and the restaurant runs everything from its own admin panel.",
    does: [
      "Menu, cart with coupons and checkout",
      "Table booking and live order tracking",
      "Admin panel for orders, dishes, riders and reservations",
      "React front end on Vercel, talking to a Laravel 12 API",
    ],
  },
  {
    name: "Image Resizer", kind: "Free social media image tool", cat: "react", stack: "React · TypeScript · ONNX Runtime", tag: "Live tool",
    href: "https://social-media-image-resizer.vercel.app/", label: "Visit site",
    cover: `${DIR}/grid/social-media-image-resizer-cover.webp?v=1`, full: `${DIR}/social-media-image-resizer.webp`,
    alt: "Social Media Image Resizer by Abdullah Al Noman, one picture resized for Instagram, Facebook, LinkedIn, X and YouTube",
    desc: "Open one picture and get it in the right size for every social platform, with faces and text kept in the frame.",
    does: [
      "35 sizes for seven platforms, or your own width and height",
      "Finds faces and text, and keeps them in every size",
      "Up to 20 pictures at once, saved as one ZIP",
      "Runs in the browser, so no picture is uploaded",
    ],
  },
  {
    name: "OpenLoop", kind: "AI personal assistant app", cat: "react", stack: "Next.js · Supabase · Gemini AI", tag: "Live app",
    href: "https://openloop-alnoman.vercel.app/", label: "Visit site",
    cover: `${DIR}/grid/openloop-ai-assistant-nextjs-app-cover.webp?v=2`, full: `${DIR}/openloop-ai-assistant-nextjs-app.webp`,
    alt: "OpenLoop AI personal assistant app by Abdullah Al Noman",
    desc: "An AI assistant that remembers what you owe, what you promised and what you're waiting for.",
    does: [
      "Tasks, follow-ups, promises and payments in one place",
      "Write in Bangla or English, in your own words",
      "Shows a preview first and saves only when you confirm",
    ],
  },
  {
    name: "MemoryVault AI", kind: "AI document vault app", cat: "react", stack: "Next.js · Supabase · Gemini AI", tag: "Live app",
    href: "https://memoryvault-ai-alnoman30s-projects.vercel.app/", label: "Visit site",
    cover: `${DIR}/grid/memoryvault-ai-nextjs-app-cover.webp?v=2`, full: `${DIR}/memoryvault-ai-nextjs-app.webp`,
    alt: "MemoryVault AI document vault app by Abdullah Al Noman",
    desc: "A private vault for your documents, with a chat that has read all of them.",
    does: [
      "Upload any file and organise it in folders",
      "Ask questions in Bangla or English",
      "Every answer points to the exact document and page",
    ],
  },
  {
    name: "Varnox", kind: "Car detailing website", cat: "html", stack: "HTML · Tailwind CSS v4 · GSAP", tag: "Live site",
    href: "https://alnoman30.github.io/varnox/", label: "Visit site",
    cover: `${DIR}/grid/varnox-car-detailing-website-cover.webp?v=1`, full: `${DIR}/varnox-car-detailing-website.webp`,
    alt: "Varnox car detailing website homepage",
    desc: "A five-page car detailing website with a filterable portfolio, a before and after slider and a quote form, with GSAP animation on scroll.",
  },
  {
    name: "Lintel", kind: "Real estate website", cat: "html", stack: "HTML · Tailwind CSS v4 · GSAP", tag: "Live site",
    href: "https://alnoman30.github.io/Lintel-Real-estate/", label: "Visit site",
    cover: `${DIR}/grid/lintel-real-estate-website-cover.webp?v=1`, full: `${DIR}/lintel-real-estate-website.webp`,
    alt: "Lintel real estate website homepage",
    desc: "A six-page real estate website where you can filter homes, save the ones you like and open each one, with GSAP animation on scroll.",
  },
  {
    name: "Tormuz", kind: "Startup agency website", cat: "html", stack: "HTML · Tailwind CSS v4 · Vite", tag: "Live site",
    href: "https://alnoman30.github.io/Tormuz/", label: "Visit site",
    cover: `${DIR}/grid/tormuz-cover.webp?v=2`, full: `${DIR}/tormuz.webp`,
    alt: "Tormuz startup agency website homepage",
    desc: "A responsive, multi-page website for startups and digital agencies, with case studies, services, testimonials, an FAQ and a blog.",
  },
  {
    name: "Panto", kind: "Furniture store website", cat: "react", stack: "React.js · Vercel", tag: "Live site",
    href: "https://alnoman-panto-design.vercel.app/", label: "Visit site",
    cover: `${DIR}/grid/reactjs-panto-furniture-cover.webp?v=2`, full: `${DIR}/reactjs-panto-furniture.webp`,
    alt: "Panto React furniture store homepage",
    desc: "A furniture store front end in React.js that presents collections and products in a clean, modern layout.",
  },
  {
    name: "Ultras", kind: "Full-stack e-commerce", cat: "laravel", stack: "Laravel · PHP", tag: "Source code",
    href: "https://github.com/alnoman30/Ultras-Ecommerce-Fullstack-Laravel", label: "View code",
    cover: `${DIR}/grid/laravel-ecommerce-ultras-cover.webp?v=2`, full: `${DIR}/laravel-ecommerce-ultras.webp`,
    alt: "Ultras Laravel e-commerce storefront",
    desc: "A full-stack online store built with Laravel: product browsing, a shopping cart and checkout.",
  },
  {
    name: "Canvix", kind: "Agency website", cat: "react", stack: "React.js · Vercel", tag: "Live site",
    href: "https://alnoman-canvix-agency.vercel.app/", label: "Visit site",
    cover: `${DIR}/grid/canvix-agency-reactjs-frontend-cover.webp?v=2`, full: `${DIR}/canvix-agency-reactjs-frontend.webp`,
    alt: "Canvix React agency website homepage",
    desc: "A responsive agency website in React.js that puts services and work in a polished, dark layout.",
  },
  {
    name: "Syrah", kind: "Wine shop front end", cat: "html", stack: "Front end · GitHub Pages", tag: "Live site",
    href: "https://alnoman30.github.io/Syrah_frontend_design/", label: "Visit site",
    cover: `${DIR}/grid/syrah-wine-frontend-design-cover.webp?v=2`, full: `${DIR}/syrah-wine-frontend-design.webp`,
    alt: "Syrah wine shop website homepage",
    desc: "A multi-page wine shop with a brand story, product grid, events, a deal-of-the-week countdown and a news slider.",
  },
  {
    name: "Clickverse", kind: "Full-stack blog", cat: "laravel", stack: "Laravel · PHP", tag: "Source code",
    href: "https://github.com/alnoman30/clickverse-fullstack-laravel", label: "View code",
    cover: `${DIR}/grid/clickverse-cover.webp?v=2`, full: `${DIR}/clickverse.webp`,
    alt: "Clickverse Laravel blog homepage",
    desc: "A blog platform with its own admin dashboard for posts, categories, tags and users.",
  },
  {
    name: "Task Assistant", kind: "Task manager app", cat: "react", stack: "React.js · Vercel", tag: "Live site",
    href: "https://alnoman-task-assistant.vercel.app/", label: "Visit site",
    cover: `${DIR}/grid/react-js-task-manager-cover.webp?v=2`, full: `${DIR}/react-js-task-manager.webp`,
    alt: "Task Assistant React task manager app",
    desc: "A React.js site for a task manager, made for planning, tracking and finishing the day's work.",
  },
];

export const projectByName = (name: string) => PROJECTS.find((p) => p.name === name);
