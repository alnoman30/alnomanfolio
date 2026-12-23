/** Icy light that keeps travelling around the edge of its parent (styles/header-hero.css).
    The parent needs `position: relative` (or absolute) and its own border-radius. */
export default function IcyRing() {
  return (
    <span className="icy" aria-hidden="true">
      <span className="icy__glow"><span className="icy__line"><i /><i /></span></span>
      <span className="icy__line"><i /><i /></span>
    </span>
  );
}
