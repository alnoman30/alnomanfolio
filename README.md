# Abdullah Al Noman | Web Developer Portfolio
 
[![Live site](https://img.shields.io/badge/live-alnoman.vercel.app-black?style=flat-square)](https://alnoman.vercel.app/)
[![License: MIT](https://img.shields.io/badge/code-MIT-blue?style=flat-square)](LICENSE)
[![Deployed on Vercel](https://img.shields.io/badge/deployed%20on-Vercel-black?style=flat-square&logo=vercel)](https://vercel.com/)
 
My personal portfolio. I'm a web developer from Dhaka, Bangladesh, building websites and web apps with React, Next.js, Laravel and AI tools.
 
**Live site:** [alnoman.vercel.app](https://alnoman.vercel.app/)
 
![Portfolio preview](public/assets/images/abdullah-al-noman-web-developer-thumbnail.jpg)
 
## Built with
 
Next.js 16 (App Router, static export), React 19, TypeScript, Tailwind CSS v4, GSAP, Lenis, Matter.js, [Liquid Glass UI](https://liquidglass.onemorethink.dev) · hosted on Vercel

The tools also use SVGO, pdf.js, pdf-lib, highlight.js, jSquash (WebP) and fflate, each loaded only on the page that needs it. Everything runs in the visitor's browser, there is no server.
 
## Projects
 
| Project | Stack | Link |
| --- | --- | --- |
| Aahari, restaurant ordering website with admin panel | React, Laravel 12, Tailwind CSS | [Live site](https://aahari.vercel.app/) |
| Social Media Image Resizer, free online image tool | React, TypeScript, ONNX Runtime | [Live tool](https://social-media-image-resizer.vercel.app/) |
| OpenLoop, AI personal assistant for unfinished tasks | Next.js, Supabase, Gemini AI | [Live app](https://openloop-alnoman.vercel.app/) |
| MemoryVault AI, document vault with AI chat | Next.js, Supabase, Gemini AI | [Live app](https://memoryvault-ai-alnoman30s-projects.vercel.app/) |
| Varnox, car detailing website | HTML, Tailwind CSS v4, GSAP | [Live site](https://alnoman30.github.io/varnox/) |
| Lintel, real estate website | HTML, Tailwind CSS v4, GSAP | [Live site](https://alnoman30.github.io/Lintel-Real-estate/) |
| Tormuz, startup agency website | HTML, Tailwind CSS v4, Vite | [Live site](https://alnoman30.github.io/Tormuz/) |
| Panto, furniture store website | React.js | [Live site](https://alnoman-panto-design.vercel.app/) |
| Ultras, e-commerce website | Laravel, PHP | [Code](https://github.com/alnoman30/Ultras-Ecommerce-Fullstack-Laravel) |
| Canvix, agency website | React.js | [Live site](https://alnoman-canvix-agency.vercel.app/) |
| Syrah, wine shop front end | HTML, CSS, JS | [Live site](https://alnoman30.github.io/Syrah_frontend_design/) |
| Clickverse, blog website | Laravel, PHP | [Code](https://github.com/alnoman30/clickverse-fullstack-laravel) |
| Task Assistant, task manager app | React.js | [Live site](https://alnoman-task-assistant.vercel.app/) |
 
## Run locally

```bash
git clone https://github.com/alnoman30/alnomanfolio.git
cd alnomanfolio
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in ./out
```

## Project structure

```
app/                 layout (SEO metadata), home page, one folder per page (about, services, work, tools, resume, faq, contact), tools/[slug] for each tool, 404 page, global CSS entry
components/pages/    the content of the inner pages, their head (PageHead) and the "next page" band (PageNext)
components/sections/ one component per home page section (Hero, About, Services, …, Contact)
components/site/     SiteShell (header, footer, dialogs, scripts around every page), page transition (PageCover), preloader, icon sprite
components/liquid-glass/  Liquid Glass UI files used by the contact button (MIT, copied as-is)
components/tools/    the ten tools of /tools/<slug>, one file each; ui.tsx holds the shared buttons, sliders, fields and drop zone
lib/                 site data: pages.ts (menu), projects.ts, services.ts, tools.ts, tool-content.ts (texts of the tool pages), faq.ts
lib/tools/           the logic behind the tools (JSON, Base64, regex, colors, images, PDF, …)
lib/site/            the page behaviours (GSAP, Lenis, cursor, chat, gallery, …)
styles/              site CSS (same partials as before)
public/assets/       images, fonts, sounds, résumé
```

### Add a tool

1. Put `<slug>.mp4` (square clip) and `<slug>.webp` (its thumbnail, the frame at 2.5s) in `public/assets/tools`.
2. Add one line to the `TOOLS` list in `lib/tools.ts`; `find` holds extra words for the search box on `/tools`. The order there is the order of the cards; the first four are on the home page.
3. Build the tool in `components/tools/<Name>.tsx` from the parts in `ui.tsx`, and add it to `components/tools/ToolApp.tsx`.
4. Write the texts of its page in `lib/tool-content.ts` (how it works, how to, features, questions, SEO title and description).

The tools are left out of `public/sitemap.xml` on purpose.

The card on `/tools`, the page `/tools/<slug>` and its structured data are made from these files. TypeScript tells you if one of them is missing.

### Add a page

Create `app/<name>/page.tsx` (copy an existing one), add a line to `lib/pages.ts` and one `<url>` to `public/sitemap.xml`.

## License
 
Code: [MIT](LICENSE). Fonts (Inter Tight, Marcellus for the two big names and the marquee, Bangers for the "Howdy!" popup, JetBrains Mono for code in the tools): SIL Open Font License 1.1. Photos, screenshots and written content © Abdullah Al Noman, not for reuse.
 
## Contact
 
[Email](mailto:alnomaan30@gmail.com) · [LinkedIn](https://www.linkedin.com/in/abdullah-al-noman30/) · [GitHub](https://github.com/alnoman30)
 
