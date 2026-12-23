/* FOOTER */
import RowMeteor from "../sections/RowMeteor";

export default function Footer() {
  return (
    <>
    {/* meteors on the footer's top border; outside the footer because it clips its content */}
    <div className="footer-edge" aria-hidden="true">
      <RowMeteor />
      <RowMeteor />
    </div>
    <footer className="footer">
      <div className="footer__haze" aria-hidden="true" />
      <div className="footer__top">
        <button className="footer__up" type="button" data-scrolltop="" aria-label="Back to top" data-magnetic=""><svg aria-hidden="true"><use href="#i-arrow-up" /></svg></button>
      </div>
      {/* Big name lit by a moving light beam (lib/site/footer-glow.ts) */}
      <div className="footer__stage" aria-hidden="true">
        <div className="footer__big"><span>Noman</span></div>
        <div className="footer__beam">
          <i className="footer__bloom" />
          <i className="footer__band" />
          <i className="footer__line" />
        </div>
        <div className="footer__floor" />
      </div>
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
    </>
  );
}
