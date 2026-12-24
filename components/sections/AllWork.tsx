import CategorySelect from "./CategorySelect";
import HeroMeteors from "./HeroMeteors";
import { PROJECTS } from "@/lib/projects";

/** The first FIRST_SHOWN projects are visible, the rest wait behind "Load more".
    Keep in step with the same number in lib/site/main.ts (applyCards). */
const FIRST_SHOWN = 6;

/* PROJECT INDEX: ALL WORK (image-first card grid with search, category menu and quick look).
   The whole card opens the project; "Quick look" sits on the picture. */
export default function AllWork() {
  return (
    <section className="section allwork" id="projects" aria-labelledby="index-title">
      <div className="allwork__lines" aria-hidden="true" />
      <HeroMeteors className="allwork__meteors" />
      <div className="section__head allwork__head">
        <div>
          <p className="eyebrow">Project index</p>
          <h2 className="title split" id="index-title">{"All "}<span className="serif">work</span></h2>
          <p className="hand-note"><span className="hand" style={{ "--r": "3deg" }}>10 builds and counting</span></p>
        </div>
        <div className="allwork__tools">
          <label className="tsearch">
            <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            {" "}
            <span className="visually-hidden">Search projects</span>
            {" "}
            <input type="search" placeholder="Search projects" autoComplete="off" data-tsearch="" />
          </label>
          <CategorySelect />
        </div>
      </div>
      <ul className="tgrid">
        {PROJECTS.map((p, i) => (
          <li
            key={p.name}
            className={i < FIRST_SHOWN ? "tcard" : "tcard is-more"}
            data-cat={p.cat}
            data-search={`${p.name} ${p.kind} ${p.stack}`.toLowerCase()}
            data-title={`${p.name} – ${p.kind}`}
          >
            <div className="tcard__media">
              <img className="tcard__shot" src={p.cover} alt={p.alt} width="960" height="600" loading="lazy" decoding="async" />
              <img className="tcard__full" data-src={p.full} alt="" aria-hidden="true" />
              <span className="tcard__tag">{p.tag}</span>
              <button type="button" className="tcard__look" data-look="">
                Quick look<span className="visually-hidden">{` at ${p.name}`}</span>
              </button>
            </div>
            <div className="tcard__body">
              <div className="tcard__top">
                <h3 className="tcard__title">
                  <a className="tcard__link" href={p.href} target="_blank" rel="noopener noreferrer" data-label={p.label}>
                    {p.name}
                    <span className="visually-hidden">{`, ${p.label.toLowerCase()} (opens in a new tab)`}</span>
                  </a>
                </h3>
                <span className="tcard__go" aria-hidden="true"><svg><use href="#i-arrow-ur" /></svg></span>
              </div>
              <p className="tcard__kind">{p.kind}</p>
              <p className="tcard__stack">{p.stack}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="tgrid__empty" hidden data-tempty="">No project matches that yet. Try another word or category.</p>
      <div className="tgrid__foot">
        <button type="button" className="btn tbtn--more" data-tmore=""><span className="btn__label">Load more</span><svg aria-hidden="true"><use href="#i-arrow" /></svg></button>
      </div>
      <dialog className="tlook" aria-labelledby="tlook-title" data-tlook="">
        <div className="tlook__bar">
          <span className="tlook__dots" aria-hidden="true"><i /><i /><i /></span>
          <p className="tlook__title" id="tlook-title" />
          <a className="btn btn--small" href="#" target="_blank" rel="noopener noreferrer" data-tlook-link="">Visit site</a>
          {" "}
          <button type="button" className="tlook__close" aria-label="Close quick look" data-tlook-close=""><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
        </div>
        <div className="tlook__body" data-lenis-prevent="" tabIndex={0}><img alt="" data-tlook-img="" /></div>
      </dialog>
    </section>
  );
}
