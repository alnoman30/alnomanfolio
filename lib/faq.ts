/* The FAQ page (components/pages/FaqPage.tsx) and its structured data for search engines. */
import type { DoodleName } from "./doodles";

export type Question = { q: string; a: string; link?: { href: string; text: string } };
export type FaqGroup = { id: string; title: string; face: DoodleName; items: Question[] };

export const FAQ: FaqGroup[] = [
  {
    id: "about-me",
    title: "About me",
    face: "smile",
    items: [
      {
        q: "Who is Abdullah Al Noman?",
        a: "Abdullah Al Noman (Noman for short) is a web developer from Dhaka, Bangladesh. He studied Computer Science & Engineering at Daffodil International University and now works at Getweb Inc., building websites, web apps and Shopify stores with HTML, Tailwind CSS, React, Laravel and AI tools.",
        link: { href: "/about", text: "More about me" },
      },
      {
        q: "Do you work with clients outside Bangladesh?",
        a: "Yes. I'm based in Dhaka and work remotely with clients worldwide over email, chat and video calls.",
      },
      {
        q: "Have you worked in a team before?",
        a: "Yes. At Getweb Inc. I work with designers and back-end developers, and I talk with clients as well as write code. I use Git and GitHub to manage my projects.",
      },
    ],
  },
  {
    id: "working-together",
    title: "Working together",
    face: "laugh",
    items: [
      {
        q: "How do I start a project with you?",
        a: "Send me a short brief: your goals, your audience, and any designs or reference sites you like. I reply by email with the next steps. If you would rather talk first, book a 30-minute call.",
        link: { href: "/contact", text: "Send a brief" },
      },
      {
        q: "I don't know which technology I need. Is that a problem?",
        a: "Not at all. Tell me what the site should do and who it is for, and I'll suggest the right stack for it.",
        link: { href: "/services", text: "See the services" },
      },
      {
        q: "Can you work from my Figma design?",
        a: "Yes. I turn Figma designs into clean, responsive HTML, Tailwind CSS and JavaScript that looks right on every screen, with smooth animation where it helps.",
      },
      {
        q: "Can you improve a website I already have?",
        a: "Yes. Send me the link and tell me what isn't working for you. I'll look at it and reply with what I would change first.",
      },
      {
        q: "Can one person handle the whole project?",
        a: "Yes. I build the front end, the back end and the store, so you talk to one developer from the first message to launch.",
      },
    ],
  },
  {
    id: "tech",
    title: "Tech",
    face: "star",
    items: [
      {
        q: "What's your main tech stack?",
        a: "My main stack is HTML, Tailwind CSS and JavaScript, with GSAP, Splide.js and Lenis for smooth animation. For larger projects I use React, Next.js and Laravel, and I build Shopify stores and AI products with the help of AI tools.",
      },
      {
        q: "How do you make sure your pages work well?",
        a: "I build mobile-first layouts with semantic HTML, keep images light and pages fast, and follow accessibility basics. That way the site works well for every visitor and is ready for good SEO.",
      },
      {
        q: "Do you build Shopify stores?",
        a: "Yes. I set up and customise Shopify stores so your products look good and buying is quick and simple.",
      },
      {
        q: "How do you use AI in your work?",
        a: "In two ways. AI tools and prompt engineering help me build and test faster, and I build AI features into web apps. OpenLoop and MemoryVault AI are two AI apps I made with Next.js, Supabase and Gemini.",
        link: { href: "/work", text: "See both apps" },
      },
      {
        q: "Can I see your code?",
        a: "Yes. The code of Ultras, Clickverse and this website is open on my GitHub.",
        link: { href: "https://github.com/alnoman30", text: "Open GitHub" },
      },
    ],
  },
  {
    id: "hiring",
    title: "Hiring me",
    face: "shy",
    items: [
      {
        q: "Are you open to on-site roles?",
        a: "Yes, I am looking for a full-time on-site role as a Website Developer or Sales Development Representative (SDR) in Dhaka. I am also open to hybrid work.",
      },
      {
        q: "Where can I find your resume?",
        a: "On the Resume page: experience, education, projects and skills, with the PDF to view or download.",
        link: { href: "/resume", text: "Open the resume" },
      },
    ],
  },
];

export const FAQ_JSON_LD = FAQ.flatMap((g) => g.items).map((i) => ({
  "@type": "Question",
  name: i.q,
  acceptedAnswer: { "@type": "Answer", text: i.a },
}));
