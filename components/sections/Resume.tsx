/* RESUME (light section) */
export default function Resume() {
  return (
    <section className="section resume" id="resume" data-theme="light" aria-labelledby="resume-title">
      <div className="section__head section__head--row">
        <div>
          <p className="eyebrow">Resume</p>
          <h2 className="title split" id="resume-title">{"Experience "}<span className="serif">{"& education"}</span></h2>
          <p className="hand-note"><span className="hand" style={{ "--r": "-2deg" }}>I learn by building</span></p>
        </div>
        <a href="/assets/resume/Abdullah-Al-Noman-Resume.pdf" className="btn btn--accent btn--view" target="_blank" rel="noopener" data-magnetic=""><span className="btn__label">View Resume</span><svg aria-hidden="true"><use href="#i-arrow-ur" /></svg></a>
      </div>
      <div className="resume__cols">
        <div>
          <h3 className="resume__label">Experience</h3>
          <div className="timeline">
            <span className="timeline__line" aria-hidden="true"><i className="hero__meteor hero__meteor--v" /></span>
            <article className="tl tl--now" data-reveal="">
              <span className="tl__date">Current</span>
              <h4 className="tl__role">{"Junior Web Developer & Sales Development Representative"}</h4>
              <p className="tl__org">Getweb Inc. · Dhaka, Bangladesh</p>
              <p className="tl__desc">
                I build user-friendly web applications at a software and IT company, and work directly with clients to drive growth, combining technical skills with communication and problem-solving.
              </p>
            </article>
            <article className="tl" data-reveal="">
              <span className="tl__date">Training</span>
              <h4 className="tl__role">{"Web Design & Development Course"}</h4>
              <p className="tl__org">Creative IT Institute</p>
              <p className="tl__desc">Trained in building modern, mobile-friendly websites with HTML, CSS and responsive design techniques.</p>
            </article>
          </div>
        </div>
        <div>
          <h3 className="resume__label">Education</h3>
          <div className="timeline">
            <span className="timeline__line" aria-hidden="true"><i className="hero__meteor hero__meteor--v" /></span>
            <article className="tl" data-reveal="">
              <span className="tl__date">2020 – 2024</span>
              <h4 className="tl__role">{"BSc in Computer Science & Engineering"}</h4>
              <p className="tl__org">Daffodil International University</p>
              <p className="tl__desc">A strong foundation in programming, software development and emerging technologies.</p>
            </article>
            <article className="tl" data-reveal="">
              <span className="tl__date">2018 – 2019</span>
              <h4 className="tl__role">Higher Secondary Certificate (HSC), Science</h4>
              <p className="tl__org">Ideal College, Dhanmondi</p>
            </article>
            <article className="tl" data-reveal="">
              <span className="tl__date">2016 – 2017</span>
              <h4 className="tl__role">Secondary School Certificate (SSC), Science</h4>
              <p className="tl__org">Ashrafabad High School</p>
            </article>
          </div>
        </div>
      </div>
      <div className="toolkit" id="skills">
        <div className="toolkit__top">
          <h3 className="resume__label">Toolkit</h3>
          <p>The languages, frameworks and tools I use every day, from responsive interfaces to full-stack applications.</p>
        </div>
        <div className="toolkit__grid">
          <article className="tk" data-reveal="">
            <header className="tk__head"><h4 className="tk__title">Languages</h4></header>
            <ul className="tk__items">
              <li><img src="/assets/images/skills/html.svg" alt="" width="20" height="20" loading="lazy" />HTML5</li>
              <li><img src="/assets/images/skills/css.svg" alt="" width="20" height="20" loading="lazy" />CSS3</li>
              <li><img src="/assets/images/skills/javascript.svg" alt="" width="20" height="20" loading="lazy" />JavaScript</li>
              <li><img src="/assets/images/skills/typescript.svg" alt="" width="20" height="20" loading="lazy" />TypeScript</li>
              <li><img src="/assets/images/skills/php.svg" alt="" width="20" height="20" loading="lazy" />PHP</li>
              <li><img src="/assets/images/skills/python.svg" alt="" width="20" height="20" loading="lazy" />Python</li>
            </ul>
          </article>
          <article className="tk" data-reveal="">
            <header className="tk__head"><h4 className="tk__title">{"Frameworks & libraries"}</h4></header>
            <ul className="tk__items">
              <li><img src="/assets/images/skills/react.svg" alt="" width="20" height="20" loading="lazy" />React</li>
              <li><img src="/assets/images/skills/laravel.svg" alt="" width="20" height="20" loading="lazy" />Laravel</li>
              <li><img src="/assets/images/skills/nodejs.svg" alt="" width="20" height="20" loading="lazy" />Node.js</li>
              <li><img src="/assets/images/skills/tailwindcss.svg" alt="" width="20" height="20" loading="lazy" />Tailwind CSS</li>
              <li><img src="/assets/images/skills/bootstrap.svg" alt="" width="20" height="20" loading="lazy" />Bootstrap</li>
              <li>
                <img src="/assets/images/skills/styledcomponents.svg" alt="" width="20" height="20" loading="lazy" />
                styled-components
              </li>
            </ul>
          </article>
          <article className="tk" data-reveal="">
            <header className="tk__head"><h4 className="tk__title">{"Databases & backend"}</h4></header>
            <ul className="tk__items">
              <li><img src="/assets/images/skills/mysql.svg" alt="" width="20" height="20" loading="lazy" />MySQL</li>
              <li><img src="/assets/images/skills/mongodb.svg" alt="" width="20" height="20" loading="lazy" />MongoDB</li>
              <li><img src="/assets/images/skills/firebase.svg" alt="" width="20" height="20" loading="lazy" />Firebase</li>
            </ul>
          </article>
          <article className="tk" data-reveal="">
            <header className="tk__head"><h4 className="tk__title">{"Tools & hosting"}</h4></header>
            <ul className="tk__items">
              <li><img src="/assets/images/skills/vite.svg" alt="" width="20" height="20" loading="lazy" />Vite</li>
              <li><img src="/assets/images/skills/git.svg" alt="" width="20" height="20" loading="lazy" />Git</li>
              <li><img src="/assets/images/skills/github.svg" alt="" width="20" height="20" loading="lazy" />GitHub</li>
              <li><img src="/assets/images/skills/figma.svg" alt="" width="20" height="20" loading="lazy" />Figma</li>
              <li><img src="/assets/images/skills/vscode.svg" alt="" width="20" height="20" loading="lazy" />VS Code</li>
              <li><img src="/assets/images/skills/pycharm.svg" alt="" width="20" height="20" loading="lazy" />PyCharm</li>
              <li><img src="/assets/images/skills/netlify.svg" alt="" width="20" height="20" loading="lazy" />Netlify</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
