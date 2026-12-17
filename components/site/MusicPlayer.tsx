import { GlassCard } from "@/components/liquid-glass/glass-card";

/* MUSIC PLAYER (opens from the header "Music" button). The card is Liquid Glass UI's GlassCard. */
export default function MusicPlayer() {
  return (
    <div className="mplayer" id="mplayer" role="dialog" aria-modal="false" aria-labelledby="mplayer-title" aria-hidden="true" inert>
      <div className="mplayer__scrim" data-mp-close="" />
      <GlassCard className="mplayer__card rounded-[40px] max-[420px]:rounded-[34px]">
        <button className="mplayer__close" type="button" aria-label="Close music player" data-mp-close=""><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
        <div className="mplayer__stack" aria-hidden="true" />
        <div className="mplayer__meta"><p className="mplayer__title" id="mplayer-title">{" "}</p><p className="mplayer__artist">{" "}</p></div>
        <div className="mplayer__controls">
          <button type="button" className="mplayer__skip" data-mp="back" aria-label="Back 15 seconds">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 4.5a7.5 7.5 0 1 1-7.1 5.1" />
              <path d="M12 1.8 8.6 4.5 12 7.2" />
              <text x="12" y="15.6" textAnchor="middle">15</text>
            </svg>
          </button>
          {" "}
          <button type="button" data-mp="prev" aria-label="Previous song">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path className="f" d="M11.5 6.2v11.6L3.6 12zM20.4 6.2v11.6L12.5 12z" /></svg>
          </button>
          {" "}
          <button type="button" className="mplayer__play" data-mp="play" aria-label="Play">
            <svg className="mplayer__i-play" viewBox="0 0 24 24" aria-hidden="true"><path className="f" d="M8 5.2v13.6L19 12z" /></svg>
            {" "}
            <svg className="mplayer__i-pause" viewBox="0 0 24 24" aria-hidden="true">
              <rect className="f" x="6.2" y="5" width="3.8" height="14" rx="1.2" />
              <rect className="f" x="14" y="5" width="3.8" height="14" rx="1.2" />
            </svg>
          </button>
          {" "}
          <button type="button" data-mp="next" aria-label="Next song">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path className="f" d="M12.5 6.2v11.6l7.9-5.8zM3.6 6.2v11.6l7.9-5.8z" /></svg>
          </button>
          {" "}
          <button type="button" className="mplayer__skip" data-mp="fwd" aria-label="Forward 15 seconds">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 4.5a7.5 7.5 0 1 0 7.1 5.1" />
              <path d="M12 1.8l3.4 2.7L12 7.2" />
              <text x="12" y="15.6" textAnchor="middle">15</text>
            </svg>
          </button>
        </div>
        <div className="mplayer__progress">
          <input className="mplayer__seek" type="range" min="0" max="1000" defaultValue="0" step="1" aria-label="Seek" />
          <div className="mplayer__times"><span data-mp-cur="">0:00</span><span data-mp-left="">-0:00</span></div>
        </div>
      </GlassCard>
      <audio id="bg-audio" preload="none" />
    </div>
  );
}
