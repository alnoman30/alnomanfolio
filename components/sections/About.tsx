import { PROJECTS } from "@/lib/projects";

/* ABOUT (light section) */
export default function About() {
  return (
    <section className="section about" id="about" data-theme="light" aria-labelledby="about-title">
      <div className="section__head">
        <p className="eyebrow">About me</p>
        <h2 className="visually-hidden" id="about-title">About Abdullah Al Noman</h2>
      </div>
      <p className="about__statement" data-split-color="">
        {"I'm Abdullah Al Noman "}
        {/* the comma stays with the photo: on a narrow phone it must not start a line */}
        <span className="about__nobr">
          <span className="about__face">
            <img src="/assets/images/noman-about-pill.webp" alt="" width="648" height="240" loading="lazy" />
          </span>
          ,
        </span>
        {" a web developer from Dhaka who builds fast websites and web apps, and uses AI tools to ship them quicker."}
      </p>
      <div className="about__grid">
        <div className="facts">
          <div className="fact" data-reveal="">
            <span className="fact__num"><span data-count={PROJECTS.length}>{PROJECTS.length}</span></span>
            <span className="fact__label">Projects in this portfolio, all with live sites or source code</span>
          </div>
          <div className="fact" data-reveal="">
            <span className="fact__num"><span data-count="22">22</span></span>
            <span className="fact__label">Languages, frameworks and tools in my stack</span>
          </div>
          <div className="fact" data-reveal="">
            <span className="fact__num">BSc</span>
            <span className="fact__label">{"Computer Science & Engineering, Daffodil International University"}</span>
          </div>
          <div className="fact" data-reveal="">
            <span className="fact__num">Now</span>
            <span className="fact__label">{"Junior Web Developer & SDR at Getweb Inc., Dhaka"}</span>
          </div>
        </div>
        <div className="about__copy" data-reveal="">
          <p>
            Most people call me Noman. I started with the front end, and I'm growing into a full-stack, AI-powered builder. Every project on this site is something I built myself, and that is how I keep learning.
          </p>
          <p>
            On the front end I work with HTML, Tailwind CSS and JavaScript, plus animation tools like GSAP and Lenis for smooth interactions. For bigger builds I use React and Next.js, Laravel and PHP on the back end, and Shopify for online stores. AI tools and prompt engineering help me build, test and automate faster.
          </p>
          <p>
            A portfolio, a landing page, an online store or a full web app: whatever the project, I care about clean code, fast loading and an experience that feels easy for the people using it.
          </p>
          <div className="about__links">
            <a className="chip" href="https://www.linkedin.com/in/abdullah-al-noman30/" target="_blank" rel="noopener noreferrer">{"LinkedIn "}<svg aria-hidden="true"><use href="#i-arrow-ur" /></svg></a>
            {" "}
            <a className="chip" href="https://github.com/alnoman30" target="_blank" rel="noopener noreferrer">{"GitHub "}<svg aria-hidden="true"><use href="#i-arrow-ur" /></svg></a>
            {" "}
            <a className="chip" href="https://www.instagram.com/noman.hehe/" target="_blank" rel="noopener noreferrer">{"Instagram "}<svg aria-hidden="true"><use href="#i-arrow-ur" /></svg></a>
            {" "}
            <a className="chip" href="https://www.facebook.com/alnoman30/" target="_blank" rel="noopener noreferrer">{"Facebook "}<svg aria-hidden="true"><use href="#i-arrow-ur" /></svg></a>
          </div>
        </div>
      </div>
    </section>
  );
}
