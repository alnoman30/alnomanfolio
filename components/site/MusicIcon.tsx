/** The picture inside the header music button: six sound bars on a small black tile.
    Paused: the bars stand still with a slash across them. Playing: the slash is gone
    and the bars bounce. All motion is CSS (styles/header-hero.css, "Music button");
    lib/site/music-player.ts only switches .is-playing on the button. */
const BARS = [
  { x: 2, y1: 10.5, y2: 13.5 },
  { x: 6, y1: 6.5, y2: 17.5 },
  { x: 10, y1: 3, y2: 21 },
  { x: 14, y1: 8.5, y2: 15.5 },
  { x: 18, y1: 5.5, y2: 18.5 },
  { x: 22, y1: 10.5, y2: 13.5 },
];

export default function MusicIcon() {
  return (
    <span className="music__icon" aria-hidden="true">
      <svg className="music__bars" viewBox="0 0 24 24">
        {BARS.map((b) => <line key={b.x} x1={b.x} x2={b.x} y1={b.y1} y2={b.y2} />)}
      </svg>
      <svg className="music__off" viewBox="0 0 24 24">
        {/* tile-coloured line: keeps a clean gap between the bars and the slash */}
        <line className="music__gap" x1="4.1" y1="1.9" x2="22.1" y2="19.9" pathLength={1} />
        <line className="music__slash" x1="3" y1="3" x2="21" y2="21" pathLength={1} />
      </svg>
    </span>
  );
}
