import CategorySelect from "./CategorySelect";

/* PROJECT INDEX: ALL WORK (card grid with search, category menu and quick look) */
export default function AllWork() {
  return (
    <section className="section allwork" id="projects" aria-labelledby="index-title">
      <div className="section__head allwork__head">
        <div>
          <p className="eyebrow">Project index</p>
          <h2 className="title split" id="index-title">{"All "}<span className="serif">work</span></h2>
          <p className="hand-note"><span className="hand" style={{ "--r": "3deg" }}>10 builds and counting</span></p>
        </div>
        <div className="allwork__tools">
          <label className="tsearch">
            <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            {" "}
            <span className="visually-hidden">Search projects</span>
            {" "}
            <input type="search" placeholder="Search projects" autoComplete="off" data-tsearch="" />
          </label>
          <CategorySelect />
        </div>
      </div>
      <ul className="tgrid">
        <li className="tcard" data-cat="react laravel" data-search="aahari restaurant ordering website react   laravel 12   tailwind css" style={{ "--glow": "#5661ff" }}>
          <div className="tcard__media">
            <img className="tcard__shot" src="/assets/images/projects/cards/aahari-restaurant-ordering-website-card.webp" alt="Aahari restaurant ordering website by Abdullah Al Noman, home page and admin dashboard" width="720" height="778" loading="lazy" decoding="async" />
            {" "}
            <img className="tcard__full" data-src="/assets/images/projects/aahari-restaurant-ordering-website.webp" alt="" aria-hidden="true" />
            {" "}
            <span className="tcard__tag">Live site</span>
          </div>
          <div className="tcard__body">
            <div className="tcard__row">
              <span className="tcard__brand"><span className="tcard__logo" aria-hidden="true">A</span>Aahari</span>
              <span className="tcard__badge">React</span>
            </div>
            <h3 className="tcard__title">Aahari – Restaurant ordering website</h3>
            <p className="tcard__stack">React · Laravel 12 · Tailwind CSS</p>
            <p className="tcard__desc">
              A full restaurant website: menu, cart with coupons, checkout, table booking and live order tracking, plus an admin panel for orders, dishes, riders and reservations.
            </p>
            <div className="tcard__btns">
              <a href="https://aahari.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn btn--small tbtn">Visit site<span className="visually-hidden">{" Aahari (opens in a new tab)"}</span></a>
              {" "}
              <button type="button" className="btn btn--small tbtn" data-look="">Quick look<span className="visually-hidden">{" at Aahari"}</span></button>
            </div>
          </div>
        </li>
        <li className="tcard" data-cat="react" data-search="openloop ai personal assistant app next.js   supabase   gemini ai" style={{ "--glow": "#4340ea" }}>
          <div className="tcard__media">
            <img className="tcard__shot" src="/assets/images/projects/cards/openloop-ai-assistant-nextjs-app-card.webp" alt="OpenLoop AI personal assistant app by Abdullah Al Noman" width="720" height="778" loading="lazy" decoding="async" />
            {" "}
            <img className="tcard__full" data-src="/assets/images/projects/openloop-ai-assistant-nextjs-app.webp" alt="" aria-hidden="true" />
            {" "}
            <span className="tcard__tag">Live app</span>
          </div>
          <div className="tcard__body">
            <div className="tcard__row">
              <span className="tcard__brand"><span className="tcard__logo" aria-hidden="true">O</span>OpenLoop</span>
              <span className="tcard__badge">Next.js</span>
            </div>
            <h3 className="tcard__title">OpenLoop – AI personal assistant app</h3>
            <p className="tcard__stack">Next.js · Supabase · Gemini AI</p>
            <p className="tcard__desc">
              An AI assistant that remembers what you owe, what you promised and what you’re waiting for. Write in Bangla or English; it previews everything and saves only when you confirm.
            </p>
            <div className="tcard__btns">
              <a href="https://openloop-alnoman.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn btn--small tbtn">Visit site<span className="visually-hidden">{" OpenLoop (opens in a new tab)"}</span></a>
              {" "}
              <button type="button" className="btn btn--small tbtn" data-look="">Quick look<span className="visually-hidden">{" at OpenLoop"}</span></button>
            </div>
          </div>
        </li>
        <li className="tcard" data-cat="react" data-search="memoryvault ai ai document vault app next.js   supabase   gemini ai" style={{ "--glow": "#6f86ff" }}>
          <div className="tcard__media">
            <img className="tcard__shot" src="/assets/images/projects/cards/memoryvault-ai-nextjs-app-card.webp" alt="MemoryVault AI document vault app by Abdullah Al Noman" width="720" height="778" loading="lazy" decoding="async" />
            {" "}
            <img className="tcard__full" data-src="/assets/images/projects/memoryvault-ai-nextjs-app.webp" alt="" aria-hidden="true" />
            {" "}
            <span className="tcard__tag">Live app</span>
          </div>
          <div className="tcard__body">
            <div className="tcard__row">
              <span className="tcard__brand"><span className="tcard__logo" aria-hidden="true">M</span>MemoryVault AI</span>
              <span className="tcard__badge">Next.js</span>
            </div>
            <h3 className="tcard__title">MemoryVault AI – AI document vault app</h3>
            <p className="tcard__stack">Next.js · Supabase · Gemini AI</p>
            <p className="tcard__desc">
              A private document vault with a bilingual AI chat. Upload files, ask in Bangla or English, and get answers that point to the exact document and page.
            </p>
            <div className="tcard__btns">
              <a href="https://memoryvault-ai-alnoman30s-projects.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn btn--small tbtn">Visit site<span className="visually-hidden">{" MemoryVault AI (opens in a new tab)"}</span></a>
              {" "}
              <button type="button" className="btn btn--small tbtn" data-look="">Quick look<span className="visually-hidden">{" at MemoryVault AI"}</span></button>
            </div>
          </div>
        </li>
        <li className="tcard" data-cat="html" data-search="tormuz startup agency website html   tailwind css v4   vite" style={{ "--glow": "#3733c9" }}>
          <div className="tcard__media">
            <img className="tcard__shot" src="/assets/images/projects/cards/tormuz-card.webp" alt="Tormuz startup agency website homepage" width="720" height="778" loading="lazy" decoding="async" />
            {" "}
            <img className="tcard__full" data-src="/assets/images/projects/tormuz.webp" alt="" aria-hidden="true" />
            {" "}
            <span className="tcard__tag">Live site</span>
          </div>
          <div className="tcard__body">
            <div className="tcard__row">
              <span className="tcard__brand"><span className="tcard__logo" aria-hidden="true">T</span>Tormuz</span>
              <span className="tcard__badge">HTML</span>
            </div>
            <h3 className="tcard__title">Tormuz – Startup agency website</h3>
            <p className="tcard__stack">HTML · Tailwind CSS v4 · Vite</p>
            <p className="tcard__desc">
              A responsive, multi-page website for startups and digital agencies, with case studies, services, testimonials, an FAQ and a blog.
            </p>
            <div className="tcard__btns">
              <a href="https://alnoman30.github.io/Tormuz/" target="_blank" rel="noopener noreferrer" className="btn btn--small tbtn">Visit site<span className="visually-hidden">{" Tormuz (opens in a new tab)"}</span></a>
              {" "}
              <button type="button" className="btn btn--small tbtn" data-look="">Quick look<span className="visually-hidden">{" at Tormuz"}</span></button>
            </div>
          </div>
        </li>
        <li className="tcard" data-cat="react" data-search="panto furniture store website react.js   vercel" style={{ "--glow": "#5661ff" }}>
          <div className="tcard__media">
            <img className="tcard__shot" src="/assets/images/projects/cards/reactjs-panto-furniture-card.webp" alt="Panto React furniture store homepage" width="720" height="778" loading="lazy" decoding="async" />
            {" "}
            <img className="tcard__full" data-src="/assets/images/projects/reactjs-panto-furniture.webp" alt="" aria-hidden="true" />
            {" "}
            <span className="tcard__tag">Live site</span>
          </div>
          <div className="tcard__body">
            <div className="tcard__row">
              <span className="tcard__brand"><span className="tcard__logo" aria-hidden="true">P</span>Panto</span>
              <span className="tcard__badge">React</span>
            </div>
            <h3 className="tcard__title">Panto – Furniture store website</h3>
            <p className="tcard__stack">React.js · Vercel</p>
            <p className="tcard__desc">
              A responsive furniture store built with React.js, presenting collections and products in a clean, modern layout.
            </p>
            <div className="tcard__btns">
              <a href="https://alnoman-panto-design.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn btn--small tbtn">Visit site<span className="visually-hidden">{" Panto (opens in a new tab)"}</span></a>
              {" "}
              <button type="button" className="btn btn--small tbtn" data-look="">Quick look<span className="visually-hidden">{" at Panto"}</span></button>
            </div>
          </div>
        </li>
        <li className="tcard" data-cat="laravel" data-search="ultras full-stack e-commerce laravel   php" style={{ "--glow": "#4340ea" }}>
          <div className="tcard__media">
            <img className="tcard__shot" src="/assets/images/projects/cards/laravel-ecommerce-ultras-card.webp" alt="Ultras Laravel e-commerce storefront" width="720" height="778" loading="lazy" decoding="async" />
            {" "}
            <img className="tcard__full" data-src="/assets/images/projects/laravel-ecommerce-ultras.webp" alt="" aria-hidden="true" />
            {" "}
            <span className="tcard__tag">Source code</span>
          </div>
          <div className="tcard__body">
            <div className="tcard__row">
              <span className="tcard__brand"><span className="tcard__logo" aria-hidden="true">U</span>Ultras</span>
              <span className="tcard__badge">Laravel</span>
            </div>
            <h3 className="tcard__title">Ultras – Full-stack e-commerce</h3>
            <p className="tcard__stack">Laravel · PHP</p>
            <p className="tcard__desc">A full-stack e-commerce website built with Laravel, covering product browsing, a shopping cart and checkout.</p>
            <div className="tcard__btns">
              <a href="https://github.com/alnoman30/Ultras-Ecommerce-Fullstack-Laravel" target="_blank" rel="noopener noreferrer" className="btn btn--small tbtn">View code<span className="visually-hidden">{" Ultras (opens in a new tab)"}</span></a>
              {" "}
              <button type="button" className="btn btn--small tbtn" data-look="">Quick look<span className="visually-hidden">{" at Ultras"}</span></button>
            </div>
          </div>
        </li>
        <li className="tcard" data-cat="react" data-search="canvix agency website react.js   vercel" style={{ "--glow": "#6f86ff" }}>
          <div className="tcard__media">
            <img className="tcard__shot" src="/assets/images/projects/cards/canvix-agency-reactjs-frontend-card.webp" alt="Canvix React agency website homepage" width="720" height="778" loading="lazy" decoding="async" />
            {" "}
            <img className="tcard__full" data-src="/assets/images/projects/canvix-agency-reactjs-frontend.webp" alt="" aria-hidden="true" />
            {" "}
            <span className="tcard__tag">Live site</span>
          </div>
          <div className="tcard__body">
            <div className="tcard__row">
              <span className="tcard__brand"><span className="tcard__logo" aria-hidden="true">C</span>Canvix</span>
              <span className="tcard__badge">React</span>
            </div>
            <h3 className="tcard__title">Canvix – Agency website</h3>
            <p className="tcard__stack">React.js · Vercel</p>
            <p className="tcard__desc">A responsive agency website built with React.js, presenting services and work in a polished, modern layout.</p>
            <div className="tcard__btns">
              <a href="https://alnoman-canvix-agency.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn btn--small tbtn">Visit site<span className="visually-hidden">{" Canvix (opens in a new tab)"}</span></a>
              {" "}
              <button type="button" className="btn btn--small tbtn" data-look="">Quick look<span className="visually-hidden">{" at Canvix"}</span></button>
            </div>
          </div>
        </li>
        <li className="tcard" data-cat="html" data-search="syrah wine shop front end front end   github pages" style={{ "--glow": "#3733c9" }}>
          <div className="tcard__media">
            <img className="tcard__shot" src="/assets/images/projects/cards/syrah-wine-frontend-design-card.webp" alt="Syrah wine shop website homepage" width="720" height="778" loading="lazy" decoding="async" />
            {" "}
            <img className="tcard__full" data-src="/assets/images/projects/syrah-wine-frontend-design.webp" alt="" aria-hidden="true" />
            {" "}
            <span className="tcard__tag">Live site</span>
          </div>
          <div className="tcard__body">
            <div className="tcard__row">
              <span className="tcard__brand"><span className="tcard__logo" aria-hidden="true">S</span>Syrah</span>
              <span className="tcard__badge">HTML</span>
            </div>
            <h3 className="tcard__title">Syrah – Wine shop front end</h3>
            <p className="tcard__stack">Front end · GitHub Pages</p>
            <p className="tcard__desc">
              A multi-page wine shop front end with a brand story, product grid, events, a deal-of-the-week countdown and a news slider.
            </p>
            <div className="tcard__btns">
              <a href="https://alnoman30.github.io/Syrah_frontend_design/" target="_blank" rel="noopener noreferrer" className="btn btn--small tbtn">Visit site<span className="visually-hidden">{" Syrah (opens in a new tab)"}</span></a>
              {" "}
              <button type="button" className="btn btn--small tbtn" data-look="">Quick look<span className="visually-hidden">{" at Syrah"}</span></button>
            </div>
          </div>
        </li>
        <li className="tcard is-more" data-cat="laravel" data-search="clickverse full-stack blog laravel   php" style={{ "--glow": "#5661ff" }}>
          <div className="tcard__media">
            <img className="tcard__shot" src="/assets/images/projects/cards/clickverse-card.webp" alt="Clickverse Laravel blog homepage" width="720" height="778" loading="lazy" decoding="async" />
            {" "}
            <img className="tcard__full" data-src="/assets/images/projects/clickverse.webp" alt="" aria-hidden="true" />
            {" "}
            <span className="tcard__tag">Source code</span>
          </div>
          <div className="tcard__body">
            <div className="tcard__row">
              <span className="tcard__brand"><span className="tcard__logo" aria-hidden="true">C</span>Clickverse</span>
              <span className="tcard__badge">Laravel</span>
            </div>
            <h3 className="tcard__title">Clickverse – Full-stack blog</h3>
            <p className="tcard__stack">Laravel · PHP</p>
            <p className="tcard__desc">A full-stack blog built with Laravel, with a clean, responsive layout for browsing and reading articles.</p>
            <div className="tcard__btns">
              <a href="https://github.com/alnoman30/clickverse-fullstack-laravel" target="_blank" rel="noopener noreferrer" className="btn btn--small tbtn">View code<span className="visually-hidden">{" Clickverse (opens in a new tab)"}</span></a>
              {" "}
              <button type="button" className="btn btn--small tbtn" data-look="">Quick look<span className="visually-hidden">{" at Clickverse"}</span></button>
            </div>
          </div>
        </li>
        <li className="tcard is-more" data-cat="react" data-search="task assistant task manager app react.js   vercel" style={{ "--glow": "#4340ea" }}>
          <div className="tcard__media">
            <img className="tcard__shot" src="/assets/images/projects/cards/react-js-task-manager-card.webp" alt="Task Assistant React task manager app" width="720" height="778" loading="lazy" decoding="async" />
            {" "}
            <img className="tcard__full" data-src="/assets/images/projects/react-js-task-manager.webp" alt="" aria-hidden="true" />
            {" "}
            <span className="tcard__tag">Live site</span>
          </div>
          <div className="tcard__body">
            <div className="tcard__row">
              <span className="tcard__brand"><span className="tcard__logo" aria-hidden="true">T</span>Task Assistant</span>
              <span className="tcard__badge">React</span>
            </div>
            <h3 className="tcard__title">Task Assistant – Task manager app</h3>
            <p className="tcard__stack">React.js · Vercel</p>
            <p className="tcard__desc">A React.js task manager for planning, tracking and completing daily work, with a clean, responsive interface.</p>
            <div className="tcard__btns">
              <a href="https://alnoman-task-assistant.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn btn--small tbtn">Visit site<span className="visually-hidden">{" Task Assistant (opens in a new tab)"}</span></a>
              {" "}
              <button type="button" className="btn btn--small tbtn" data-look="">Quick look<span className="visually-hidden">{" at Task Assistant"}</span></button>
            </div>
          </div>
        </li>
      </ul>
      <p className="tgrid__empty" hidden data-tempty="">No project matches that yet. Try another word or category.</p>
      <div className="tgrid__foot">
        <button type="button" className="btn tbtn--more" data-tmore=""><span className="btn__label">Load more</span><svg aria-hidden="true"><use href="#i-arrow" /></svg></button>
      </div>
      <dialog className="tlook" aria-labelledby="tlook-title" data-tlook="">
        <div className="tlook__bar">
          <span className="tlook__dots" aria-hidden="true"><i /><i /><i /></span>
          <p className="tlook__title" id="tlook-title" />
          <a className="btn btn--small" href="#" target="_blank" rel="noopener noreferrer" data-tlook-link="">Visit site</a>
          {" "}
          <button type="button" className="tlook__close" aria-label="Close quick look" data-tlook-close=""><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
        </div>
        <div className="tlook__body" data-lenis-prevent="" tabIndex={0}><img alt="" data-tlook-img="" /></div>
      </dialog>
    </section>
  );
}
