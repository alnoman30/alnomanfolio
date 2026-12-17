/* HERO */
export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__stage">
        <div className="hero__grid" aria-hidden="true" />
        <div className="hero__glow" aria-hidden="true" />
        <h1 className="hero__name" id="hero-title">
          <span className="visually-hidden">{"Abdullah "}</span>
          {" "}
          <span className="hero__word">Al</span>
          {" "}
          <span className="hero__word">Noman</span>
          {" "}
          <span className="visually-hidden">, web developer building with code and AI tools</span>
        </h1>
        <div className="hero__echoes" aria-hidden="true">
          <span className="hero__echo">Al Noman</span>
          {" "}
          <span className="hero__echo">Al Noman</span>
          {" "}
          <span className="hero__echo">Al Noman</span>
        </div>
        <ul className="tiles" aria-label="Tools I build with">
          <li className="tile t1">
            <span className="tile__face"><img src="/assets/images/skills/react.svg" alt="React" width="40" height="40" /></span>
          </li>
          <li className="tile t2">
            <span className="tile__face"><img src="/assets/images/skills/laravel.svg" alt="Laravel" width="40" height="40" /></span>
          </li>
          <li className="tile t3">
            <span className="tile__face"><img src="/assets/images/skills/tailwindcss.svg" alt="Tailwind CSS" width="40" height="40" /></span>
          </li>
          <li className="tile t4">
            <span className="tile__face"><img src="/assets/images/skills/javascript.svg" alt="JavaScript" width="40" height="40" /></span>
          </li>
          <li className="tile t5">
            <span className="tile__face"><img src="/assets/images/skills/php.svg" alt="PHP" width="40" height="40" /></span>
          </li>
          <li className="tile t6">
            <span className="tile__face"><img src="/assets/images/skills/typescript.svg" alt="TypeScript" width="40" height="40" /></span>
          </li>
          <li className="tile t7">
            <span className="tile__face"><img src="/assets/images/skills/nodejs.svg" alt="Node.js" width="40" height="40" /></span>
          </li>
          <li className="tile t8">
            <span className="tile__face"><img src="/assets/images/skills/vite.svg" alt="Vite" width="40" height="40" /></span>
          </li>
          <li className="tile t9">
            <span className="tile__face"><img src="/assets/images/skills/figma.svg" alt="Figma" width="40" height="40" /></span>
          </li>
          <li className="tile t10 tile--ai">
            <span className="tile__face"><b aria-hidden="true">AI</b><span className="visually-hidden">AI tools</span></span>
          </li>
        </ul>
        <p className="hero__note" aria-hidden="true">
          that's me. I'll be the one
          <br />
          {"actually building your site "}
          <svg viewBox="0 0 90 40" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M4 30c18-14 44-20 76-10" /><path d="M70 12l11 8-12 6" /></svg>
        </p>
        <figure className="hero__portrait">
          <img src="/assets/images/noman-main-hero.webp?v=3" srcSet="/assets/images/noman-main-hero-800.webp?v=3 800w, /assets/images/noman-main-hero.webp?v=3 1127w" sizes="(max-width: 900px) min(100vw, 520px), min(96vh, 64vw)" alt="Abdullah Al Noman, web developer in Dhaka, in a white jacket" width="1127" height="976" fetchPriority="high" />
        </figure>
        <div className="hero__bar">
          <div className="hero__intro">
            <p className="eyebrow eyebrow--dot">Web developer · Dhaka, Bangladesh · Available worldwide</p>
            <p className="hero__tagline">
              <span className="line">{"Websites & web apps,"}</span>
              {" "}
              <span className="line">built with code</span>
              {" "}
              <span className="line serif">and smart AI tools.</span>
            </p>
          </div>
          <div className="hero__actions">
            <div className="hero__cta">
              <a href="#contact" className="btn btn--accent" data-magnetic=""><span className="btn__label">Start a project</span><svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
              {" "}
              <a href="#work" className="hero__link">{"See the work "}<svg aria-hidden="true"><use href="#i-arrow-dr" /></svg></a>
              {" "}
              <a href="/assets/resume/Abdullah-Al-Noman-Resume.pdf" className="hero__link" target="_blank" rel="noopener">{"View CV "}<svg aria-hidden="true"><use href="#i-arrow-ur" /></svg></a>
            </div>
            <div className="hero__socials">
              <a className="icon-link" href="mailto:alnomaan30@gmail.com" aria-label="Email Abdullah Al Noman"><svg aria-hidden="true"><use href="#i-mail" /></svg></a>
              {" "}
              <a className="icon-link" href="https://www.linkedin.com/in/abdullah-al-noman30/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><svg aria-hidden="true"><use href="#i-linkedin" /></svg></a>
              {" "}
              <a className="icon-link" href="https://github.com/alnoman30" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><svg aria-hidden="true"><use href="#i-github" /></svg></a>
              {" "}
              <a className="icon-link" href="https://www.instagram.com/noman.hehe/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><svg aria-hidden="true"><use href="#i-instagram" /></svg></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
