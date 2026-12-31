/* ABOUT PAGE · styles/pages.css, "About" · behaviour: lib/site/about-page.ts
   1. The story: printed photos land on a pile next to the text, a few for every chapter.
   2. At a glance: one grid of cards with the facts (job, clock, stack, what he is open to).
   3. Outside work: columns of photos that move past each other. */
import type { CSSProperties } from "react";
import PageHead from "./PageHead";
import PageNext from "./PageNext";

const IMG = "/assets/images";

/** One photo on the pile. x, y (top left corner) and w are percentages of the pile, r is how far it is turned, in degrees.
    note: written on its white edge. */
type Print = { src: string; alt: string; ratio: string; x: number; y: number; w: number; r: number; note?: string };
type Chapter = { title: string; text: string; prints: Print[] };

const STORY: Chapter[] = [
  {
    title: "Computer Science at Daffodil",
    text: "I studied Computer Science & Engineering at Daffodil International University from 2020 to 2024, and was a programmer in its Computer & Programming Club. On the web side, I started with HTML, CSS and JavaScript.",
    prints: [
      { src: `${IMG}/gallery/daffodil-kathaltola.webp`, alt: "Noman sitting under a big tree on the Daffodil International University campus", ratio: "4 / 5", x: 54, y: 40, w: 40, r: 5 },
      { src: `${IMG}/gallery/cse-batch-55-rag-day.webp`, alt: "Students of CSE batch 55 in front of the university building", ratio: "3 / 2", x: 2, y: 20, w: 72, r: -3, note: "CSE, batch 55" },
    ],
  },
  {
    title: "Graduation and training",
    text: "I graduated with a BSc in Computer Science & Engineering. I also completed a front-end web development course at Creative IT Institute, where I learned to build responsive, mobile-first websites.",
    prints: [
      { src: `${IMG}/gallery/Noman-final-deffence.webp`, alt: "Noman in a suit at the door of the Department of Computer Science & Engineering", ratio: "4 / 5", x: 60, y: 14, w: 36, r: 6 },
      { src: `${IMG}/gallery/noman-graduation-1.webp`, alt: "Abdullah Al Noman in his graduation cap and gown, with the campus behind him", ratio: "9 / 10", x: 6, y: 17, w: 56, r: -2.5, note: "Graduation day" },
      { src: `${IMG}/gallery/noman-graduate-with-friends.webp`, alt: "Noman with friends at his graduation", ratio: "10 / 11", x: 55, y: 54, w: 36, r: 3 },
    ],
  },
  {
    title: "Full-stack projects",
    text: "After the front end I learned React, Next.js, Laravel and MySQL. With Aahari I built a complete restaurant website: customers order food, book a table and track their delivery, and the restaurant manages everything from an admin panel.",
    prints: [
      { src: `${IMG}/gallery/abdullah-al-noman-blue-suit-balcony.webp`, alt: "Abdullah Al Noman in a blue suit on a balcony", ratio: "4 / 5", x: 50, y: 12, w: 44, r: 4 },
      { src: `${IMG}/projects/grid/aahari-restaurant-ordering-website-cover.webp?v=2`, alt: "Menu page of Aahari, the restaurant ordering website Noman built", ratio: "16 / 10", x: 3, y: 50, w: 68, r: -3, note: "Aahari, restaurant website" },
    ],
  },
  {
    title: "Apps with AI",
    text: "I now build apps that use AI. OpenLoop keeps track of tasks, promises and payments. MemoryVault AI answers questions from your documents and shows the page each answer comes from. Both work in Bangla and English.",
    prints: [
      { src: `${IMG}/projects/grid/openloop-ai-assistant-nextjs-app-cover.webp?v=2`, alt: "OpenLoop, the AI personal assistant Noman built", ratio: "16 / 10", x: 26, y: 18, w: 70, r: 3, note: "OpenLoop, AI assistant" },
      { src: `${IMG}/gallery/noman-hehe-black-jacket-glasses.webp`, alt: "Noman in a black jacket and glasses", ratio: "4 / 5", x: 5, y: 36, w: 43, r: -4 },
    ],
  },
];

/** icons in /assets/images/skills */
const STACK = [
  ["react", "typescript", "javascript", "html", "css", "tailwindcss", "bootstrap", "vite", "figma", "styledcomponents"],
  ["laravel", "php", "nodejs", "mysql", "mongodb", "firebase", "python", "git", "github", "vscode"],
];

const CARES = [
  { word: "Clean code", text: "Readable names and reusable components, so the project is easy to update later." },
  { word: "Fast pages", text: "Optimised images, and only the code that a page needs." },
  { word: "Mobile first", text: "Clear layouts that work well on every screen size." },
];

type Shot = { src: string; alt: string };

const AWAY: Shot[][] = [
  [
    { src: "gallery/bob-marley-street-wall.webp", alt: "Noman in a patterned scarf in front of a painted wall" },
    { src: "gallery/noman-hehe-holding-white-cat.webp", alt: "Noman holding a white cat" },
    { src: "gallery/noman-in-coxbazar-sea-beach.webp", alt: "Noman at the sea beach in Cox's Bazar" },
  ],
  [
    { src: "gallery/daffodil-rooftop.webp", alt: "Noman on a rooftop of the Daffodil campus" },
    { src: "gallery/noman-with-red-car.webp", alt: "Noman leaning on a red car" },
    { src: "gallery/alnomaan30-motorcycle-pink-sweater.webp", alt: "Noman on a motorcycle at night" },
  ],
  [
    { src: "gallery/alnomaan30-friends-evening-chat.webp", alt: "Noman chatting with a friend in the evening" },
    { src: "gallery/daffodil-museum.webp", alt: "Noman on a red carpet in a white gallery hall" },
    { src: "gallery/noman-in-chittagong-with-friends.webp", alt: "Noman with two friends in Chittagong" },
  ],
  [
    { src: "gallery/alnomaan30-maroon-kurta-mural.webp", alt: "Noman in a maroon kurta in front of a mural" },
    { src: "gallery/bob-marley-cafe.webp", alt: "Noman at a café table" },
    { src: "gallery/eid-night-with-friends.webp", alt: "Noman and a friend on Eid night" },
  ],
];

function PrintCard({ p, i }: { p: Print; i: number }) {
  const style = { "--x": `${p.x}%`, "--y": `${p.y}%`, "--w": `${p.w}%`, "--r": `${p.r}deg`, "--i": i, "--ratio": p.ratio } as CSSProperties;
  return (
    <div className="print" style={style}>
      <img src={p.src} alt={p.alt} loading="lazy" decoding="async" />
      {p.note ? <p className="print__note">{p.note}</p> : null}
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHead
        path="/about"
        more="Abdullah Al Noman, web developer in Dhaka"
        className="phead--about"
        lead="I'm Abdullah Al Noman, a web developer from Dhaka. I build websites and web apps, from the front end to the database."
        actions={
          <>
            <a href="/contact" className="btn btn--accent" data-magnetic=""><span className="btn__label">Start a project</span><svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
            <a href="/resume" className="hero__link">{"See my resume "}<svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
          </>
        }
      >
        <figure className="portrait">
          <img src="/assets/images/noman-about.webp" alt="Abdullah Al Noman in a white T-shirt and glasses, standing on a courtyard painted with folk art in front of a modern building" width="960" height="1200" fetchPriority="high" />
          <figcaption className="hand" style={{ "--r": "-4deg" }}>Hi, I'm Noman</figcaption>
        </figure>
      </PageHead>

      <section className="section story" data-theme="light" data-story="" aria-labelledby="story-title">
        <h2 className="title split" id="story-title">{"My "}<span className="serif">background</span></h2>
        {STORY.map((c) => (
          <article className="chapter" key={c.title}>
            <div className="chapter__prints">
              {c.prints.map((p, i) => <PrintCard key={p.src} p={p} i={i} />)}
            </div>
            <div className="chapter__text">
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="section short" aria-labelledby="short-title">
        <h2 className="title split" id="short-title">{"At a "}<span className="serif">glance</span></h2>
        <div className="bento">
          <div className="bcard bcard--job" data-reveal="">
            <h3 className="bcard__label">Current job</h3>
            <p className="bcard__say">Getweb Inc., Dhaka</p>
            <dl className="bjobs">
              <div><dt>Frontend Developer</dt><dd>since February 2026</dd></div>
              <div><dt>Sales Development Representative</dt><dd>since March 2025</dd></div>
            </dl>
          </div>

          <div className="bcard bcard--photo" data-reveal="">
            <img src={`${IMG}/noman-main-hero.webp?v=3`} alt="Abdullah Al Noman, web developer in Dhaka, in a white jacket" width="1127" height="976" loading="lazy" decoding="async" />
          </div>

          <div className="bcard bcard--clock" data-reveal="">
            <h3 className="bcard__label">Dhaka time</h3>
            <div className="dial" data-dial="" aria-hidden="true">
              <i className="dial__h" /><i className="dial__m" /><i className="dial__s" />
            </div>
            <p className="bcard__time"><strong data-clock="">GMT+6</strong><span data-time-gap="short">all year</span></p>
          </div>

          <div className="bcard bcard--stack" data-reveal="">
            <h3 className="bcard__label">Tech stack</h3>
            <div className="bstack" data-stack="" aria-hidden="true">
              {STACK.map((row, r) => (
                <div className="bstack__row" key={r}>
                  {[0, 1].map((copy) => (
                    <div className="bstack__set" key={copy}>
                      {row.map((s) => <span className="tile" key={s}><span className="tile__face"><img src={`${IMG}/skills/${s}.svg`} alt="" width="40" height="40" loading="lazy" /></span></span>)}
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <p className="bcard__small">React, Next.js, Laravel, Tailwind CSS, GSAP and more.</p>
          </div>

          <div className="bcard bcard--open" data-reveal="">
            <h3 className="bcard__label"><i className="bpulse" aria-hidden="true" />Available for work</h3>
            <p className="bcard__say">Client projects worldwide, and <span className="nobr">full-time</span> roles in Dhaka, <span className="nobr">on-site</span> or hybrid.</p>
            <a href="/contact" className="btn"><span className="btn__label">Start a project</span><svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
          </div>

          <div className="bcard bcard--cares" data-reveal="">
            <h3 className="bcard__label">How I work</h3>
            <dl className="bcares">
              {CARES.map((c) => <div key={c.word}><dt>{c.word}</dt><dd>{c.text}</dd></div>)}
            </dl>
          </div>

          <div className="bcard bcard--speak" data-reveal="">
            <h3 className="bcard__label">Languages</h3>
            <dl className="bspeak">
              <div><dt lang="bn">বাংলা</dt><dd>native</dd></div>
              <div><dt>English</dt><dd>professional</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="away" data-away="" aria-labelledby="away-title">
        <div className="away__head">
          <h2 className="title split" id="away-title">{"Outside "}<span className="serif">work</span></h2>
          <div>
            <p className="section__lead">Bike rides, travel and time with friends.</p>
            <a href="/#gallery" className="hero__link">{"See all photos "}<svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
          </div>
        </div>
        <div className="away__wall">
          {AWAY.map((col, c) => (
            <div className="away__col" key={c}>
              {col.map((s) => (
                <figure className="away__shot" key={s.src}>
                  <img src={`${IMG}/${s.src}`} alt={s.alt} loading="lazy" decoding="async" />
                </figure>
              ))}
            </div>
          ))}
        </div>
      </section>

      <PageNext path="/about" />
    </>
  );
}
