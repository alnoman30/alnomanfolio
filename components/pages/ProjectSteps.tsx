/* "How a project goes" on the Services page: four glass cards, one line running from the first to the last.
   The line is drawn for a stage of 1545 × 580; the cards are placed at the same spots in styles/pages.css
   ("How a project goes"), so change both together. Started by initSteps in lib/site/inner-pages.ts */
const STEPS: { title: [string, string]; text: string }[] = [
  { title: ["You send", "a short brief"], text: "Your goals, your audience, and any designs or reference sites you like. A few lines are enough." },
  { title: ["I suggest", "a plan"], text: "I reply by email with my questions, the stack that fits and the next steps." },
  { title: ["I build it,", "you watch"], text: "Mobile-first, with the code in Git, and you see the work while it takes shape." },
  { title: ["We put", "it live"], text: "I check it on phones and desktops, keep it light, and publish it." },
];

/** card 1 → 2 → 3 → 4 → on its way */
const LINES = [
  "M176 296V452C176 548 250 556 300 512C342 474 350 384 398 380",
  "M574 232V150C574 40 668 6 716 60C752 100 742 180 796 184",
  "M972 332V460C972 572 1068 592 1114 530C1150 482 1140 420 1193 416",
  "M1369 268V206C1369 120 1410 84 1465 84H1545",
];

export default function ProjectSteps() {
  return (
    <div className="steps__stage" data-steps="">
      <svg className="steps__lines" viewBox="0 0 1545 580" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="step-out" gradientUnits="userSpaceOnUse" x1="1369" y1="0" x2="1545" y2="0">
            <stop offset=".25" stopColor="#8b97ff" />
            <stop offset="1" stopColor="#8b97ff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {LINES.map((d, i) => (
          <g key={d} style={{ "--i": i }}>
            <path className="steps__line" d={d} pathLength={100} style={i === LINES.length - 1 ? { stroke: "url(#step-out)" } : undefined} />
            <path className="steps__light" d={d} pathLength={100} />
          </g>
        ))}
      </svg>
      <ol className="steps__list">
        {STEPS.map((s, i) => (
          <li className="step" key={s.title[0]} style={{ "--i": i }}>
            <div className="step__card">
              <h3>{s.title[0]} <br />{s.title[1]}</h3>
              <p>{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
