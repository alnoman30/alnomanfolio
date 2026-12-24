/* THE PAGE OF ONE TOOL (/tools/<slug>): its name and the way back. The rest is still empty:
   the tool itself comes in as children (app/tools/[slug]/page.tsx).
   Styles: styles/pages.css, "One tool" */
import type { ReactNode } from "react";
import HeroMeteors from "@/components/sections/HeroMeteors";
import type { Tool } from "@/lib/tools";

export default function ToolPage({ tool, children }: { tool: Tool; children?: ReactNode }) {
  return (
    <section className="onetool" aria-labelledby="page-title">
      <div className="phead__grid" aria-hidden="true" />
      <HeroMeteors className="phead__meteors" />
      <div className="onetool__in">
        <a href="/tools" className="btn btn--small onetool__back"><span className="btn__label">All tools</span><svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
        <h1 className="onetool__name" id="page-title">{tool.name}</h1>
        {children}
      </div>
    </section>
  );
}
