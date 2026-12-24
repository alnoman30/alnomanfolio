/* TOOLS SHOWCASE (home page): the first tools of lib/tools.ts, "Show all" opens /tools */
import { HOME_TOOLS, TOOLS } from "@/lib/tools";
import ToolGrid from "./ToolGrid";

export default function Tools() {
  return (
    <section className="section tools" id="tools" aria-labelledby="tools-title">
      <div className="section__head tools__head">
        <div>
          <p className="eyebrow">Small web tools</p>
          <h2 className="title split" id="tools-title">{"Tools "}<span className="serif">showcase</span></h2>
        </div>
        <a href="/tools" className="btn tools__all" data-magnetic=""><span className="btn__label">Show all</span><svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
      </div>
      <ToolGrid tools={TOOLS.slice(0, HOME_TOOLS)} />
    </section>
  );
}
