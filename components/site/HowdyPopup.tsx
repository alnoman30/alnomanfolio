/* HOWDY POPUP
   A hello card with the social links. It opens by itself 15 seconds after someone enters
   the site, once per visit.
   Behaviour (and the 15 seconds): lib/site/howdy-popup.ts · Styles and colour: styles/howdy-popup.css */
const SOCIALS = [
  { href: "https://x.com/alnomaan30", label: "X (Twitter)", icon: "i-x" },
  { href: "https://www.instagram.com/noman.hehe/", label: "Instagram", icon: "i-instagram" },
  { href: "https://www.facebook.com/alnoman30/", label: "Facebook", icon: "i-facebook" },
];

export default function HowdyPopup() {
  return (
    <div className="howdy" id="howdy" role="dialog" aria-modal="true" aria-labelledby="howdy-title" aria-describedby="howdy-text" aria-hidden="true" inert>
      <div className="howdy__scrim" data-howdy-close="" />
      <div className="howdy__card" tabIndex={-1} data-lenis-prevent="">
        <div className="howdy__photo">
          {/* loaded by the script shortly before the card opens (data-src), so it never slows the page */}
          <img data-src="/assets/images/noman-howdy.webp" alt="Abdullah Al Noman in sunglasses and a white shirt, hands folded" width={939} height={1096} decoding="async" />
        </div>
        <div className="howdy__body">
          <p className="howdy__title" id="howdy-title">Howdy!</p>
          <p className="howdy__text" id="howdy-text">
            Thank you so much for getting here! I’m Abdullah Al Noman, someone who loves turning random ideas into things on the web. I’d really love to connect with you on social media to hear your feedback, swap ideas, or just say hello! 😀
          </p>
          <p className="howdy__label">Reach me on</p>
          <div className="howdy__social">
            {SOCIALS.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                <svg aria-hidden="true"><use href={`#${s.icon}`} /></svg>
              </a>
            ))}
          </div>
        </div>
        <button className="howdy__close" type="button" aria-label="Close" data-howdy-close="">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
        </button>
      </div>
    </div>
  );
}
