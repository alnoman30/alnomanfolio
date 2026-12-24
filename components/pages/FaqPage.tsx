/* FAQ PAGE · styles/pages.css, "FAQ" · lib/site/inner-pages.ts
   The big face on the left listens: it looks at the pointer and changes with the question
   you are on. The questions come from lib/faq.ts. */
import DoodleFace from "@/components/site/DoodleFace";
import { FAQ } from "@/lib/faq";
import PageHead, { JumpList } from "./PageHead";
import PageNext from "./PageNext";

export default function FaqPage() {
  return (
    <>
      <PageHead
        path="/faq"
        more="about working with Abdullah Al Noman"
        lead="What people ask before we start. Can't find your question? Just ask me."
        actions={<a href="/contact" className="btn btn--accent" data-magnetic=""><span className="btn__label">Ask a question</span><svg aria-hidden="true"><use href="#i-arrow" /></svg></a>}
      >
        <JumpList label="Questions by topic" items={FAQ.map((g) => ({ href: `#${g.id}`, text: g.title, side: <span className="jump__n">{g.items.length}</span> }))} />
      </PageHead>

      <section className="section qa" data-theme="light" aria-label="Questions and answers" data-qa="">
        <div className="qa__side" aria-hidden="true">
          <DoodleFace name="shy" className="qa__face" />
        </div>
        <div className="qa__groups">
          {FAQ.map((g, gi) => (
            <section className="qa__group" id={g.id} key={g.id} aria-labelledby={`${g.id}-title`} data-face={g.face}>
              <h2 className="qa__title" id={`${g.id}-title`}>{g.title}</h2>
              <div>
                {g.items.map((i, ii) => (
                  <details className="faq__item" key={i.q} open={gi === 0 && ii === 0}>
                    <summary className="faq__q">{i.q}<span className="faq__icon" aria-hidden="true" /></summary>
                    <div className="faq__a">
                      <p>
                        {i.a}
                        {i.link ? <>{" "}<a className="link" href={i.link.href} {...(i.link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{i.link.text}</a></> : null}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      <PageNext path="/faq" />
    </>
  );
}
