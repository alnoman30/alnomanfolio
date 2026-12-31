/* HERO MEMOJI: Noman's memoji, whose eyes follow the pointer.
   Three layers in one 900 × 900 frame:
   1. the memoji without irises (noman-memoji-hero.webp)
   2. the irises, drawn here as SVG and cut off by the outline of each eye, so they
      slide under the eyelids and behind nothing else
   3. the same eyes shut (noman-memoji-hero-lids.webp), shown for a blink
   Behaviour: lib/site/hero-memoji.ts · Styles: "Memoji" in styles/header-hero.css */
import { HERO_MEMOJI, HERO_MEMOJI_LIDS, HERO_MEMOJI_SIZES, HERO_MEMOJI_SRCSET } from "@/lib/memojis";

/** Where each iris rests, and the outline of the eye around it. */
const EYES = [
  { id: "eye-l", x: 371.0, y: 446.25, outline: "M317.2 448.6C316.2 445.2 319.4 440.1 321.6 436.1C323.7 432.1 326.9 427.9 330.0 424.4C333.0 420.9 336.1 417.8 339.8 415.3C343.4 412.7 347.7 410.6 352.0 409.2C356.2 407.7 360.8 406.9 365.3 406.6C369.9 406.3 374.8 406.3 379.2 407.2C383.7 408.1 388.1 409.6 391.9 411.8C395.7 414.0 399.1 417.1 402.1 420.4C405.2 423.7 407.8 427.7 410.1 431.7C412.5 435.6 414.6 439.9 416.3 444.1C417.9 448.3 419.6 452.6 420.1 457.0C420.6 461.5 421.7 467.7 419.6 470.6C417.5 473.6 411.7 474.6 407.5 474.9C403.2 475.2 398.6 473.4 394.2 472.2C389.8 471.0 385.5 469.3 381.1 468.0C376.8 466.7 372.4 465.3 368.0 464.4C363.5 463.4 359.1 463.1 354.6 462.4C350.1 461.7 345.6 461.4 341.1 460.4C336.7 459.3 331.8 458.2 327.8 456.2C323.8 454.3 318.3 452.0 317.2 448.6Z" },
  { id: "eye-r", x: 553.25, y: 460.0, outline: "M502.0 472.1C501.2 468.2 503.1 462.9 504.6 458.6C506.1 454.4 508.5 450.3 510.9 446.5C513.4 442.7 516.2 439.0 519.4 435.8C522.6 432.6 526.4 429.7 530.3 427.4C534.2 425.2 538.6 423.3 542.9 422.2C547.2 421.1 551.8 420.7 556.3 420.8C560.7 421.0 565.4 421.8 569.8 423.1C574.1 424.5 578.5 426.4 582.5 428.7C586.4 431.1 590.2 433.9 593.5 437.1C596.7 440.3 599.6 444.0 601.8 447.9C603.9 451.7 606.0 456.3 606.4 460.4C606.8 464.6 606.7 470.0 604.1 472.9C601.5 475.8 595.5 476.8 591.0 477.8C586.5 478.7 581.9 478.6 577.3 478.7C572.8 478.9 568.2 478.6 563.7 478.8C559.2 478.9 554.6 479.0 550.1 479.6C545.6 480.1 541.1 481.3 536.6 482.0C532.1 482.7 527.6 483.7 523.0 483.7C518.5 483.8 512.9 484.0 509.4 482.1C505.9 480.1 502.8 476.0 502.0 472.1Z" },
];

export default function HeroMemoji() {
  return (
    <figure className="hero__portrait">
      <div className="hero__memoji" data-hero-memoji="">
        <div className="hero__head">
          <img className="hero__plate" src={HERO_MEMOJI} srcSet={HERO_MEMOJI_SRCSET} sizes={HERO_MEMOJI_SIZES} alt="Memoji of Abdullah Al Noman, web developer in Dhaka, with glasses, a beard and a white jacket" width="1800" height="1800" fetchPriority="high" draggable={false} />
          <svg className="hero__eyes" viewBox="0 0 900 900" aria-hidden="true" focusable="false">
            <defs>
              <radialGradient id="iris-ring">
                <stop offset="0" stopColor="#1c1c1d" />
                <stop offset=".6" stopColor="#212121" />
                <stop offset=".67" stopColor="#4a3a2c" />
                <stop offset=".74" stopColor="#6b503a" />
                <stop offset=".86" stopColor="#624936" />
                <stop offset=".96" stopColor="#46382d" />
                <stop offset="1" stopColor="#3b3029" />
              </radialGradient>
              {/* light that falls into the lower half of the iris, shade of the lid on the upper half */}
              <radialGradient id="iris-light" cx=".62" cy=".88" r=".52">
                <stop offset="0" stopColor="#d9ab7f" stopOpacity=".72" />
                <stop offset="1" stopColor="#d9ab7f" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="iris-shade" x2="0" y2="1">
                <stop offset="0" stopColor="#120c08" stopOpacity=".42" />
                <stop offset=".5" stopColor="#120c08" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="iris-pupil">
                <stop offset="0" stopColor="#1d1d1f" />
                <stop offset=".9" stopColor="#1f1f20" />
                <stop offset="1" stopColor="#1f1f20" stopOpacity="0" />
              </radialGradient>
              {EYES.map((e) => <clipPath id={e.id} key={e.id}><path d={e.outline} /></clipPath>)}
            </defs>
            {EYES.map((e) => (
              <g clipPath={`url(#${e.id})`} key={e.id}>
                <g data-iris="" data-x={e.x} data-y={e.y}>
                  <circle cx={e.x} cy={e.y} r="32.6" fill="#3b3029" opacity=".22" />
                  <circle cx={e.x} cy={e.y} r="31.6" fill="url(#iris-ring)" />
                  <circle cx={e.x} cy={e.y} r="31" fill="url(#iris-light)" />
                  <circle cx={e.x} cy={e.y} r="31.6" fill="url(#iris-shade)" />
                  <circle cx={e.x} cy={e.y} r="21.6" fill="url(#iris-pupil)" />
                  <circle data-glint="" cx={e.x - 11.6} cy={e.y - 13} r="7" fill="#ffffff" />
                </g>
              </g>
            ))}
          </svg>
          <img className="hero__lids" src={HERO_MEMOJI_LIDS} alt="" width="720" height="268" decoding="async" draggable={false} />
        </div>
      </div>
    </figure>
  );
}
