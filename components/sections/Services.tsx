/* SERVICES */
import RowMeteor from "./RowMeteor";

export default function Services() {
  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="section__head section__head--row">
        <div>
          <p className="eyebrow">What I do</p>
          <h2 className="title split" id="services-title">{"Things I "}<span className="serif">build</span></h2>
          <p className="hand-note"><span className="hand" style={{ "--r": "2deg" }}>not sure which one? just ask me</span></p>
        </div>
        <p className="section__lead" data-reveal="">
          The web development services I offer, from a single landing page to a full-stack web app. Pick one, or hand me the whole build, from design file to launch.
        </p>
      </div>
      <ul className="svc-list" data-svc-list="">
        <li
          className="svc"
          data-reveal=""
          data-svc-video="/assets/services/figma.mp4"
          data-svc-poster="/assets/services/figma.webp"
        >
          <RowMeteor edge="top" />
          <div className="svc__row">
            <span className="svc__icon" aria-hidden="true"><svg><use href="#i-figma" /></svg></span>
            <h3 className="svc__title">Figma to code</h3>
            <div className="svc__body">
              <p className="svc__desc">
                I turn your Figma designs into clean, responsive HTML, Tailwind CSS and JavaScript that looks right on every screen, with smooth animation where it helps.
              </p>
              <ul className="svc__chips"><li>HTML</li><li>CSS</li><li>JavaScript</li><li>Tailwind CSS</li></ul>
            </div>
            <span className="svc__arrow" aria-hidden="true"><svg><use href="#i-arrow" /></svg></span>
          </div>
          <RowMeteor />
        </li>
        <li
          className="svc"
          data-reveal=""
          data-svc-video="/assets/services/react.mp4"
          data-svc-poster="/assets/services/react.webp"
        >
          <div className="svc__row">
            <span className="svc__icon" aria-hidden="true"><svg><use href="#i-react" /></svg></span>
            <h3 className="svc__title">React interfaces</h3>
            <div className="svc__body">
              <p className="svc__desc">
                Fast, component-based front ends with React and Tailwind CSS, for landing pages, dashboards and full web apps.
              </p>
              <ul className="svc__chips"><li>React</li><li>Vite</li><li>Tailwind CSS</li><li>TypeScript</li></ul>
            </div>
            <span className="svc__arrow" aria-hidden="true"><svg><use href="#i-arrow" /></svg></span>
          </div>
          <RowMeteor />
        </li>
        <li
          className="svc"
          data-reveal=""
          data-svc-video="/assets/services/laravel.mp4"
          data-svc-poster="/assets/services/laravel.webp"
        >
          <div className="svc__row">
            <span className="svc__icon" aria-hidden="true"><svg><use href="#i-server" /></svg></span>
            <h3 className="svc__title">Laravel back ends</h3>
            <div className="svc__body">
              <p className="svc__desc">
                Full-stack features with Laravel, PHP and MySQL: product catalogues, carts and checkout, admin panels and blogs.
              </p>
              <ul className="svc__chips"><li>Laravel</li><li>PHP</li><li>MySQL</li></ul>
            </div>
            <span className="svc__arrow" aria-hidden="true"><svg><use href="#i-arrow" /></svg></span>
          </div>
          <RowMeteor />
        </li>
        <li
          className="svc"
          data-reveal=""
          data-svc-video="/assets/services/shopify.mp4"
          data-svc-poster="/assets/services/shopify.webp"
        >
          <div className="svc__row">
            <span className="svc__icon" aria-hidden="true"><svg><use href="#i-bag" /></svg></span>
            <h3 className="svc__title">Shopify stores</h3>
            <div className="svc__body">
              <p className="svc__desc">I set up and customise Shopify stores so your products look good and buying is quick and simple.</p>
              <ul className="svc__chips"><li>Shopify</li><li>E-commerce</li></ul>
            </div>
            <span className="svc__arrow" aria-hidden="true"><svg><use href="#i-arrow" /></svg></span>
          </div>
          <RowMeteor />
        </li>
        <li
          className="svc"
          data-reveal=""
          data-svc-video="/assets/services/ai.mp4"
          data-svc-poster="/assets/services/ai.webp"
        >
          <div className="svc__row">
            <span className="svc__icon" aria-hidden="true"><svg><use href="#i-ai" /></svg></span>
            <h3 className="svc__title">{"AI tools & automation"}</h3>
            <div className="svc__body">
              <p className="svc__desc">
                I use AI tools and prompt engineering to speed up development, build AI features into web apps and take repetitive tasks off your plate.
              </p>
              <ul className="svc__chips"><li>AI tools</li><li>Prompt engineering</li><li>Automation</li></ul>
            </div>
            <span className="svc__arrow" aria-hidden="true"><svg><use href="#i-arrow" /></svg></span>
          </div>
          <RowMeteor />
        </li>
      </ul>
      <div className="services__foot" data-reveal="">
        <p>Not sure which one you need? Tell me about your project and I'll suggest the right stack for it.</p>
        <a href="#contact" className="btn btn--ghost" data-magnetic=""><span className="btn__label">Start a project</span><svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
      </div>
    </section>
  );
}
