/* FOOTER */
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <button className="footer__up" type="button" data-scrolltop="" aria-label="Back to top" data-magnetic=""><svg aria-hidden="true"><use href="#i-arrow-up" /></svg></button>
      </div>
      <div className="footer__big" aria-hidden="true"><span>Al</span><span>Noman</span></div>
      <div className="footer__bottom">
        <p>{"© "}<span data-year="">2026</span>{" Abdullah Al Noman. All rights reserved."}</p>
        <nav className="footer__nav" aria-label="Footer navigation">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#resume">Resume</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="footer__social">
          <a className="soc soc--linkedin" href="https://www.linkedin.com/in/abdullah-al-noman30/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><svg aria-hidden="true"><use href="#i-linkedin" /></svg></a>
          {" "}
          <a className="soc soc--github" href="https://github.com/alnoman30" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><svg aria-hidden="true"><use href="#i-github" /></svg></a>
          {" "}
          <a className="soc soc--x" href="https://x.com/alnomaan30" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)"><svg aria-hidden="true"><use href="#i-x" /></svg></a>
          {" "}
          <a className="soc soc--instagram" href="https://www.instagram.com/noman.hehe/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><svg aria-hidden="true"><use href="#i-instagram" /></svg></a>
          {" "}
          <a className="soc soc--facebook" href="https://www.facebook.com/alnoman30/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><svg aria-hidden="true"><use href="#i-facebook" /></svg></a>
        </div>
        <p>{"Designed & built by Abdullah Al Noman in Dhaka"}</p>
      </div>
    </footer>
  );
}
