/* Preloader: "Web + scrolling word" on top of four stacked curtains that slide up one after another */
export default function Preloader() {
  return (
    <div className="loader" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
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
