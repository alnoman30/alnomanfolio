/* CONTACT PAGE · styles/pages.css, "Contact" · lib/site/inner-pages.ts
   The form card is the one of the home page (ContactBrief, Web3Forms); "Book a call" opens
   the same Cal.com calendar as "Let's talk" in the header. */
import ContactBrief from "@/components/sections/ContactBrief";
import PageHead from "./PageHead";
import PageNext from "./PageNext";

const HELPS = [
  { title: "The goal", text: "What should the site do for you: sell, explain, bring in enquiries?" },
  { title: "The people", text: "Who will use it, and mostly on a phone or on a computer?" },
  { title: "The look", text: "A Figma file if you have one, or two or three sites you like." },
  { title: "The date", text: "When you would like it to be online." },
];

const SOCIALS = [
  { href: "https://www.linkedin.com/in/abdullah-al-noman30/", label: "LinkedIn", icon: "i-linkedin" },
  { href: "https://github.com/alnoman30", label: "GitHub", icon: "i-github" },
  { href: "https://x.com/alnomaan30", label: "X (Twitter)", icon: "i-x" },
  { href: "https://www.instagram.com/noman.hehe/", label: "Instagram", icon: "i-instagram" },
  { href: "https://www.facebook.com/alnoman30/", label: "Facebook", icon: "i-facebook" },
];

export default function ContactPage() {
  return (
    <>
      <PageHead
        path="/contact"
        more="Abdullah Al Noman"
        lead="Tell me about your website or web app and I'll reply with the next steps. Write a few lines, or book a call and we talk it through."
        actions={
          <>
            <button type="button" className="btn btn--accent" data-magnetic="" data-talk-open=""><span className="btn__label">Book a call</span><svg aria-hidden="true"><use href="#i-arrow" /></svg></button>
            <a href="#brief" className="hero__link">{"Write to me "}<svg aria-hidden="true"><use href="#i-arrow-dr" /></svg></a>
          </>
        }
      />

      <section className="section ct" id="brief" aria-label="Send a message">
        <div className="contact__card ct__card" data-reveal="">
          <div className="contact__bg" aria-hidden="true" />
          <span className="status">Replies by email</span>
          <h2>Got an idea, a design or a site that needs work?</h2>
          <p>A short brief is enough. I read every one myself.</p>
          <ContactBrief />
        </div>
        <div className="ct__info" data-reveal="">
          <a className="crow" href="mailto:alnomaan30@gmail.com" data-copy="alnomaan30@gmail.com">
            <span className="crow__k">Email</span>
            <span className="crow__v">alnomaan30@gmail.com</span>
            <span className="crow__a">Copy</span>
          </a>
          <a className="crow" href="tel:+8801741619995">
            <span className="crow__k">Phone</span>
            <span className="crow__v">+880 1741 619995</span>
            <span className="crow__a">Call</span>
          </a>
          <div className="crow">
            <span className="crow__k">Based in</span>
            <span className="crow__v">Dhaka, Bangladesh</span>
            <span className="crow__a" data-clock="">GMT+6</span>
          </div>
          <p className="ct__gap" data-time-gap="">Dhaka is on GMT+6.</p>
          <div className="contact__socials">
            {SOCIALS.map((s) => (
              <a className="icon-link" key={s.icon} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}><svg aria-hidden="true"><use href={`#${s.icon}`} /></svg></a>
            ))}
          </div>
        </div>
      </section>

      <section className="section helps" data-theme="light" aria-labelledby="helps-title">
        <h2 className="title split" id="helps-title">{"What helps in a "}<span className="serif">first message</span></h2>
        <dl className="rows">
          {HELPS.map((h) => (
            <div className="rows__row" key={h.title} data-reveal="">
              <dt>{h.title}</dt>
              <dd>{h.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <PageNext path="/contact" />
    </>
  );
}
