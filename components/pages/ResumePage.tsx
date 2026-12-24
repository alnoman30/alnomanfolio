/* RESUME PAGE · styles/pages.css, "Resume"
   Same facts as the PDF in public/assets/resume: when the PDF changes, change this too. */
import PageHead, { JumpList } from "./PageHead";
import PageNext from "./PageNext";

const PDF = "/assets/resume/Abdullah-Al-Noman-Resume.pdf";

const JOBS = [
  {
    date: "Feb 2026 – now", role: "Frontend Developer", org: "Getweb Inc., Dhaka. On-site, full-time", now: true,
    does: [
      "Build and maintain responsive web applications with HTML, CSS, Tailwind CSS and JavaScript.",
      "Work with designers and back-end developers on modern, reusable UI components.",
      "Turn Figma designs into accurate, mobile-first pages with GSAP animation.",
    ],
  },
  {
    date: "Mar 2025 – now", role: "Sales Development Representative", org: "Getweb Inc., Dhaka", now: true,
    does: [
      "Find new clients through freelance platforms and LinkedIn.",
      "Look after client relationships and coordinate web projects with the developers, so they are delivered on time.",
    ],
  },
];

const PROJECTS = [
  { name: "Aahari", what: "Restaurant ordering website", stack: "React, Laravel 12, Tailwind CSS, REST API", href: "https://aahari.vercel.app/", text: "Menu, cart with coupons, checkout, table booking and live order tracking, plus an admin panel for orders, dishes, riders and reservations." },
  { name: "OpenLoop", what: "AI personal assistant", stack: "Next.js, Supabase, Google Gemini API", href: "https://openloop-alnoman.vercel.app/", text: "Keeps track of money owed, promises made and things you are waiting for. Understands Bangla and English, and shows a preview before it saves." },
  { name: "Tormuz", what: "Startup agency website", stack: "HTML5, Tailwind CSS v4, Vite, GSAP", href: "https://alnoman30.github.io/Tormuz/", text: "A responsive, multi-page agency site with services, case studies, testimonials, FAQ and blog pages." },
];

const SCHOOL = [
  { date: "2020 – 2024", role: "BSc in Computer Science & Engineering", org: "Daffodil International University", note: "Grade: A" },
  { date: "Certificate", role: "Frontend Web Development", org: "Creative IT Institute", note: "" },
  { date: "2019", role: "Higher Secondary Certificate (HSC), Science", org: "Ideal College, Dhanmondi", note: "" },
  { date: "2017", role: "Secondary School Certificate (SSC), Science", org: "Ashrafabad High School", note: "" },
];

/** icon: file name in /assets/images/skills */
const SKILLS: { title: string; items: [name: string, icon?: string][] }[] = [
  { title: "Languages", items: [["HTML5", "html"], ["CSS3", "css"], ["JavaScript", "javascript"], ["TypeScript", "typescript"], ["PHP", "php"], ["Python", "python"]] },
  { title: "Front end", items: [["React", "react"], ["Next.js"], ["Tailwind CSS", "tailwindcss"], ["Bootstrap", "bootstrap"], ["styled-components", "styledcomponents"], ["Figma to code", "figma"]] },
  { title: "Back end & data", items: [["Laravel", "laravel"], ["Node.js", "nodejs"], ["REST API"], ["MySQL", "mysql"], ["MongoDB", "mongodb"], ["Supabase"], ["Firebase", "firebase"]] },
  { title: "Animation", items: [["GSAP"], ["ScrollTrigger"], ["Lenis"], ["Splide.js"]] },
  { title: "AI & platforms", items: [["Google Gemini API"], ["Prompt engineering"], ["Shopify"]] },
  { title: "Tools", items: [["Git", "git"], ["GitHub", "github"], ["Vite", "vite"], ["VS Code", "vscode"], ["Vercel"], ["Netlify", "netlify"]] },
];

export default function ResumePage() {
  return (
    <>
      <PageHead
        path="/resume"
        more="of Abdullah Al Noman, web developer in Dhaka"
        lead="Web developer with more than 1.5 years of experience in responsive websites and full-stack web apps, and in talking to the clients who need them."
        actions={
          <>
            <a href={PDF} className="btn btn--accent btn--view" target="_blank" rel="noopener" data-magnetic=""><span className="btn__label">View as PDF</span><svg aria-hidden="true"><use href="#i-arrow-ur" /></svg></a>
            <a href={PDF} className="hero__link" download="">{"Download "}<svg aria-hidden="true"><use href="#i-download" /></svg></a>
          </>
        }
      >
        <JumpList
          label="Parts of the resume"
          items={[
            { href: "#experience", text: "Experience" },
            { href: "#projects", text: "Projects" },
            { href: "#education", text: "Education" },
            { href: "#skills", text: "Skills" },
          ]}
        />
      </PageHead>

      <div className="section cv" data-theme="light">
        <section className="cv__part" id="experience" aria-labelledby="cv-work">
          <h2 className="cv__title" id="cv-work">Experience</h2>
          <div className="timeline">
            <span className="timeline__line" aria-hidden="true"><i className="hero__meteor hero__meteor--v" /></span>
            {JOBS.map((j) => (
              <article className={j.now ? "tl tl--now" : "tl"} key={j.role} data-reveal="">
                <span className="tl__date">{j.date}</span>
                <h3 className="tl__role">{j.role}</h3>
                <p className="tl__org">{j.org}</p>
                <ul className="cv__does">{j.does.map((d) => <li key={d}>{d}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className="cv__part" id="projects" aria-labelledby="cv-projects">
          <h2 className="cv__title" id="cv-projects">Projects</h2>
          <div>
            <ul className="cv__projects">
              {PROJECTS.map((p) => (
                <li key={p.name} data-reveal="">
                  <a href={p.href} target="_blank" rel="noopener noreferrer">
                    <span className="cv__pname">{p.name}<svg aria-hidden="true"><use href="#i-arrow-ur" /></svg></span>
                    <span className="cv__pwhat">{p.what}</span>
                    <span className="cv__ptext">{p.text}</span>
                    <span className="cv__pstack">{p.stack}</span>
                    <span className="visually-hidden">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="cv__more"><a className="link" href="/work">See all projects</a></p>
          </div>
        </section>

        <section className="cv__part" id="education" aria-labelledby="cv-school">
          <h2 className="cv__title" id="cv-school">Education</h2>
          <div className="timeline">
            <span className="timeline__line" aria-hidden="true"><i className="hero__meteor hero__meteor--v" /></span>
            {SCHOOL.map((s) => (
              <article className="tl" key={s.role} data-reveal="">
                <span className="tl__date">{s.date}</span>
                <h3 className="tl__role">{s.role}</h3>
                <p className="tl__org">{s.org}</p>
                {s.note ? <p className="tl__desc">{s.note}</p> : null}
              </article>
            ))}
          </div>
        </section>

        <section className="cv__part" id="skills" aria-labelledby="cv-skills">
          <h2 className="cv__title" id="cv-skills">Skills</h2>
          <dl className="cv__skills">
            {SKILLS.map((g) => (
              <div key={g.title} data-reveal="">
                <dt>{g.title}</dt>
                <dd>
                  <ul className="tk__items">
                    {g.items.map(([name, icon]) => (
                      <li key={name} className={icon ? undefined : "is-plain"}>
                        {icon ? <img src={`/assets/images/skills/${icon}.svg`} alt="" width="20" height="20" loading="lazy" /> : null}
                        {name}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="cv__part" aria-labelledby="cv-more">
          <h2 className="cv__title" id="cv-more">Also</h2>
          <dl className="cv__also" data-reveal="">
            <div><dt>Programmer</dt><dd>DIU Computer & Programming Club, 2020 – 2023</dd></div>
            <div><dt>Volunteer</dt><dd>Daffodil Prothom Alo Bondhushava, 2020 – 2023</dd></div>
            <div><dt>Languages</dt><dd>Bengali (native), English (professional working proficiency)</dd></div>
          </dl>
        </section>
      </div>

      <PageNext path="/resume" />
    </>
  );
}
