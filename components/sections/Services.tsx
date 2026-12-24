/* SERVICES
   Cards fly in from alternating sides and stack while the section is held in
   place. Motion: lib/site/service-stack.ts, styles: styles/sections.css.
   Without JavaScript (or with reduced motion) the cards are a plain list. */

import HeroMeteors from "./HeroMeteors";

type Service = {
  id: string; // file name of the clip and poster in /assets/services
  name: string; // the service itself: already written in the clip, so on the card it is for screen readers and search only
  title: [string, string]; // two lines on the card: what the client gets, never a repeat of the clip
  desc: string;
  tags: string[];
};

const SERVICES: Service[] = [
  {
    id: "figma",
    name: "Figma to code",
    title: ["Design in,", "site out"],
    desc: "I turn your Figma designs into clean, responsive HTML, Tailwind CSS and JavaScript that looks right on every screen, with smooth animation where it helps.",
    tags: ["HTML", "CSS", "JavaScript", "Tailwind CSS"],
  },
  {
    id: "react",
    name: "React interfaces",
    title: ["Built to", "feel fast"],
    desc: "Fast, component-based front ends with React and Tailwind CSS, for landing pages, dashboards and full web apps.",
    tags: ["React", "Vite", "Tailwind CSS", "TypeScript"],
  },
  {
    id: "laravel",
    name: "Laravel back ends",
    title: ["Behind", "the scenes"],
    desc: "Full-stack features with Laravel, PHP and MySQL: product catalogues, carts and checkout, admin panels and blogs.",
    tags: ["Laravel", "PHP", "MySQL"],
  },
  {
    id: "shopify",
    name: "Shopify stores",
    title: ["Open for", "business"],
    desc: "I set up and customise Shopify stores so your products look good and buying is quick and simple.",
    tags: ["Shopify", "E-commerce"],
  },
  {
    id: "ai",
    name: "AI tools & automation",
    title: ["Less", "busywork"],
    desc: "I use AI tools and prompt engineering to speed up development, build AI features into web apps and take repetitive tasks off your plate.",
    tags: ["AI tools", "Prompt engineering", "Automation"],
  },
];

export default function Services() {
  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="section__head section__head--row">
        <div>
          <p className="eyebrow">What I do</p>
          <h2 className="title split" id="services-title">{"Things I "}<span className="serif">build</span></h2>
          <p className="hand-note"><span className="hand" style={{ "--r": "2deg" }}>not sure which one? just ask me</span></p>
        </div>
        <p className="section__lead" data-reveal="">
          The web development services I offer, from a single landing page to a full-stack web app. Pick one, or hand me the whole build, from design file to launch.
        </p>
      </div>
      <div className="svc-stack" data-svc-stack="">
        <div className="svc-stack__stage">
          <div className="svc-stack__grid" aria-hidden="true" />
          <HeroMeteors className="svc-stack__meteors" />
          <p className="svc-stack__label" aria-hidden="true">What I do best</p>
          <ul className="svc-stack__cards">
            {SERVICES.map((s, i) => (
              <li className={`scard scard--${i + 1}`} key={s.id}>
                <div className="scard__top">
                  <span className="scard__num" aria-hidden="true">({i + 1})</span>
                  <ul className="scard__tags">
                    {s.tags.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </div>
                <h3 className="scard__title"><span className="visually-hidden">{s.name}: </span>{s.title[0]}{" "}<br />{s.title[1]}</h3>
                <p className="scard__desc">{s.desc}</p>
                <div className="scard__media">
                  <video
                    src={`/assets/services/${s.id}.mp4`}
                    poster={`/assets/services/${s.id}.webp`}
                    muted
                    loop
                    playsInline
                    preload="none"
                    tabIndex={-1}
                    aria-label={`Preview: ${s.name}`}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="services__foot" data-reveal="">
        <p>Not sure which one you need? Tell me about your project and I'll suggest the right stack for it.</p>
        <a href="#contact" className="btn btn--ghost" data-magnetic=""><span className="btn__label">Start a project</span><svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
      </div>
    </section>
  );
}
