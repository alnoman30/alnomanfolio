/** One meteor that keeps travelling around the edge of its parent: a single thin line,
    mint tail to aqua head, the three colours of the meteors (--meteor-*), no halo (styles/header-hero.css).
    The parent needs `position: relative` (or absolute) and a full pill radius.

    A stroke cannot carry a gradient along its own path, so the line is built from dashes of
    different lengths that share the same head: each one adds a little more colour towards
    the front, and they bend with the round ends like one line. */
const STEPS = 28;
const TAIL = 110; // tail length, in thousandths of the way around

const round = (n: number) => Math.round(n * 1000) / 1000;

// clear to mint over the first 60%, then the second colour at 88% and the aqua head
const strength = (at: number) => Math.min(1, at / 0.6);
const colour = (at: number) => {
  if (at <= 0.6) return "var(--m-tail)";
  if (at <= 0.88) return `color-mix(in srgb, var(--m-mid) ${Math.round(((at - 0.6) / 0.28) * 100)}%, var(--m-tail))`;
  return `color-mix(in srgb, var(--m-head) ${Math.round(((at - 0.88) / 0.12) * 100)}%, var(--m-mid))`;
};

const DASHES = Array.from({ length: STEPS }, (_, i) => {
  // steps get shorter towards the head, where the colour changes fastest
  const from = 1 - (1 - i / STEPS) ** 1.3;
  const to = 1 - (1 - (i + 1) / STEPS) ** 1.3;
  return {
    len: round(TAIL * (1 - from)),
    stroke: colour(to),
    // only what is missing on top of the dashes below it
    opacity: strength(to) >= 1 ? 1 : round(1 - (1 - strength(to)) / (1 - strength(from))),
  };
});

export default function IcyRing() {
  return (
    <span className="icy" aria-hidden="true">
      <svg className="icy__svg" focusable="false">
        {DASHES.map((d) => (
          <rect key={d.len} width="100%" height="100%" rx="30" pathLength={1000} style={{ "--len": `${d.len}px`, stroke: d.stroke, strokeOpacity: d.opacity }} />
        ))}
      </svg>
    </span>
  );
}
