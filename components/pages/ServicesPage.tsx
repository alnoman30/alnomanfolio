/* SERVICES PAGE · styles/pages.css, "Services" · lib/site/inner-pages.ts
   Desktop: the clip on the left stays put and changes with the service you are reading.
   Phones: every service carries its own clip. The services come from lib/services.ts. */
import PillIcon from "@/components/sections/PillIcon";
import { projectByName } from "@/lib/projects";
import { SERVICES } from "@/lib/services";
import PageHead, { JumpList } from "./PageHead";
import PageNext from "./PageNext";

const STEPS = [
  { title: "You send a short brief", text: "Your goals, your audience, and any designs or reference sites you like. A few lines are enough." },
  { title: "I suggest a plan", text: "I reply by email with my questions, the stack that fits and the next steps." },
  { title: "I build it", text: "Mobile-first, with the code in Git, and you see the work while it takes shape." },
  { title: "We put it live", text: "I check it on phones and desktops, keep it light, and publish it." },
];

function Clip({ id, name, className }: { id: string; name: string; className: string }) {
  return (
    <video
      className={className}
      src={`/assets/services/${id}.mp4`}
      poster={`/assets/services/${id}.webp`}
      width={720}
      height={720}
      muted
      loop
      playsInline
      preload="none"
      tabIndex={-1}
      aria-label={`Preview: ${name}`}
    />
  );
}

export default function ServicesPage() {
  return (
    <>
      <PageHead
        path="/services"
        more="by Abdullah Al Noman, web developer"
        lead="From a single landing page to a full-stack web app. Pick one service, or hand me the whole build, from design file to launch."
      >
        <JumpList label="Services on this page" items={SERVICES.map((s) => ({ href: `#${s.id}`, text: s.name, side: <PillIcon name={s.icon} /> }))} />
      </PageHead>

      <section className="section sv" aria-label="Services in detail" data-sv="">
        <div className="sv__stage" aria-hidden="true">
          <div className="sv__clips">
            {SERVICES.map((s, i) => <Clip key={s.id} id={s.id} name={s.name} className={i === 0 ? "sv__clip is-on" : "sv__clip"} />)}
          </div>
        </div>
        <div className="sv__list">
          {SERVICES.map((s) => (
            <article className="sv__item" id={s.id} key={s.id} data-sv-item="">
              <Clip id={s.id} name={s.name} className="sv__own" />
              <h2 className="sv__name">{s.name}</h2>
              <p className="sv__desc">{s.desc}</p>
              <ul className="sv__gets">
                {s.gets.map((g) => <li key={g}>{g}</li>)}
              </ul>
              {s.seen.length ? (
                <div className="sv__seen">
                  <p>Built this way</p>
                  <ul>
                    {s.seen.map((n) => {
                      const p = projectByName(n)!;
                      return (
                        <li key={n}>
                          <a href={p.href} target="_blank" rel="noopener noreferrer">
                            <img src={p.cover} alt="" width="1920" height="1200" loading="lazy" decoding="async" />
                            <span>{p.name}<span className="visually-hidden"> (opens in a new tab)</span></span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section className="section steps" data-theme="light" aria-labelledby="steps-title">
        <h2 className="title split" id="steps-title">{"How a project "}<span className="serif">goes</span></h2>
        <ol className="steps__list">
          {STEPS.map((s, i) => (
            <li key={s.title} data-reveal="">
              <span className="steps__n" aria-hidden="true">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="steps__foot" data-reveal="">
          <p>Not sure which service you need? Tell me about the project and I'll suggest the right one.</p>
          <a href="/contact" className="btn btn--accent" data-magnetic=""><span className="btn__label">Start a project</span><svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
        </div>
      </section>

      <PageNext path="/services" />
    </>
  );
}
