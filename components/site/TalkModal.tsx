import { CAL_URL } from "@/lib/cal";

/* LET'S TALK (opens from the header "Let's talk" button).
   The button grows into a panel in the middle of the screen, like the memoji dialog,
   and the panel holds the Cal.com booking calendar.
   Booking link and colours: lib/cal.ts · Behaviour: lib/site/talk-modal.ts · Styles: styles/talk-modal.css */
export default function TalkModal() {
  return (
    <div className="talk" id="talk" role="dialog" aria-modal="true" aria-label="Book a call with Abdullah Al Noman" aria-hidden="true" inert>
      <span tabIndex={0} data-talk-edge="start" />
      <div className="talk__scrim" data-talk-close="" />
      <div className="talk__wrap">
        <span className="talk__glow" aria-hidden="true" />
        <div className="talk__panel" tabIndex={-1}>
          <div className="talk__screen" data-lenis-prevent="">
            <div className="talk__cal" id="talk-cal" />
          </div>
          {/* calendar-shaped placeholder until Cal.com is ready */}
          <div className="talk__wait" aria-hidden="true">
            {Array.from({ length: 28 }, (_, i) => <i key={i} style={{ "--n": (i % 7) + Math.floor(i / 7) }} />)}
          </div>
          <div className="talk__fail">
            <p>The calendar did not load.</p>
            <a href={CAL_URL} target="_blank" rel="noopener noreferrer">Open it on Cal.com</a>
          </div>
          {/* the button's own words, so the panel starts as the button */}
          <span className="talk__ghost" aria-hidden="true">Let&apos;s talk</span>
        </div>
      </div>
      <button className="talk__close" type="button" data-talk-close="">
        Close
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
      <span tabIndex={0} data-talk-edge="end" />
    </div>
  );
}
