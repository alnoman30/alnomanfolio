/* Header and menu panel.
   At the top of the page the header is a plain full-width bar with the links.
   Once you scroll it shrinks into a small glass island (logo, where you are,
   Let's talk, menu). The menu opens the full-width bar again, blurs the page and
   draws a dark grid panel on the right (meteors run along the grid lines and the
   cells fill in behind them, menu-grid.ts).
   An icy light keeps travelling around the menu (IcyRing). The memoji opens the
   memoji dialog; the name next to it goes home. Let's talk opens the Cal.com calendar.
   Behaviour: lib/site/main.ts (island, menu), lib/site/menu-grid.ts, lib/site/doodle-faces.ts,
   lib/site/memoji-dialog.ts, lib/site/talk-modal.ts and lib/site/music-player.ts. */
import DoodleFace from "./DoodleFace";
import IcyRing from "./IcyRing";
import MusicIcon from "./MusicIcon";
import HeroMeteors from "../sections/HeroMeteors";
import type { DoodleName } from "@/lib/doodles";
import { MEMOJI_AVATAR } from "@/lib/memojis";

/* indent: how many grid columns the link moves to the right */
const LINKS: { href: string; label: string; face: DoodleName; indent: number }[] = [
  { href: "#about", label: "About", face: "star", indent: 1 },
  { href: "#services", label: "Services", face: "smile", indent: 2 },
  { href: "#work", label: "Work", face: "grumpy", indent: 0 },
  { href: "#resume", label: "Resume", face: "laugh", indent: 2 },
  { href: "#faq", label: "FAQ", face: "shy", indent: 3 },
  { href: "#contact", label: "Contact", face: "star", indent: 1 },
];
const SOCIALS = [
  { href: "https://www.linkedin.com/in/abdullah-al-noman30/", label: "LinkedIn", icon: "i-linkedin" },
  { href: "https://github.com/alnoman30", label: "GitHub", icon: "i-github" },
  { href: "https://www.instagram.com/noman.hehe/", label: "Instagram", icon: "i-instagram" },
];

export default function Header() {
  return (
    <>
    <header className="nav">
      <div className="nav__bar">
        <IcyRing />
        <div className="nav__logo">
          <button id="memoji-open" className="nav__mark" type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls="memoji-dialog" aria-label="Open Noman's memoji">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={MEMOJI_AVATAR} width={144} height={144} alt="" draggable={false} />
          </button>
          <a href="#home" className="nav__logo-text" aria-label="Abdullah Al Noman, home">Noman<span>.</span></a>
        </div>
        <nav className="nav__links" aria-label="Main navigation">
          <IcyRing />
          {LINKS.filter((l) => l.label !== "FAQ").map((l) => <a href={l.href} key={l.href}>{l.label}</a>)}
        </nav>
        {/* island only: the section you are in */}
        <p className="nav__here" aria-hidden="true">
          <DoodleFace name="star" />
          <span data-nav-here="">Home</span>
        </p>
        <div className="nav__right">
          <button id="music-toggle" className="music" type="button" aria-pressed="false" aria-label="Play music">
            <MusicIcon />
          </button>
          <button id="talk-toggle" className="btn btn--accent btn--small" type="button" data-magnetic="" aria-haspopup="dialog" aria-expanded="false" aria-controls="talk"><span className="btn__label">Let's talk</span></button>
          <button className="nav__burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="menu"><span /><span /></button>
        </div>
      </div>
    </header>
    <div className="menu" id="menu" aria-hidden="true" data-lenis-prevent="">
      {/* soft blur over the page; a click on it closes the menu */}
      <div className="menu__scrim" data-menu-close="" data-cursor="Close" />
      <div className="menu__panel">
        <div className="menu__sheet">
          <canvas className="menu__grid" aria-hidden="true" />
          <HeroMeteors className="menu__meteors" />
          <svg className="visually-hidden" aria-hidden="true" focusable="false">
            <defs>
              <radialGradient id="blue-ball" cx="36%" cy="24%" r="88%">
                <stop offset="0" stopColor="#a9bdff" />
                <stop offset=".34" stopColor="#6f86ff" />
                <stop offset=".72" stopColor="#5661ff" />
                <stop offset="1" stopColor="#4340ea" />
              </radialGradient>
            </defs>
          </svg>
          <nav className="menu__links" aria-label="Full menu">
            {LINKS.map((l) => (
              <a href={l.href} key={l.href} data-face={l.face} style={{ "--in": l.indent }}>
                <span className="menu__mask"><span className="menu__t">{l.label}</span></span>
                <DoodleFace name={l.face} />
              </a>
            ))}
          </nav>
          <div className="menu__social">
            {SOCIALS.map((s) => (
              <span className="menu__cell" key={s.icon}>
                <a className="icon-link" href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                  <svg aria-hidden="true"><use href={`#${s.icon}`} /></svg>
                </a>
              </span>
            ))}
          </div>
          {/* big face: looks at the pointer and takes the expression of the link you are on */}
          <DoodleFace name="star" className="menu__face" />
        </div>
      </div>
    </div>
    </>
  );
}
