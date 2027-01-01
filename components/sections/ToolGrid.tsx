/* TOOL CARDS: the thumbnail and, on the same card, the name. The clip plays while the pointer is on the card.
   Used by the Tools showcase (home page) and the Tools page.
   Behaviour: lib/site/tool-cards.ts, search: lib/site/tool-search.ts · Styles: styles/sections.css, "Tools" */
import type { Tool } from "@/lib/tools";

type Props = { tools: readonly Tool[]; heading?: "h2" | "h3"; className?: string };

export default function ToolGrid({ tools, heading: Name = "h3", className = "" }: Props) {
  return (
    <ul className={`tools__grid ${className}`.trim()}>
      {tools.map((t) => (
        <li className="tool" key={t.slug} data-find={`${t.name} ${t.find}`.toLowerCase()} data-reveal="">
          <a className="tool__link" href={`/tools/${t.slug}`} data-tool="">
            <div className="tool__media">
              <img src={`/assets/tools/${t.slug}.webp?v=2`} alt="" width="800" height="800" loading="lazy" decoding="async" />
              <video className="tool__clip" data-src={`/assets/tools/${t.slug}.mp4?v=2`} muted loop playsInline preload="none" tabIndex={-1} aria-hidden="true" />
            </div>
            <Name className="tool__name">{t.name}</Name>
          </a>
        </li>
      ))}
    </ul>
  );
}
