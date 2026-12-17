/* EVERYTHING YOUR WEBSITE NEEDS (throwable pills) */
export default function Toss() {
  return (
    <section className="toss" aria-labelledby="toss-title">
      <div className="toss__head">
        <h2 className="toss__title" id="toss-title">{"Everything your website needs, "}<span className="serif">one developer.</span></h2>
        <p>
          From the first Figma frame to a fast, live site: front end, back end, the store and the AI-assisted workflow in between. One developer, Abdullah Al Noman, that you can talk to directly.
        </p>
        <span className="hand" style={{ "--r": "-3deg" }}>go on, throw them around</span>
      </div>
      <ul className="toss__pills" data-toss="" aria-label="What I can handle in a project">
        <li className="pill">Responsive websites</li>
        <li className="pill">Figma to code</li>
        <li className="pill">React apps</li>
        <li className="pill">Laravel back ends</li>
        <li className="pill">Tailwind CSS</li>
        <li className="pill">Shopify stores</li>
        <li className="pill">AI automation</li>
        <li className="pill">Prompt engineering</li>
        <li className="pill">Landing pages</li>
        <li className="pill">Mobile-first</li>
        <li className="pill">MySQL databases</li>
        <li className="pill">Clean code</li>
        <li className="pill">Fast load times</li>
        <li className="pill">SEO-friendly markup</li>
        <li className="pill">Accessibility</li>
        <li className="pill">{"Git & GitHub"}</li>
      </ul>
    </section>
  );
}
