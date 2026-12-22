import CategorySelect from "./CategorySelect";
import HeroMeteors from "./HeroMeteors";

type Project = {
  name: string;
  kind: string;
  cat: string;
  stack: string;
  tag: string;
  href: string;
  label: "Visit site" | "View code";
  cover: string;
  full: string;
  alt: string;
};

/** Projects in the order they show. The first FIRST_SHOWN are visible, the rest wait behind "Load more". */
const PROJECTS: Project[] = [
  { name: "Aahari", kind: "Restaurant ordering website", cat: "react laravel", stack: "React · Laravel 12 · Tailwind CSS", tag: "Live site", href: "https://aahari.vercel.app/", label: "Visit site", cover: "/assets/images/projects/grid/aahari-restaurant-ordering-website-cover.webp", full: "/assets/images/projects/aahari-restaurant-ordering-website.webp", alt: "Aahari restaurant ordering website by Abdullah Al Noman, home page and admin dashboard" },
  { name: "OpenLoop", kind: "AI personal assistant app", cat: "react", stack: "Next.js · Supabase · Gemini AI", tag: "Live app", href: "https://openloop-alnoman.vercel.app/", label: "Visit site", cover: "/assets/images/projects/grid/openloop-ai-assistant-nextjs-app-cover.webp", full: "/assets/images/projects/openloop-ai-assistant-nextjs-app.webp", alt: "OpenLoop AI personal assistant app by Abdullah Al Noman" },
  { name: "MemoryVault AI", kind: "AI document vault app", cat: "react", stack: "Next.js · Supabase · Gemini AI", tag: "Live app", href: "https://memoryvault-ai-alnoman30s-projects.vercel.app/", label: "Visit site", cover: "/assets/images/projects/grid/memoryvault-ai-nextjs-app-cover.webp", full: "/assets/images/projects/memoryvault-ai-nextjs-app.webp", alt: "MemoryVault AI document vault app by Abdullah Al Noman" },
  { name: "Tormuz", kind: "Startup agency website", cat: "html", stack: "HTML · Tailwind CSS v4 · Vite", tag: "Live site", href: "https://alnoman30.github.io/Tormuz/", label: "Visit site", cover: "/assets/images/projects/grid/tormuz-cover.webp", full: "/assets/images/projects/tormuz.webp", alt: "Tormuz startup agency website homepage" },
  { name: "Panto", kind: "Furniture store website", cat: "react", stack: "React.js · Vercel", tag: "Live site", href: "https://alnoman-panto-design.vercel.app/", label: "Visit site", cover: "/assets/images/projects/grid/reactjs-panto-furniture-cover.webp", full: "/assets/images/projects/reactjs-panto-furniture.webp", alt: "Panto React furniture store homepage" },
  { name: "Ultras", kind: "Full-stack e-commerce", cat: "laravel", stack: "Laravel · PHP", tag: "Source code", href: "https://github.com/alnoman30/Ultras-Ecommerce-Fullstack-Laravel", label: "View code", cover: "/assets/images/projects/grid/laravel-ecommerce-ultras-cover.webp", full: "/assets/images/projects/laravel-ecommerce-ultras.webp", alt: "Ultras Laravel e-commerce storefront" },
  { name: "Canvix", kind: "Agency website", cat: "react", stack: "React.js · Vercel", tag: "Live site", href: "https://alnoman-canvix-agency.vercel.app/", label: "Visit site", cover: "/assets/images/projects/grid/canvix-agency-reactjs-frontend-cover.webp", full: "/assets/images/projects/canvix-agency-reactjs-frontend.webp", alt: "Canvix React agency website homepage" },
  { name: "Syrah", kind: "Wine shop front end", cat: "html", stack: "Front end · GitHub Pages", tag: "Live site", href: "https://alnoman30.github.io/Syrah_frontend_design/", label: "Visit site", cover: "/assets/images/projects/grid/syrah-wine-frontend-design-cover.webp", full: "/assets/images/projects/syrah-wine-frontend-design.webp", alt: "Syrah wine shop website homepage" },
  { name: "Clickverse", kind: "Full-stack blog", cat: "laravel", stack: "Laravel · PHP", tag: "Source code", href: "https://github.com/alnoman30/clickverse-fullstack-laravel", label: "View code", cover: "/assets/images/projects/grid/clickverse-cover.webp", full: "/assets/images/projects/clickverse.webp", alt: "Clickverse Laravel blog homepage" },
  { name: "Task Assistant", kind: "Task manager app", cat: "react", stack: "React.js · Vercel", tag: "Live site", href: "https://alnoman-task-assistant.vercel.app/", label: "Visit site", cover: "/assets/images/projects/grid/react-js-task-manager-cover.webp", full: "/assets/images/projects/react-js-task-manager.webp", alt: "Task Assistant React task manager app" },
];

/** Keep in step with the same number in lib/site/main.ts (applyCards). */
const FIRST_SHOWN = 6;

/* PROJECT INDEX: ALL WORK (image-first card grid with search, category menu and quick look).
   The whole card opens the project; "Quick look" sits on the picture. */
export default function AllWork() {
  return (
    <section className="section allwork" id="projects" aria-labelledby="index-title">
      <div className="allwork__lines" aria-hidden="true" />
      <HeroMeteors className="allwork__meteors" />
      <div className="section__head allwork__head">
        <div>
          <p className="eyebrow">Project index</p>
          <h2 className="title split" id="index-title">{"All "}<span className="serif">work</span></h2>
          <p className="hand-note"><span className="hand" style={{ "--r": "3deg" }}>10 builds and counting</span></p>
        </div>
        <div className="allwork__tools">
          <label className="tsearch">
            <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            {" "}
            <span className="visually-hidden">Search projects</span>
            {" "}
            <input type="search" placeholder="Search projects" autoComplete="off" data-tsearch="" />
          </label>
          <CategorySelect />
        </div>
      </div>
      <ul className="tgrid">
        {PROJECTS.map((p, i) => (
          <li
            key={p.name}
            className={i < FIRST_SHOWN ? "tcard" : "tcard is-more"}
            data-cat={p.cat}
            data-search={`${p.name} ${p.kind} ${p.stack}`.toLowerCase()}
            data-title={`${p.name} – ${p.kind}`}
          >
            <div className="tcard__media">
              <img className="tcard__shot" src={p.cover} alt={p.alt} width="960" height="600" loading="lazy" decoding="async" />
              <img className="tcard__full" data-src={p.full} alt="" aria-hidden="true" />
              <span className="tcard__tag">{p.tag}</span>
              <button type="button" className="tcard__look" data-look="">
                Quick look<span className="visually-hidden">{` at ${p.name}`}</span>
              </button>
            </div>
            <div className="tcard__body">
              <div className="tcard__top">
                <h3 className="tcard__title">
                  <a className="tcard__link" href={p.href} target="_blank" rel="noopener noreferrer" data-label={p.label}>
                    {p.name}
                    <span className="visually-hidden">{`, ${p.label.toLowerCase()} (opens in a new tab)`}</span>
                  </a>
                </h3>
                <span className="tcard__go" aria-hidden="true"><svg><use href="#i-arrow-ur" /></svg></span>
              </div>
              <p className="tcard__kind">{p.kind}</p>
              <p className="tcard__stack">{p.stack}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="tgrid__empty" hidden data-tempty="">No project matches that yet. Try another word or category.</p>
      <div className="tgrid__foot">
        <button type="button" className="btn tbtn--more" data-tmore=""><span className="btn__label">Load more</span><svg aria-hidden="true"><use href="#i-arrow" /></svg></button>
      </div>
      <dialog className="tlook" aria-labelledby="tlook-title" data-tlook="">
        <div className="tlook__bar">
          <span className="tlook__dots" aria-hidden="true"><i /><i /><i /></span>
          <p className="tlook__title" id="tlook-title" />
          <a className="btn btn--small" href="#" target="_blank" rel="noopener noreferrer" data-tlook-link="">Visit site</a>
          {" "}
          <button type="button" className="tlook__close" aria-label="Close quick look" data-tlook-close=""><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
        </div>
        <div className="tlook__body" data-lenis-prevent="" tabIndex={0}><img alt="" data-tlook-img="" /></div>
      </dialog>
    </section>
  );
}
