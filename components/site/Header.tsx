/* Header, floating nav and full-screen mobile menu */
export default function Header() {
  return (
    <>
    <header className="nav">
      <a href="#home" className="nav__logo" aria-label="Abdullah Al Noman, home">
        <span className="nav__mark" aria-hidden="true">N</span>
        <span className="nav__logo-text">Noman<span>.</span></span>
      </a>
      <div className="nav__right">
        <button id="music-toggle" className="music" type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls="mplayer" aria-label="Open music player">
          <span className="music__btn" aria-hidden="true">
            <svg className="music__play" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
            {" "}
            <svg className="music__pause" viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
          </span>
          {" "}
          <span className="music__eq" aria-hidden="true"><i /><i /><i /><i /><i /></span>
          {" "}
          <span className="music__label" aria-hidden="true">Music</span>
        </button>
        {" "}
        <button id="talk-toggle" className="btn btn--accent btn--small" type="button" data-magnetic="" aria-haspopup="dialog" aria-expanded="false" aria-controls="talk"><span className="btn__label">Let's talk</span></button>
        {" "}
        <button className="nav__burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="menu"><span /><span /></button>
      </div>
    </header>
    <nav className="nav__links nav-float" aria-label="Main navigation">
      <a href="#about">About</a>
      {" "}
      <a href="#services">Services</a>
      {" "}
      <a href="#work">Work</a>
      {" "}
      <a href="#resume">Resume</a>
      {" "}
      <a href="#contact">Contact</a>
    </nav>
    <div className="menu" id="menu" aria-hidden="true">
      <nav className="menu__links" aria-label="Mobile navigation">
        <a href="#about"><small>01</small>About</a>
        {" "}
        <a href="#services"><small>02</small>Services</a>
        {" "}
        <a href="#work"><small>03</small>Work</a>
        {" "}
        <a href="#resume"><small>04</small>Resume</a>
        {" "}
        <a href="#faq"><small>05</small>FAQ</a>
        {" "}
        <a href="#contact"><small>06</small>Contact</a>
        {" "}
        <a href="/assets/resume/Abdullah-Al-Noman-Resume.pdf" target="_blank" rel="noopener"><small>07</small>View CV</a>
      </nav>
      <div className="menu__foot">
        <a href="mailto:alnomaan30@gmail.com">alnomaan30@gmail.com</a>
        <div className="menu__social">
          <a href="https://www.linkedin.com/in/abdullah-al-noman30/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          {" "}
          <a href="https://github.com/alnoman30" target="_blank" rel="noopener noreferrer">GitHub</a>
          {" "}
          <a href="https://www.instagram.com/noman.hehe/" target="_blank" rel="noopener noreferrer">Instagram</a>
        </div>
      </div>
    </div>
    </>
  );
}
