/* THE PAGE OF ONE TOOL (/tools/<slug>)
   1. name, lead and "How it works", then the tool itself (components/tools, picked by ToolApp)
   2. the guide in a white section: how to, what you can do, what it is, more about it, questions
   3. four more tools
   Texts: lib/tool-content.ts · Styles: styles/pages.css, "One tool", and styles/tool-ui.css */
import HeroMeteors from "@/components/sections/HeroMeteors";
import ToolGrid from "@/components/sections/ToolGrid";
import ToolApp from "@/components/tools/ToolApp";
import ToolIcon from "@/components/tools/ToolIcon";
import { TOOL_CONTENT } from "@/lib/tool-content";
import { moreTools, type Tool } from "@/lib/tools";

export default function ToolPage({ tool }: { tool: Tool }) {
  const c = TOOL_CONTENT[tool.slug];
  return (
    <>
      <section className="onetool" aria-labelledby="page-title">
        <div className="phead__grid" aria-hidden="true" />
        <HeroMeteors className="phead__meteors" />
        <div className="onetool__in">
          <div className="onetool__top">
            <a href="/tools" className="btn btn--small onetool__back"><span className="btn__label">All tools</span><svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
            <h1 className="onetool__name" id="page-title">{tool.name}</h1>
            <p className="onetool__lead">{c.lead}</p>
          </div>
          <aside className="onetool__how" aria-labelledby="how-title">
            <h2 id="how-title">How it works</h2>
            <ol>
              {c.quick.map(([icon, text], i) => <li key={text} style={{ "--i": i }}><span className="onetool__key"><ToolIcon name={icon} /></span>{text}</li>)}
            </ol>
            <p className="onetool__safe"><span className="onetool__key"><ToolIcon name="lock" /></span><span><strong>{c.privacy[0]}</strong> {c.privacy[1]}</span></p>
          </aside>
          <div className="onetool__app">
            <ToolApp slug={tool.slug} />
          </div>
        </div>
      </section>

      <article className="section guide" data-theme="light" aria-label={`Guide to ${tool.name}`}>
        <section className="guide__part" aria-labelledby="howto-title">
          <h2 className="guide__title" id="howto-title">{c.howTo.title}</h2>
          <div>
            <p className="guide__intro">{c.howTo.intro}</p>
            <h3 className="guide__label">{`To use ${tool.name}:`}</h3>
            <ol className="guide__steps">
              {c.howTo.steps.map((step, i) => <li key={step} data-reveal=""><span aria-hidden="true">{i + 1}</span><p>{step}</p></li>)}
            </ol>
          </div>
        </section>

        <section className="guide__part" aria-labelledby="can-title">
          <h2 className="guide__title" id="can-title">{`With ${tool.name}, you can`}</h2>
          <ul className="guide__can">
            {c.can.map((item) => <li key={item}><ToolIcon name="check" />{item}</li>)}
          </ul>
        </section>

        {[c.what, c.more].map((part, i) => (
          <section className="guide__part" key={part.title} aria-labelledby={`about-${i}`}>
            <h2 className="guide__title" id={`about-${i}`}>{part.title}</h2>
            <div className="guide__text">{part.text.map((p) => <p key={p}>{p}</p>)}</div>
          </section>
        ))}

        <section className="guide__part" aria-labelledby="faq-title">
          <h2 className="guide__title" id="faq-title">Frequently asked questions</h2>
          <div>
            {c.faq.map((f, i) => (
              <details className="faq__item" key={f.q} open={i === 0}>
                <summary className="faq__q">{f.q}<span className="faq__icon" aria-hidden="true" /></summary>
                <div className="faq__a"><p>{f.a}</p></div>
              </details>
            ))}
          </div>
        </section>
      </article>

      <section className="section moretools" aria-labelledby="more-title">
        <div className="section__head tools__head">
          <h2 className="title split" id="more-title">{"More "}<span className="serif">tools</span></h2>
          <a href="/tools" className="btn tools__all" data-magnetic=""><span className="btn__label">Show all</span><svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
        </div>
        <ToolGrid tools={moreTools(tool.slug, 4)} />
      </section>
    </>
  );
}
