/* PRELOADER (home page, opened directly)
   The grid of the page transition: meteors draw it around "Web + scrolling word", then they
   take it away again, which uncovers the page piece by piece.
   Behaviour: lib/site/main.ts (heroIntro) · Drawing: lib/site/menu-grid.ts · Styles: styles/base.css */
export default function Preloader() {
  return (
    <div className="loader" aria-hidden="true">
      <canvas className="loader__grid" />
      <div className="loader__text">
        <span className="loader__lead">Web</span>
        {" "}
        <span className="loader__words">
          <span className="loader__stack">
            <span className="loader__word">Design</span>
            {" "}
            <span className="loader__word">Animation</span>
            {" "}
            <span className="loader__word">Apps</span>
            {" "}
            <span className="loader__word">Developer</span>
          </span>
        </span>
      </div>
    </div>
  );
}
