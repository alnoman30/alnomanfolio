/* ABOUT PAGE · styles/pages.css, "About" */
import PageHead from "./PageHead";
import PageNext from "./PageNext";

type Chapter = { title: string; text: string; img: string; alt: string; w: number; h: number; note: string };

const STORY: Chapter[] = [
  {
    title: "It started with a blank page",
    text: "First HTML, then CSS, then the JavaScript that made things move. I studied Computer Science & Engineering at Daffodil International University and was a programmer in its Computer & Programming Club. A web development course at Creative IT Institute taught me to build for the phone first, and I still do. The photo is from the day I graduated.",
    img: "/assets/images/gallery/noman-graduation-1.webp",
    alt: "Abdullah Al Noman in his graduation cap and gown, with the Daffodil International University campus behind him",
    w: 900, h: 987,
    note: "graduation day",
  },
  {
    title: "Then I wondered what happens after the click",
    text: "A page can look finished and still do nothing. Someone has to take the order, save it and show it to the owner, so I learned React, Next.js, Laravel and MySQL. Ultras became a full online store, and Clickverse a blog with its own dashboard. Aahari brought it all together: guests order food, book a table and follow their delivery, and the restaurant runs everything from one panel.",
    img: "/assets/images/projects/grid/aahari-restaurant-ordering-website-cover.webp?v=2",
    alt: "Menu page of Aahari, the restaurant ordering website Noman built",
    w: 1920, h: 1200,
    note: "Aahari, built end to end",
  },
  {
    title: "Now some of my apps answer back",
    text: "AI helps me build and test faster, but I like it best inside the product. OpenLoop remembers what you promised, what you owe and what you are still waiting for. MemoryVault AI has read all your documents, and shows you the exact page its answer comes from. You can talk to both in Bangla or English.",
    img: "/assets/images/projects/grid/openloop-ai-assistant-nextjs-app-cover.webp?v=2",
    alt: "OpenLoop, the AI personal assistant Noman built",
    w: 1920, h: 1200,
    note: "OpenLoop, my AI assistant",
  },
];

const CARES = [
  { word: "Clean code", text: "Names that make sense and parts that fit together, so the next change is simple, for me or for whoever opens the project after me." },
  { word: "Fast pages", text: "Light images, little code, and nothing that loads before you need it. Nobody should have to wait for a website." },
  { word: "Easy to use", text: "Text you can read, buttons that do what they say, and a layout that works with one thumb." },
];

const PHOTOS = [
  { src: "alnomaan30-motorcycle-pink-sweater", alt: "Noman on a motorcycle" },
  { src: "noman-hehe-holding-white-cat", alt: "Noman holding a white cat" },
  { src: "noman-in-coxbazar-sea-beach", alt: "Noman at the sea beach in Cox's Bazar" },
  { src: "alnomaan30-friends-evening-chat", alt: "Noman chatting with a friend in the evening" },
  { src: "alnomaan30-maroon-kurta-mural", alt: "Noman in a maroon kurta in front of a mural" },
];

export default function AboutPage() {
  return (
    <>
      <PageHead
        path="/about"
        more="Abdullah Al Noman, web developer in Dhaka"
        className="phead--about"
        lead="I'm Abdullah Al Noman, a web developer from Dhaka. Call me Noman. I build the part of a website you see, and the part that quietly does the work."
        actions={
          <>
            <a href="/contact" className="btn btn--accent" data-magnetic=""><span className="btn__label">Start a project</span><svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
            <a href="/resume" className="hero__link">{"See my resume "}<svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
          </>
        }
      >
        <figure className="portrait">
          <img src="/assets/images/noman-about.webp" alt="Abdullah Al Noman in a white T-shirt and glasses, standing on a courtyard painted with folk art in front of a modern building" width="960" height="1200" fetchPriority="high" />
          <figcaption className="hand" style={{ "--r": "-4deg" }}>that's me, off the keyboard</figcaption>
        </figure>
      </PageHead>

      <section className="section story" data-theme="light" aria-labelledby="story-title">
        <h2 className="title split" id="story-title">{"How I "}<span className="serif">got here</span></h2>
        <div className="story__list">
          {STORY.map((c) => (
            <article className="chapter" key={c.title}>
              <figure className="chapter__pic" data-reveal="">
                <img src={c.img} alt={c.alt} width={c.w} height={c.h} loading="lazy" decoding="async" />
                <figcaption>{c.note}</figcaption>
              </figure>
              <div className="chapter__text" data-reveal="">
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section cares" aria-labelledby="cares-title">
        <h2 className="title split" id="cares-title">{"What I "}<span className="serif">care about</span></h2>
        <dl className="rows">
          {CARES.map((c) => (
            <div className="rows__row" key={c.word} data-reveal="">
              <dt>{c.word}</dt>
              <dd>{c.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="now" aria-labelledby="now-title">
        <h2 className="now__title" id="now-title">Right now</h2>
        <dl className="now__list">
          <div><dt>Day job</dt><dd>Frontend Developer and Sales Development Representative at Getweb Inc. I write the code, and I talk with the clients.</dd></div>
          <div><dt>Open to</dt><dd>Client projects from anywhere, and a full-time role in Dhaka, on-site or hybrid</dd></div>
          <div><dt>I speak</dt><dd>Bengali (native) and English (professional)</dd></div>
          <div><dt>Dhaka time</dt><dd data-clock="">GMT+6</dd></div>
        </dl>
      </section>

      <section className="section away" aria-labelledby="away-title">
        <div className="away__head">
          <h2 className="title split" id="away-title">{"Away from "}<span className="serif">the keyboard</span></h2>
          <a href="/#gallery" className="hero__link">{"See all photos "}<svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
        </div>
        <p className="section__lead away__lead" data-reveal="">A motorbike, the sea at Cox's Bazar, long evenings with friends, and one very patient cat.</p>
        <ul className="away__strip">
          {PHOTOS.map((p) => (
            <li key={p.src} data-reveal=""><img src={`/assets/images/gallery/${p.src}.webp`} alt={p.alt} width="480" height="600" loading="lazy" decoding="async" /></li>
          ))}
        </ul>
      </section>

      <PageNext path="/about" />
    </>
  );
}
