/* FAQ (light section) */
export default function Faq() {
  return (
    <section className="section faq" id="faq" data-theme="light" aria-labelledby="faq-title">
      <div className="faq__grid">
        <div className="section__head">
          <p className="eyebrow">FAQ</p>
          <h2 className="title split" id="faq-title">{"Good "}<span className="serif">questions</span></h2>
          <p className="hand-note"><span className="hand" style={{ "--r": "-3deg" }}>no question is too small</span></p>
          <p className="section__lead">
            {"Common questions about Abdullah Al Noman and what it's like to work with me, from the first message to launch. Don't see your question? "}
            <a className="link" href="#contact">Get in touch</a>
            .
          </p>
        </div>
        <div className="faq__list">
          <details className="faq__item" data-reveal="" open>
            <summary className="faq__q">Who is Abdullah Al Noman?<span className="faq__icon" aria-hidden="true" /></summary>
            <div className="faq__a">
              <p>
                {"Abdullah Al Noman (Noman for short) is a web developer from Dhaka, Bangladesh. He studied Computer Science & Engineering at Daffodil International University and now works at Getweb Inc. as a Junior Web Developer and Sales Development Representative, building websites, web apps and Shopify stores with HTML, Tailwind CSS, React, Laravel and AI tools."}
              </p>
            </div>
          </details>
          <details className="faq__item" data-reveal="">
            <summary className="faq__q">Are you open to on-site roles?<span className="faq__icon" aria-hidden="true" /></summary>
            <div className="faq__a">
              <p>
                Yes, I am looking for a full-time on-site role as a Website Developer or Sales Development Representative (SDR) in Dhaka. I am also open to hybrid work.
              </p>
            </div>
          </details>
          <details className="faq__item" data-reveal="">
            <summary className="faq__q">What's your main tech stack?<span className="faq__icon" aria-hidden="true" /></summary>
            <div className="faq__a">
              <p>
                My main stack is HTML, Tailwind CSS and JavaScript, with GSAP, Splide.js and Lenis for smooth animation. I turn Figma designs into clean, responsive pages. For larger projects I use React, Next.js and Laravel, and I build Shopify stores and AI products with the help of AI tools.
              </p>
            </div>
          </details>
          <details className="faq__item" data-reveal="">
            <summary className="faq__q">How do you make sure your pages work well?<span className="faq__icon" aria-hidden="true" /></summary>
            <div className="faq__a">
              <p>
                I build mobile-first layouts with semantic HTML, keep images light and pages fast, and follow accessibility basics. That way the site works well for every visitor and is ready for good SEO.
              </p>
            </div>
          </details>
          <details className="faq__item" data-reveal="">
            <summary className="faq__q">Have you worked in a team before?<span className="faq__icon" aria-hidden="true" /></summary>
            <div className="faq__a">
              <p>
                {"Yes. At Getweb Inc. I work with the team as a Web Developer, AI Shopify Store & Product Builder and Junior Sales Development Representative, so I talk with clients as well as write code. I use Git and GitHub to manage my projects."}
              </p>
            </div>
          </details>
          <details className="faq__item" data-reveal="">
            <summary className="faq__q">When can you join?<span className="faq__icon" aria-hidden="true" /></summary>
            <div className="faq__a"><p>[Notice period / available from date].</p></div>
          </details>
        </div>
      </div>
    </section>
  );
}
