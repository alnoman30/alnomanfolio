import { GlassCard } from "@/components/liquid-glass/glass-card";

/* LET'S TALK (opens from the header "Let's talk" button). The card is Liquid Glass UI's GlassCard. */
export default function TalkModal() {
  return (
    <div className="talk" id="talk" role="dialog" aria-modal="false" aria-labelledby="talk-title" aria-hidden="true" inert>
      <div className="talk__scrim" />
      <GlassCard className="talk__card rounded-[36px]" tabIndex={-1}>
        <button className="talk__close" type="button" aria-label="Close" data-talk-close=""><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
        <p className="talk__eyebrow"><span className="talk__dot" aria-hidden="true" />Available for new projects</p>
        <p className="talk__title" id="talk-title">Let's talk</p>
        <p className="talk__sub">Pick the way that works best for you.</p>
        <div className="talk__grid">
          <a className="talk__item" data-talk="gmail" href="mailto:alnomaan30@gmail.com?subject=New%20project%20inquiry" target="_blank" rel="noopener noreferrer" aria-label="Email Abdullah Al Noman on Gmail">
            <span className="talk__icon talk__icon--gmail" aria-hidden="true">
              <svg viewBox="0 0 48 48">
                <path fill="#4caf50" d="M45 16.2l-5 2.75-5 4.75V40h7a3 3 0 0 0 3-3V16.2z" />
                <path fill="#1e88e5" d="M3 16.2l3.61 1.71L13 23.7V40H6a3 3 0 0 1-3-3V16.2z" />
                <path fill="#e53935" d="M35 11.2L24 19.45 13 11.2 12 17l1 6.7 11 8.25 11-8.25 1-6.7z" />
                <path fill="#c62828" d="M3 12.3v3.9l10 7.5V11.2L9.88 8.86A4.06 4.06 0 0 0 3 12.3z" />
                <path fill="#fbc02d" d="M45 12.3v3.9l-10 7.5V11.2l3.12-2.34A4.06 4.06 0 0 1 45 12.3z" />
              </svg>
            </span>
          </a>
          {" "}
          <a className="talk__item" data-talk="call" href="tel:+8801741619995" aria-label="Call Abdullah Al Noman">
            <span className="talk__icon talk__icon--call" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path fill="#fff" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" />
              </svg>
            </span>
          </a>
          {" "}
          <a className="talk__item" data-talk="whatsapp" href="https://wa.me/8801741619995?text=Hi%20Noman%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20talk%20about%20a%20project." target="_blank" rel="noopener noreferrer" aria-label="Chat with Abdullah Al Noman on WhatsApp">
            <span className="talk__icon talk__icon--wa" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path fill="#fff" d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5.1 5.24-1.37A9.9 9.9 0 1 0 12.04 2zm0 18.1a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.1.82.83-3.03-.2-.31a8.2 8.2 0 1 1 6.97 3.85zm4.5-6.14c-.25-.12-1.47-.72-1.7-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.78.97-.15.16-.29.18-.54.06a6.7 6.7 0 0 1-3.34-2.92c-.25-.43.25-.4.72-1.34.08-.16.04-.3-.02-.43l-.76-1.83c-.2-.48-.4-.41-.56-.42h-.47a.9.9 0 0 0-.65.3 2.7 2.7 0 0 0-.85 2.02c0 1.19.87 2.34.99 2.5.12.17 1.7 2.6 4.13 3.65 1.53.66 2.13.72 2.9.6.47-.07 1.46-.6 1.67-1.18.2-.58.2-1.08.14-1.18-.06-.1-.23-.17-.48-.29z" />
              </svg>
            </span>
          </a>
        </div>
      </GlassCard>
    </div>
  );
}
