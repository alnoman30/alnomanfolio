/* Header and full-screen menu.
   At the top of the page the header is a plain full-width bar with the links.
   Once you scroll it shrinks into a small glass island (logo, where you are,
   Let's talk, menu). The menu opens as a circle from the menu button.
   An icy light keeps travelling around the menu (IcyRing). The memoji opens the
   memoji dialog; the name next to it goes home. Let's talk opens the Cal.com calendar.
   Behaviour: lib/site/main.ts (island, menu), lib/site/doodle-faces.ts,
   lib/site/memoji-dialog.ts, lib/site/talk-modal.ts and lib/site/music-player.ts. */
import DoodleFace from "./DoodleFace";
import IcyRing from "./IcyRing";
import MusicIcon from "./MusicIcon";
import type { DoodleName } from "@/lib/doodles";
import { MEMOJI_AVATAR } from "@/lib/memojis";

const LINKS: { href: string; label: string; face: DoodleName; indent: number }[] = [
  { href: "#about", label: "About", face: "star", indent: 1 },
  { href: "#services", label: "Services", face: "smile", indent: 3 },
  { href: "#work", label: "Work", face: "grumpy", indent: 0 },
  { href: "#resume", label: "Resume", face: "laugh", indent: 2.4 },
  { href: "#faq", label: "FAQ", face: "shy", indent: 4 },
  { href: "#contact", label: "Contact", face: "star", indent: 1.4 },
];
const RESUME = "/assets/resume/Abdullah-Al-Noman-Resume.pdf";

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
      <div className="menu__glow" aria-hidden="true" />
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
      <div className="menu__main">
        <nav className="menu__links" aria-label="Full menu">
          {LINKS.map((l) => (
            <a href={l.href} key={l.href} data-face={l.face} style={{ "--in": l.indent }}>
              <span className="menu__mask"><span className="menu__t">{l.label}</span></span>
              <DoodleFace name={l.face} />
            </a>
          ))}
        </nav>
        {/* big face: looks at the pointer and takes the expression of the link you are on */}
        <DoodleFace name="star" className="menu__face" />
      </div>
      <div className="menu__foot">
        <a href="mailto:alnomaan30@gmail.com" className="menu__mail">alnomaan30@gmail.com</a>
        <p className="menu__where">Dhaka, Bangladesh <span data-clock="" /></p>
        <div className="menu__social">
          <a href={RESUME} target="_blank" rel="noopener">View Resume</a>
          <a href="https://www.linkedin.com/in/abdullah-al-noman30/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://github.com/alnoman30" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.instagram.com/noman.hehe/" target="_blank" rel="noopener noreferrer">Instagram</a>
        </div>
      </div>
    </div>
    </>
  );
}
