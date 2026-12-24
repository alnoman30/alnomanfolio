/* TOOLS PAGE · styles/pages.css, "Tools"
   The tools come from lib/tools.ts. Boxes that are still free show a face; while there is
   no tool at all, the shelf says so and asks for ideas. */
import DoodleFace from "@/components/site/DoodleFace";
import type { DoodleName } from "@/lib/doodles";
import { TOOLS, type Tool } from "@/lib/tools";
import PageHead from "./PageHead";
import PageNext from "./PageNext";

const FACES: DoodleName[] = ["star", "laugh", "shy", "smile", "grumpy"];
const MIN_BOXES = 6;
const COLUMNS = 3; // desktop, same in pages.css

function Box({ tool, face }: { tool: Tool; face: DoodleName }) {
  const outside = /^https?:/.test(tool.href);
  return (
    <li className="shelf__box">
      <a className="shelf__link" href={tool.href} {...(outside ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        <span className="shelf__icon">
          {tool.icon ? <img src={tool.icon} alt="" width="56" height="56" loading="lazy" decoding="async" /> : <DoodleFace name={face} />}
        </span>
        {tool.category ? <span className="shelf__cat">{tool.category}</span> : null}
        <span className="shelf__text">
          <strong>{tool.name}</strong>
          <span>{tool.desc}</span>
        </span>
        <svg className="shelf__go" aria-hidden="true"><use href="#i-arrow-ur" /></svg>
        {outside ? <span className="visually-hidden"> (opens in a new tab)</span> : null}
      </a>
    </li>
  );
}

export default function ToolsPage() {
  const empty = TOOLS.length === 0;
  // the last row is always full, and the shelf never looks lost with one or two tools on it
  const boxes = Math.max(MIN_BOXES, Math.ceil(TOOLS.length / COLUMNS) * COLUMNS);
  const free = boxes - TOOLS.length;
  return (
    <>
      <PageHead
        path="/tools"
        more="by Abdullah Al Noman"
        lead="A shelf for handy things: small tools that make building for the web quicker, collected in one place."
      />

      <section className="section shelf" aria-label={empty ? "The shelf is empty for now" : "Tools"}>
        <ul className="shelf__grid">
          {TOOLS.map((t, i) => <Box key={t.name} tool={t} face={FACES[i % FACES.length]} />)}
          {empty ? (
            <li className="shelf__box shelf__box--note">
              <h2>The shelf is still empty</h2>
              <p>The first tools are on their way. Is there a small tool you keep wishing for? Tell me, and it may be the first one here.</p>
              <a href="/contact" className="btn btn--accent" data-magnetic=""><span className="btn__label">Suggest a tool</span><svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
            </li>
          ) : null}
          {Array.from({ length: empty ? 4 : free }, (_, i) => (
            <li className="shelf__box shelf__box--free" key={i} aria-hidden="true"><DoodleFace name={FACES[(TOOLS.length + i) % FACES.length]} /></li>
          ))}
        </ul>
      </section>

      <PageNext path="/tools" />
    </>
  );
}
