/* WORK PAGE · styles/pages.css, "Work"
   Products first, large and with what they do; then the Laravel builds and the front ends.
   A cover scrolls through the whole page of the project while the pointer is on it
   (same as Featured projects, lib/site/main.ts). The projects come from lib/projects.ts. */
import { PROJECTS, type Project, type ProjectGroup } from "@/lib/projects";
import PageHead, { JumpList } from "./PageHead";
import PageNext from "./PageNext";
import PixelCat from "./PixelCat";

const of = (group: ProjectGroup) => PROJECTS.filter((p) => p.group === group);

const GROUPS: { id: string; group: ProjectGroup; title: [string, string]; jump: string; text: string }[] = [
  { id: "products", group: "product", title: ["Full ", "products"], jump: "Full products", text: "Complete apps with a database behind them. Two of them have AI inside." },
  { id: "laravel", group: "laravel", title: ["Laravel ", "builds"], jump: "Laravel builds", text: "Back end and front end in one. The code of both is open on GitHub." },
  { id: "front-ends", group: "front", title: ["Front ", "ends"], jump: "Front ends", text: "Designs turned into responsive pages, in React or plain HTML and Tailwind CSS." },
];

function Media({ p, first }: { p: Project; first?: boolean }) {
  return (
    <div className="pcard__media">
      <img className="pcard__cover" src={p.cover} alt={p.alt} width="1920" height="1200" loading={first ? undefined : "lazy"} decoding="async" />
      <img className="pcard__full" data-src={p.full} alt="" aria-hidden="true" />
    </div>
  );
}

function Card({ p, first }: { p: Project; first?: boolean }) {
  return (
    <article className={p.does ? "pcard wk wk--big" : "pcard wk"} data-cursor={p.label === "View code" ? "Code" : "Visit"} data-reveal="">
      <a href={p.href} target="_blank" rel="noopener noreferrer" className="pcard__link">
        <Media p={p} first={first} />
        <div className="wk__text">
          <h3 className="wk__name">{p.name}</h3>
          <p className="wk__kind">{p.kind}</p>
          <p className="wk__desc">{p.desc}</p>
          {p.does ? <ul className="wk__does">{p.does.map((d) => <li key={d}>{d}</li>)}</ul> : null}
          <p className="wk__stack">{p.stack}</p>
          <span className="visually-hidden">{`${p.label} (opens in a new tab)`}</span>
        </div>
      </a>
    </article>
  );
}

export default function WorkPage() {
  return (
    <>
      <PageHead
        path="/work"
        more="and projects by Abdullah Al Noman"
        lead={`${PROJECTS.length} projects, all built by me. Open the live site or read the code, and click around as much as you like.`}
      >
        <JumpList
          label="Projects on this page"
          items={GROUPS.map((g) => ({ href: `#${g.id}`, text: g.jump, side: <span className="jump__n">{of(g.group).length}</span> }))}
        />
      </PageHead>

      {GROUPS.map((g, gi) => (
        <section className={`section wgroup wgroup--${g.group}`} id={g.id} key={g.id} aria-labelledby={`${g.id}-title`}>
          <div className="wgroup__head">
            <h2 className="title split" id={`${g.id}-title`}>{g.title[0]}<span className="serif">{g.title[1]}</span></h2>
            <p className="section__lead">{g.text}</p>
          </div>
          <div className="wgroup__list">
            {of(g.group).map((p, i) => <Card key={p.name} p={p} first={gi === 0 && i === 0} />)}
          </div>
        </section>
      ))}

      <section className="section ghub" data-theme="light" aria-labelledby="more-title">
        <a className="ghub__card" href="https://github.com/alnoman30?tab=repositories" target="_blank" rel="noopener noreferrer" data-reveal="">
          <span className="ghub__tag">View my GitHub<svg aria-hidden="true"><use href="#i-arrow-ur" /></svg></span>
          <h2 id="more-title">More on GitHub</h2>
          <p>My other repositories, and the code of this website too.</p>
          <span className="ghub__cat"><PixelCat /></span>
          <span className="visually-hidden"> (opens in a new tab)</span>
        </a>
        <figure className="ghub__say" data-reveal="">
          <blockquote>Don't take my word for it. Open the code and see how I work.</blockquote>
          <figcaption>
            <img src="/assets/images/noman-avatar.webp" alt="" width="160" height="160" loading="lazy" decoding="async" />
            <span><strong>Abdullah Al Noman</strong>Web Developer</span>
          </figcaption>
        </figure>
      </section>

      <PageNext path="/work" />
    </>
  );
}
