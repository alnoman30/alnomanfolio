/* The top of every page: its name, very big (.bigword in styles/page-cover.css), a lead, and room for something of the page itself on the right. */
import type { ReactNode } from "react";
import DoodleFace from "@/components/site/DoodleFace";
import HeroMeteors from "@/components/sections/HeroMeteors";
import { pageOf, type PagePath } from "@/lib/pages";

type Props = {
  path: PagePath;
  /** the rest of the heading for screen readers and search, e.g. "Abdullah Al Noman" after "About" */
  more?: string;
  lead: ReactNode;
  actions?: ReactNode;
  className?: string;
  children?: ReactNode;
};

export default function PageHead({ path, more, lead, actions, className = "", children }: Props) {
  const page = pageOf(path)!;
  return (
    <section className={`phead ${className}`.trim()} aria-labelledby="page-title">
      <div className="phead__grid" aria-hidden="true" />
      <HeroMeteors className="phead__meteors" />
      <h1 className="bigword" id="page-title">
        <span className="bigword__mask"><span className="bigword__t">{page.label}</span></span>
        {more ? <span className="visually-hidden">{` ${more}`}</span> : null}
        <DoodleFace name={page.face} className="bigword__face" />
      </h1>
      <div className="phead__row">
        <div className="phead__text" data-reveal="">
          <p className="phead__lead">{lead}</p>
          {actions ? <div className="phead__actions">{actions}</div> : null}
        </div>
        {children ? <div className="phead__side" data-reveal="">{children}</div> : null}
      </div>
    </section>
  );
}

/** Links to the parts of the page, shown on the right of its head. */
export function JumpList({ label, items }: { label: string; items: { href: string; text: string; side?: ReactNode }[] }) {
  return (
    <nav className="jump" aria-label={label}>
      {items.map((i) => (
        <a href={i.href} key={i.href}>
          <span>{i.text}</span>
          {i.side}
        </a>
      ))}
    </nav>
  );
}
