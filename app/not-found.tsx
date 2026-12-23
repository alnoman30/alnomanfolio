import type { Metadata } from "next";
import NotFoundScripts from "@/components/site/NotFoundScripts";
import IcyRing from "@/components/site/IcyRing";
import { MEMOJI_AVATAR } from "@/lib/memojis";

export const metadata: Metadata = {
  title: "Page not found | Abdullah Al Noman",
  description: "This page doesn't exist. Head back to the portfolio of Abdullah Al Noman, web developer in Dhaka.",
  robots: { index: false, follow: true },
};

/* 404 page: same markup and motion as the old 404.html */
export default function NotFound() {
  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
        <symbol id="i-arrow" viewBox="0 0 24 24">
          <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-arrow-ur" viewBox="0 0 24 24">
          <path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-linkedin" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </symbol>
        <symbol id="i-github" viewBox="0 0 24 24">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </symbol>
        <symbol id="i-instagram" viewBox="0 0 24 24">
          <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.88 5.88 0 0 0-2.13 1.38A5.88 5.88 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.13a5.88 5.88 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.88 5.88 0 0 0 2.13-1.38 5.88 5.88 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.88 5.88 0 0 0-1.38-2.13A5.88 5.88 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" />
        </symbol>
        <symbol id="i-facebook" viewBox="0 0 24 24">
          <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07" />
        </symbol>
      </svg>
      <div className="e404__stars" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <div className="cursor" aria-hidden="true"><div className="cursor__dot" /><div className="cursor__ring"><span className="cursor__label" /></div></div>
      <header className="nav">
        <div className="nav__bar">
          <a href="/" className="nav__logo" aria-label="Abdullah Al Noman, home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <span className="nav__mark" aria-hidden="true"><img src={MEMOJI_AVATAR} width={144} height={144} alt="" /></span>
            <span className="nav__logo-text">Noman<span>.</span></span>
          </a>
          <nav className="nav__links" aria-label="Main navigation">
            <IcyRing />
            <a href="/#about">About</a>
            <a href="/#services">Services</a>
            <a href="/#work">Work</a>
            <a href="/#resume">Resume</a>
            <a href="/#contact">Contact</a>
          </nav>
          <div className="nav__right">
            <a href="/#contact" className="btn btn--accent btn--small" data-magnetic=""><span className="btn__label">Let's talk</span></a>
          </div>
        </div>
      </header>
      <main className="e404__main" id="main">
        <div className="e404__inner">
          <p className="eyebrow eyebrow--dot e404__rise">Error 404 · Page not found</p>
          <h1 className="visually-hidden">404, page not found</h1>
          <div className="e404__code e404__rise">
            <div className="e404__card" id="planet" aria-hidden="true">
              <div className="e404__lottie" id="lottie-404" />
              <span className="e404__fallback" aria-hidden="true">404</span>
            </div>
          </div>
          <h2 className="title e404__title e404__rise">{"This page "}<span className="serif">wandered off.</span></h2>
          <p className="e404__lead e404__rise">
            <span className="e404__path"><span id="bad-path">/this-page</span><i className="e404__caret" aria-hidden="true" /></span>
            {" doesn't exist, or it moved. Let's get you back home. "}
          </p>
          <span className="hand e404__hand e404__rise" style={{ "--r": "-4deg" }}>happens to the best of us</span>
          <div className="e404__actions e404__rise">
            <a href="/" className="btn btn--accent" data-magnetic=""><span className="btn__label">Back to home</span><svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
            {" "}
            <a href="/#work" className="btn btn--accent" data-magnetic=""><span className="btn__label">See my work</span><svg aria-hidden="true"><use href="#i-arrow-ur" /></svg></a>
          </div>
          <p className="e404__key e404__rise">{"Press "}<kbd id="key-h">H</kbd>{" to fly home"}</p>
        </div>
      </main>
      <footer className="e404__foot">
        <p style={{ margin: "0" }}>{"© "}<span data-year="">2026</span>{" Abdullah Al Noman"}</p>
        <div className="e404__social">
          <a href="https://www.linkedin.com/in/abdullah-al-noman30/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><svg aria-hidden="true"><use href="#i-linkedin" /></svg></a>
          {" "}
          <a href="https://github.com/alnoman30" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><svg aria-hidden="true"><use href="#i-github" /></svg></a>
          {" "}
          <a href="https://www.instagram.com/noman.hehe/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><svg aria-hidden="true"><use href="#i-instagram" /></svg></a>
          {" "}
          <a href="https://www.facebook.com/alnoman30/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><svg aria-hidden="true"><use href="#i-facebook" /></svg></a>
        </div>
        <p style={{ margin: "0" }}>{"Designed & built in Dhaka"}</p>
      </footer>
      <NotFoundScripts />
    </>
  );
}
