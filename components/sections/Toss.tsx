/* EVERYTHING YOUR WEBSITE NEEDS (throwable pills) */
import HeroMeteors from "./HeroMeteors";
import PillIcon, { type PillIconName } from "./PillIcon";

const PILLS: [label: string, icon: PillIconName][] = [
  ["Responsive websites", "responsive"],
  ["Figma to code", "figma"],
  ["React apps", "react"],
  ["Laravel back ends", "laravel"],
  ["Tailwind CSS", "tailwind"],
  ["Shopify stores", "shopify"],
  ["AI automation", "robot"],
  ["Prompt engineering", "prompt"],
  ["Landing pages", "landing"],
  ["Mobile-first", "phone"],
  ["MySQL databases", "mysql"],
  ["Clean code", "code"],
  ["Fast load times", "bolt"],
  ["SEO-friendly markup", "search"],
  ["Accessibility", "access"],
  ["Git & GitHub", "git"],
];

export default function Toss() {
  return (
    <section className="toss" aria-labelledby="toss-title">
      <div className="toss__grid" aria-hidden="true" />
      <HeroMeteors className="toss__meteors" />
      <div className="toss__head">
        <h2 className="toss__title" id="toss-title">{"Everything your website needs, "}<span className="serif">one developer.</span></h2>
        <p>
          From the first Figma frame to a fast, live site: front end, back end, the store and the AI-assisted workflow in between. One developer, Abdullah Al Noman, that you can talk to directly.
        </p>
        <span className="hand" style={{ "--r": "-3deg" }}>go on, throw them around</span>
      </div>
      <ul className="toss__pills" data-toss="" aria-label="What I can handle in a project">
        {PILLS.map(([label, icon]) => (
          <li className="pill" key={label}><PillIcon name={icon} />{label}</li>
        ))}
      </ul>
    </section>
  );
}
