/* WORK PAGE · styles/pages.css, "Work"
   Every project of lib/projects.ts, two to a row, with tabs and a search field above them (lib/site/work-filter.ts).
   On phones the category menu of the home page takes the place of the tabs.
   A cover scrolls through the whole page of the project while the pointer is on it
   (same as Featured projects, lib/site/main.ts). */
import SearchField from "@/components/site/SearchField";
import { CATEGORIES } from "@/lib/project-categories";
import { PROJECTS, type Project } from "@/lib/projects";
import PageHead from "./PageHead";
import PageNext from "./PageNext";
import PixelCat from "./PixelCat";
import WorkMenu from "./WorkMenu";

const TABS = CATEGORIES.map(({ value, label }) => ({
  value,
  label: value === "all" ? "All" : label,
  count: value === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.cat.split(" ").includes(value)).length,
}));

/** What the search looks through. The second copy lets "ecommerce" and "nextjs" find e-commerce and Next.js. */
const findIn = (p: Project) => {
  const text = [p.name, p.kind, p.stack, p.tag, p.desc, ...(p.does ?? [])].join(" ");
  return `${text} ${text.replace(/[-.](?=\w)/g, "")}`.toLowerCase();
};

function Card({ p, first }: { p: Project; first?: boolean }) {
  return (
    <article className="pcard wk" data-cursor={p.label === "View code" ? "Code" : "Visit"} data-reveal="" data-cat={p.cat} data-wfind-in={findIn(p)}>
      <a href={p.href} target="_blank" rel="noopener noreferrer" className="pcard__link">
        <div className="pcard__media">
          <img className="pcard__cover" src={p.cover} alt={p.alt} width="1920" height="1200" loading={first ? undefined : "lazy"} decoding="async" />
          <img className="pcard__full" data-src={p.full} alt="" aria-hidden="true" />
          <span className="pcard__tag">{p.tag}</span>
        </div>
        <div className="wk__text">
          <h2 className="wk__name">{p.name}</h2>
          <p className="wk__kind">{p.kind}</p>
          <p className="wk__desc">{p.desc}</p>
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
        className="phead--short"
        more="and projects by Abdullah Al Noman"
        lead={`${PROJECTS.length} projects, all built by me. Open the live site or read the code, and click around as much as you like.`}
      />

      <section className="section works" aria-label="All projects">
        <search className="works__bar" data-wbar="" data-reveal="">
          <div className="wtabs" role="group" aria-label="Filter projects by category">
            <span className="wtabs__pill" aria-hidden="true" />
            {TABS.map((t, i) => (
              <button type="button" className="wtabs__tab" key={t.value} data-wtab={t.value} data-name={t.label} aria-pressed={i === 0}>
                {t.label}
                <span className="wtabs__count">{t.count}<span className="visually-hidden"> projects</span></span>
              </button>
            ))}
          </div>
          <WorkMenu />
          <SearchField label="Search projects" spellCheck={false} enterKeyHint="search" data-wfind="" />
          <p className="visually-hidden" role="status" data-wstatus="" />
        </search>

        <div className="works__list">
          {PROJECTS.map((p, i) => <Card key={p.name} p={p} first={i < 2} />)}
        </div>
        <div className="works__empty" hidden data-wempty="">
          <p data-wempty-text="" />
          <button type="button" className="btn btn--small" hidden data-weverywhere=""><span className="btn__label">Search all projects</span></button>
          <button type="button" className="btn btn--small" hidden data-wreset=""><span className="btn__label">Show all projects</span></button>
        </div>
      </section>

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
