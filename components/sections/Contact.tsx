import ContactBrief from "./ContactBrief";

/* CONTACT */
export default function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <p className="eyebrow eyebrow--dot">Available for new projects</p>
      <h2 className="contact__title" id="contact-title">
        <span className="row split">Have a project?</span>
        {" "}
        <span className="row split"><span className="serif">Let's build it.</span></span>
      </h2>
      <p className="hand-note"><span className="hand" style={{ "--r": "-2deg" }}>tell me about your idea</span></p>
      <div className="contact__grid">
        <div className="contact__info" data-reveal="">
          <p className="contact__intro">
            Tell me about your website or web app and I'll reply with the next steps. I'm Abdullah Al Noman, based in Dhaka, and I work remotely with clients worldwide over email, chat and video calls.
          </p>
          <a className="crow" href="mailto:alnomaan30@gmail.com" data-copy="alnomaan30@gmail.com">
            <span className="crow__k">Email</span>
            <span className="crow__v">alnomaan30@gmail.com</span>
            <span className="crow__a">Copy</span>
          </a>
          {" "}
          <a className="crow" href="tel:+8801741619995">
            <span className="crow__k">Phone</span>
            <span className="crow__v">+880 1741 619995</span>
            <span className="crow__a">Call</span>
          </a>
          <div className="crow">
            <span className="crow__k">Based in</span>
            <span className="crow__v">Dhaka, Bangladesh</span>
            <span className="crow__a" data-clock="">--:--</span>
          </div>
          <div className="contact__socials">
            <a className="icon-link" href="https://www.linkedin.com/in/abdullah-al-noman30/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><svg aria-hidden="true"><use href="#i-linkedin" /></svg></a>
            {" "}
            <a className="icon-link" href="https://github.com/alnoman30" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><svg aria-hidden="true"><use href="#i-github" /></svg></a>
            {" "}
            <a className="icon-link" href="https://x.com/alnomaan30" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)"><svg aria-hidden="true"><use href="#i-x" /></svg></a>
            {" "}
            <a className="icon-link" href="https://www.instagram.com/noman.hehe/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><svg aria-hidden="true"><use href="#i-instagram" /></svg></a>
            {" "}
            <a className="icon-link" href="https://www.facebook.com/alnoman30/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><svg aria-hidden="true"><use href="#i-facebook" /></svg></a>
          </div>
        </div>
        <div className="contact__card" data-reveal="">
          <div className="contact__bg" aria-hidden="true" />
          <span className="status">Replies by email</span>
          <h3>Got an idea, a design or a site that needs work?</h3>
          <p>A short brief is enough: your goals, your audience, and any designs or reference sites you like.</p>
          <ContactBrief />
        </div>
      </div>
    </section>
  );
}
