/* ABOUT PAGE · styles/pages.css, "About" */
import PageHead from "./PageHead";
import PageNext from "./PageNext";

type Chapter = { title: string; text: string; img: string; alt: string; w: number; h: number; note: string };

const STORY: Chapter[] = [
  {
    title: "The front end came first",
    text: "I started with HTML, CSS and JavaScript, then moved to Tailwind CSS and GSAP to make pages feel alive. At Daffodil International University I studied Computer Science & Engineering and was a programmer in the Computer & Programming Club. A web development course at Creative IT Institute taught me to build for the phone first.",
    img: "/assets/images/gallery/Noman-final-deffence.webp",
    alt: "Abdullah Al Noman in front of the Department of Computer Science & Engineering on his final defence day",
    w: 900, h: 1124,
    note: "final defence day",
  },
  {
    title: "Then everything behind it",
    text: "A good-looking page is only half of a product, so I went on to React, Next.js, Laravel and MySQL. Ultras became a full online store and Clickverse a blog with its own dashboard. Aahari put it all together: a restaurant website with a cart, checkout, table booking, order tracking and an admin panel.",
    img: "/assets/images/projects/grid/aahari-restaurant-ordering-website-cover.webp",
    alt: "Menu page of Aahari, the restaurant ordering website Noman built",
    w: 1920, h: 1200,
    note: "Aahari, built end to end",
  },
  {
    title: "Now AI is in the toolbox",
    text: "AI tools and prompt engineering help me build, test and automate faster. They are also inside the things I make: OpenLoop keeps track of your promises and payments, and MemoryVault AI answers questions about your own documents. Both understand Bangla and English.",
    img: "/assets/images/projects/grid/openloop-ai-assistant-nextjs-app-cover.webp",
    alt: "OpenLoop, the AI personal assistant Noman built",
    w: 1920, h: 1200,
    note: "OpenLoop, my AI assistant",
  },
];

const CARES = [
  { word: "Clean code", text: "Components and names that make sense, so the next change is easy, for me or for whoever comes after me." },
  { word: "Fast pages", text: "Light images, little code, and nothing that loads before you need it." },
  { word: "Easy to use", text: "Mobile-first layouts, text you can read and buttons that do what they say." },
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
        lead="I'm Abdullah Al Noman, a web developer from Dhaka. Most people call me Noman. I build websites and web apps, front to back."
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
          <div><dt>Day job</dt><dd>Frontend Developer and Sales Development Representative at Getweb Inc.</dd></div>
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
