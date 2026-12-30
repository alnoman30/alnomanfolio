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
          <article className="pcard" data-cursor="Try it">
            <a href="https://social-media-image-resizer.vercel.app/" target="_blank" rel="noopener noreferrer" className="pcard__link">
              <div className="pcard__media">
                <img className="pcard__cover" src="/assets/images/projects/covers/social-media-image-resizer-cover.webp?v=1" alt="Social Media Image Resizer by Abdullah Al Noman, one picture resized for Instagram, Facebook, LinkedIn, X and YouTube" width="1200" height="900" loading="lazy" decoding="async" />
                <img className="pcard__full" data-src="/assets/images/projects/social-media-image-resizer.webp" alt="" aria-hidden="true" />
                <span className="pcard__tag">Live tool</span>
              </div>
              <div className="pcard__meta"><span>Free online image tool</span><span>React · TypeScript · ONNX Runtime</span></div>
              <h3 className="pcard__title">Social Media Image Resizer</h3>
              <p className="pcard__desc">
                Open one picture and get it in the right size for Instagram, Facebook, LinkedIn, X, YouTube, Pinterest and TikTok. Faces and text stay in the frame, and nothing is uploaded.
              </p>
              <span className="visually-hidden">(opens in a new tab)</span>
            </a>
          </article>
          <article className="pcard" data-cursor="Visit">
            <a href="https://alnoman30.github.io/varnox/" target="_blank" rel="noopener noreferrer" className="pcard__link">
              <div className="pcard__media">
                <img className="pcard__cover" src="/assets/images/projects/covers/varnox-car-detailing-website-cover.webp?v=1" alt="Varnox car detailing website homepage" width="1200" height="900" loading="lazy" decoding="async" />
                <img className="pcard__full" data-src="/assets/images/projects/varnox-car-detailing-website.webp" alt="" aria-hidden="true" />
                <span className="pcard__tag">Live site</span>
              </div>
              <div className="pcard__meta"><span>Car detailing website</span><span>HTML · Tailwind CSS v4 · GSAP</span></div>
              <h3 className="pcard__title">Varnox</h3>
              <p className="pcard__desc">
                A five-page car detailing website with a filterable portfolio, a before and after slider and a quote form, with GSAP animation on scroll.
              </p>
              <span className="visually-hidden">(opens in a new tab)</span>
            </a>
          </article>
          <article className="pcard" data-cursor="Visit">
            <a href="https://alnoman30.github.io/Lintel-Real-estate/" target="_blank" rel="noopener noreferrer" className="pcard__link">
              <div className="pcard__media">
                <img className="pcard__cover" src="/assets/images/projects/covers/lintel-real-estate-website-cover.webp?v=1" alt="Lintel real estate website homepage" width="1200" height="900" loading="lazy" decoding="async" />
                <img className="pcard__full" data-src="/assets/images/projects/lintel-real-estate-website.webp" alt="" aria-hidden="true" />
                <span className="pcard__tag">Live site</span>
              </div>
              <div className="pcard__meta"><span>Real estate website</span><span>HTML · Tailwind CSS v4 · GSAP</span></div>
              <h3 className="pcard__title">Lintel</h3>
              <p className="pcard__desc">
                A six-page real estate website where you can filter homes, save the ones you like and open each one, with GSAP animation on scroll.
              </p>
              <span className="visually-hidden">(opens in a new tab)</span>
            </a>
          </article>
          <article className="pcard" data-cursor="Visit">
            <a href="https://openloop-alnoman.vercel.app/" target="_blank" rel="noopener noreferrer" className="pcard__link">
              <div className="pcard__media">
                <img className="pcard__cover" src="/assets/images/projects/covers/openloop-ai-assistant-nextjs-app-cover.webp?v=2" alt="OpenLoop AI personal assistant app by Abdullah Al Noman" width="1200" height="900" loading="lazy" decoding="async" />
                <img className="pcard__full" data-src="/assets/images/projects/openloop-ai-assistant-nextjs-app.webp" alt="" aria-hidden="true" />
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
            <a href="https://alnoman30.github.io/Tormuz/" target="_blank" rel="noopener noreferrer" className="pcard__link">
              <div className="pcard__media">
                <img className="pcard__cover" src="/assets/images/projects/covers/tormuz.webp?v=2" alt="Tormuz startup agency website homepage" width="1200" height="900" loading="lazy" decoding="async" />
                <img className="pcard__full" data-src="/assets/images/projects/tormuz.webp" alt="" aria-hidden="true" />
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
