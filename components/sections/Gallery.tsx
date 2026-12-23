/* OFF SCREEN (gallery) */
import HeroMeteors from "./HeroMeteors";

export default function Gallery() {
  return (
    <section className="zg" id="gallery" aria-labelledby="gallery-title" data-zwheel="">
      <div className="zg__lines" aria-hidden="true" />
      <HeroMeteors className="zg__meteors" />
      <div className="zg__head">
        <p className="eyebrow">Off screen</p>
        <h2 className="title split" id="gallery-title">{"Beyond "}<span className="serif">the code</span></h2>
        <p className="hand-note"><span className="hand" style={{ "--r": "3deg" }}>the human behind the code</span></p>
        <p className="zg__note" data-reveal="">Abdullah Al Noman away from the keyboard: bikes, cafés, friends and the occasional cat.</p>
        <div className="zg__cta" data-reveal="">
          <a href="https://www.instagram.com/noman.hehe/" target="_blank" rel="noopener noreferrer" className="btn btn--accent" data-magnetic=""><span className="btn__label">Follow on Instagram</span><svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
        </div>
      </div>
      {/* Photo wheel (assets/js/gallery-wheel.js). The list below is the source: cards on the
             wheel are filled from it in order. Add a video like this (muted mp4, ~720px, a few seconds):
             <figure class="zg__media"><video src="assets/images/gallery/clip.mp4" muted loop playsinline preload="none" aria-label="Short description"></video></figure> */}
      <div className="zg__viewport" data-cursor="Drag">
        <div className="zg__canvas">
          <figure className="zg__media">
            <img src="/assets/images/gallery/abdullah-al-noman-mirror-selfie.webp" alt="Abdullah Al Noman taking a mirror selfie" width="480" height="600" loading="lazy" decoding="async" />
          </figure>
          <figure className="zg__media">
            <video src="/assets/images/gallery/bike-ride.mp4" data-poster="/assets/images/gallery/bike-ride-poster.webp" muted loop playsInline preload="none" aria-label="Bike ride video" />
          </figure>
          <figure className="zg__media">
            <img src="/assets/images/gallery/noman-hehe-cafe-cream-kurta.webp" alt="Noman at a café in a cream kurta" width="480" height="600" loading="lazy" decoding="async" />
          </figure>
          <figure className="zg__media">
            <img src="/assets/images/gallery/alnomaan30-motorcycle-pink-sweater.webp" alt="Noman on a motorcycle" width="480" height="600" loading="lazy" decoding="async" />
          </figure>
          <figure className="zg__media">
            <img src="/assets/images/gallery/abdullah-al-noman-white-kurta-black-car.webp" alt="Abdullah Al Noman in a white kurta beside a black car" width="480" height="600" loading="lazy" decoding="async" />
          </figure>
          <figure className="zg__media">
            <img src="/assets/images/gallery/noman-hehe-black-jacket-cafe.webp" alt="Noman in a black jacket at a café" width="480" height="600" loading="lazy" decoding="async" />
          </figure>
          <figure className="zg__media">
            <video src="/assets/images/gallery/night-ocean.mp4" data-poster="/assets/images/gallery/night-ocean-poster.webp" muted loop playsInline preload="none" aria-label="Night ocean video" />
          </figure>
          <figure className="zg__media">
            <img src="/assets/images/gallery/noman-hehe-holding-white-cat.webp" alt="Noman holding a white cat" width="480" height="600" loading="lazy" decoding="async" />
          </figure>
          <figure className="zg__media">
            <img src="/assets/images/gallery/alnomaan30-maroon-kurta-mural.webp" alt="Noman in a maroon kurta in front of a mural" width="480" height="600" loading="lazy" decoding="async" />
          </figure>
          <figure className="zg__media">
            <img src="/assets/images/gallery/abdullah-al-noman-motorcycle-night.webp" alt="Abdullah Al Noman on a motorcycle at night" width="480" height="600" loading="lazy" decoding="async" />
          </figure>
          <figure className="zg__media">
            <video src="/assets/images/gallery/ocean-wave.mp4" data-poster="/assets/images/gallery/ocean-wave-poster.webp" muted loop playsInline preload="none" aria-label="Ocean waves video" />
          </figure>
          <figure className="zg__media">
            <img src="/assets/images/gallery/noman-hehe-black-jacket-glasses.webp" alt="Noman in a black jacket and glasses" width="480" height="600" loading="lazy" decoding="async" />
          </figure>
          <figure className="zg__media">
            <img src="/assets/images/gallery/alnomaan30-friends-evening-chat.webp" alt="Noman chatting with friends in the evening" width="480" height="600" loading="lazy" decoding="async" />
          </figure>
          <figure className="zg__media">
            <img src="/assets/images/gallery/abdullah-al-noman-blue-suit-balcony.webp" alt="Abdullah Al Noman in a blue suit on a balcony" width="480" height="600" loading="lazy" decoding="async" />
          </figure>
          <figure className="zg__media">
            <img src="/assets/images/gallery/bob-marley-cafe.webp" alt="Noman at the Bob Marley café" width="480" height="600" loading="lazy" decoding="async" />
          </figure>
          <figure className="zg__media">
            <img src="/assets/images/gallery/daffodil-kathaltola.webp" alt="Noman at Kathaltola, Daffodil campus" width="480" height="600" loading="lazy" decoding="async" />
          </figure>
          <figure className="zg__media">
            <img src="/assets/images/gallery/bob-marley-street-wall.webp" alt="Noman by a Bob Marley street wall" width="480" height="600" loading="lazy" decoding="async" />
          </figure>
          <figure className="zg__media">
            <video src="/assets/images/gallery/Daffodil-friendship.mp4" data-poster="/assets/images/gallery/daffodil-friendship-poster.webp" muted loop playsInline preload="none" aria-label="Friends at Daffodil campus video" />
          </figure>
          <figure className="zg__media">
            <img src="/assets/images/gallery/daffodil-rooftop.webp" alt="Noman on the Daffodil rooftop" width="480" height="600" loading="lazy" decoding="async" />
          </figure>
          <figure className="zg__media">
            <img src="/assets/images/gallery/cse-batch-55-ragday.webp" alt="CSE batch 55 rag day" width="480" height="600" loading="lazy" decoding="async" />
          </figure>
          <figure className="zg__media">
            <img src="/assets/images/gallery/cse-batch-55-rag-day.webp" alt="Noman with CSE batch 55 on rag day" width="480" height="600" loading="lazy" decoding="async" />
          </figure>
          <figure className="zg__media">
            <img src="/assets/images/gallery/Noman-final-deffence.webp" alt="Abdullah Al Noman at his final defence, Daffodil International University" width="480" height="600" loading="lazy" decoding="async" />
          </figure>
          <figure className="zg__media">
            <img src="/assets/images/gallery/daffodil-museum.webp" alt="Noman at the Daffodil museum" width="480" height="600" loading="lazy" decoding="async" />
          </figure>
          <figure className="zg__media">
            <img src="/assets/images/gallery/noman-in-chittagong-with-friends.webp" alt="Noman with friends in Chittagong" width="480" height="600" loading="lazy" decoding="async" />
          </figure>
          <figure className="zg__media">
            <img src="/assets/images/gallery/noman-in-coxbazar-sea-beach.webp" alt="Noman at Cox's Bazar sea beach" width="480" height="600" loading="lazy" decoding="async" />
          </figure>
          <figure className="zg__media">
            <img src="/assets/images/gallery/noman-graduate-with-friends.webp" alt="Noman at graduation with friends" width="480" height="600" loading="lazy" decoding="async" />
          </figure>
          <figure className="zg__media">
            <video src="/assets/images/gallery/noman-graduation-cap-fly.mp4" data-poster="/assets/images/gallery/noman-graduation-cap-fly-poster.webp" muted loop playsInline preload="none" aria-label="Graduation cap toss video" />
          </figure>
          <figure className="zg__media">
            <img src="/assets/images/gallery/noman-graduation-1.webp" alt="Abdullah Al Noman on graduation day" width="480" height="600" loading="lazy" decoding="async" />
          </figure>
          <figure className="zg__media">
            <img src="/assets/images/gallery/noman-graduation-2.webp" alt="Noman in graduation gown" width="480" height="600" loading="lazy" decoding="async" />
          </figure>
          <figure className="zg__media">
            <video src="/assets/images/gallery/friends-hangout.mp4" data-poster="/assets/images/gallery/friends-hangout-poster.webp" muted loop playsInline preload="none" aria-label="Hangout with friends video" />
          </figure>
          <figure className="zg__media">
            <img src="/assets/images/gallery/eid-night-with-friends.webp" alt="Noman with friends on Eid night" width="480" height="600" loading="lazy" decoding="async" />
          </figure>
          <figure className="zg__media">
            <img src="/assets/images/gallery/noman-with-red-car.webp" alt="Abdullah Al Noman with a red car" width="480" height="600" loading="lazy" decoding="async" />
          </figure>
        </div>
      </div>
      {/* opened photo / video */}
      <div className="zg-open" aria-hidden="true" inert>
        <div className="zg-open__left"><div className="zg-open__target" /></div>
        <div className="zg-open__right">
          <div className="zg-open__info">
            <p className="zg-open__num"><span>01 / 11</span></p>
            <h3 className="zg-open__title">
              <a href="https://www.instagram.com/noman.hehe/" target="_blank" rel="noopener noreferrer">{"Follow on "}<span className="serif">Instagram</span></a>
            </h3>
            <p className="zg-open__meta"><a href="https://www.instagram.com/noman.hehe/" target="_blank" rel="noopener noreferrer">@noman.hehe</a></p>
          </div>
        </div>
        <button className="zg-open__close" type="button" aria-label="Close">
          <svg viewBox="0 0 16 16" width="56" height="56" aria-hidden="true"><path d="M7.9 16 6.36 14.48l5.47-5.4H0V6.92h11.83L6.36 1.52 7.9 0 16 8z" fill="currentColor" /></svg>
        </button>
      </div>
    </section>
  );
}
