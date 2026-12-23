import { MEMOJIS, MEMOJI_AVATAR } from "@/lib/memojis";

/* MEMOJI DIALOG (opens from the memoji in the header).
   The circle grows out of the header memoji; every tap on the face shows the next one.
   Behaviour: lib/site/memoji-dialog.ts · Styles: styles/memoji-dialog.css */
export default function MemojiDialog() {
  return (
    <div className="memo" id="memoji-dialog" role="dialog" aria-modal="true" aria-label="Noman's memoji" aria-hidden="true" inert>
      <div className="memo__scrim" data-memo-close="" />
      <div className="memo__orb">
        <button className="memo__stage" type="button" aria-label="Show the next memoji">
          <span className="memo__zoom">
            {MEMOJIS.map((m, i) => (
              // the big pictures load when the visitor reaches for the header memoji (data-src);
              // the small header one stands in for the first face until then
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={m.name}
                className={i === 0 ? "memo__face is-on" : "memo__face"}
                data-src={m.src}
                width={900}
                height={900}
                alt=""
                decoding="sync"
                draggable={false}
              />
            ))}
          </span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="memo__stand-in" src={MEMOJI_AVATAR} width={144} height={144} alt="" draggable={false} />
        </button>
        <span className="memo__shine" aria-hidden="true" />
        <span className="memo__burst" aria-hidden="true" />
      </div>
      <p className="memo__bubble" role="status"><span data-memo-line="">{MEMOJIS[0].lines[0]}</span></p>
      <p className="memo__hint"><span className="memo__hint-mouse">Move around, then tap my face</span><span className="memo__hint-touch">Tap my face</span></p>
      <button className="memo__close" type="button" data-memo-close="">
        Close
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
    </div>
  );
}
