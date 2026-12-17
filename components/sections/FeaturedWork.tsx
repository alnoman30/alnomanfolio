/* FEATURED PROJECTS (horizontal, pinned on desktop) */
export default function FeaturedWork() {
  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <div className="work__pin">
        <div className="work__head">
          <p className="eyebrow">Featured work</p>
          <h2 className="title split" id="work-title">{"Featured "}<span className="serif">projects</span></h2>
          <span className="hand" style={{ "--r": "-2deg" }}>all real. go click around</span>
          <p className="work__hint">{"Scroll to explore "}<svg aria-hidden="true"><use href="#i-arrow" /></svg></p>
        </div>
        <div className="work__track">
          <article className="pcard" data-cursor="Visit">
            <a href="https://aahari.vercel.app/" target="_blank" rel="noopener noreferrer" className="pcard__link">
              <div className="pcard__media">
                <img className="pcard__cover" src="/assets/images/projects/covers/aahari-restaurant-ordering-website-cover.webp" alt="Aahari restaurant ordering website by Abdullah Al Noman, home page and admin dashboard" width="1200" height="900" loading="lazy" decoding="async" />
                <img className="pcard__full" data-src="/assets/images/projects/aahari-restaurant-ordering-website.webp" alt="" aria-hidden="true" />
                <span className="pcard__shade" aria-hidden="true" />
                <span className="pcard__tag">Live site</span>
              </div>
              <div className="pcard__meta"><span>Restaurant ordering website</span><span>React · Laravel 12 · Tailwind CSS</span></div>
              <h3 className="pcard__title">Aahari – Restaurant Ordering Website</h3>
              <p className="pcard__desc">
                A full restaurant website: menu, cart with coupons, checkout, table booking and live order tracking, plus an admin panel for orders, dishes, riders and reservations.
              </p>
              <span className="visually-hidden">(opens in a new tab)</span>
            </a>
          </article>
          <article className="pcard" data-cursor="Visit">
            <a href="https://openloop-alnoman.vercel.app/" target="_blank" rel="noopener noreferrer" className="pcard__link">
              <div className="pcard__media">
                <img className="pcard__cover" src="/assets/images/projects/covers/openloop-ai-assistant-nextjs-app-cover.webp" alt="OpenLoop AI personal assistant app by Abdullah Al Noman" width="1200" height="900" loading="lazy" decoding="async" />
                <img className="pcard__full" data-src="/assets/images/projects/openloop-ai-assistant-nextjs-app.webp" alt="" aria-hidden="true" />
                <span className="pcard__shade" aria-hidden="true" />
                <span className="pcard__tag">Live app</span>
              </div>
              <div className="pcard__meta"><span>AI personal assistant app</span><span>Next.js · Supabase · Gemini AI</span></div>
              <h3 className="pcard__title">OpenLoop</h3>
              <p className="pcard__desc">
                An AI assistant that remembers what you owe, what you promised and what you’re waiting for. Write in Bangla or English; it previews everything and saves only when you confirm.
              </p>
              <span className="visually-hidden">(opens in a new tab)</span>
            </a>
          </article>
          <article className="pcard" data-cursor="Visit">
            <a href="https://memoryvault-ai-alnoman30s-projects.vercel.app/" target="_blank" rel="noopener noreferrer" className="pcard__link">
              <div className="pcard__media">
                <img className="pcard__cover" src="/assets/images/projects/covers/memoryvault-ai-nextjs-app-cover.webp" alt="MemoryVault AI document vault app by Abdullah Al Noman" width="1200" height="900" loading="lazy" decoding="async" />
                <img className="pcard__full" data-src="/assets/images/projects/memoryvault-ai-nextjs-app.webp" alt="" aria-hidden="true" />
                <span className="pcard__shade" aria-hidden="true" />
                <span className="pcard__tag">Live app</span>
              </div>
              <div className="pcard__meta"><span>AI document vault app</span><span>Next.js · Supabase · Gemini AI</span></div>
              <h3 className="pcard__title">MemoryVault AI</h3>
              <p className="pcard__desc">
                A private document vault with a bilingual AI chat. Upload files, ask in Bangla or English, and get answers that point to the exact document and page.
              </p>
              <span className="visually-hidden">(opens in a new tab)</span>
            </a>
          </article>
          <article className="pcard" data-cursor="Visit">
            <a href="https://alnoman30.github.io/Tormuz/" target="_blank" rel="noopener noreferrer" className="pcard__link">
              <div className="pcard__media">
                <img className="pcard__cover" src="/assets/images/projects/covers/tormuz.webp" alt="Tormuz startup agency website homepage" width="1200" height="900" loading="lazy" decoding="async" />
                <img className="pcard__full" data-src="/assets/images/projects/tormuz.webp" alt="" aria-hidden="true" />
                <span className="pcard__shade" aria-hidden="true" />
                <span className="pcard__tag">Live site</span>
              </div>
              <div className="pcard__meta"><span>Startup agency website</span><span>HTML · Tailwind CSS v4 · Vite</span></div>
              <h3 className="pcard__title">Tormuz</h3>
              <p className="pcard__desc">
                A responsive, multi-page website for startups and digital agencies, with case studies, services, testimonials, an FAQ and a blog.
              </p>
              <span className="visually-hidden">(opens in a new tab)</span>
            </a>
          </article>
          <div className="pcard pcard--end">
            <p>More code<br /><span className="serif">on GitHub.</span></p>
            <a href="https://github.com/alnoman30?tab=repositories" target="_blank" rel="noopener noreferrer" className="btn btn--accent" data-magnetic=""><span className="btn__label">View my GitHub</span><svg aria-hidden="true"><use href="#i-arrow-ur" /></svg></a>
          </div>
        </div>
      </div>
    </section>
  );
}
