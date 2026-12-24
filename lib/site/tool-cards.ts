/* ==========================================================================
   TOOL CARDS
   The clip of a card plays while the mouse is on it, or while it has the
   keyboard focus. It starts on the very frame the thumbnail was taken from
   (CLIP_START), so the picture simply starts to move. A clip is downloaded
   the first time its card is used, never before.
   Touch screens and reduced motion: the thumbnail stays.
   ========================================================================== */
import { CLIP_START } from "@/lib/tools";

const FADE = 300; // ms, same as .tool__clip in styles/sections.css

export function initToolCards(): void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  document.querySelectorAll<HTMLElement>("[data-tool]").forEach((card) => {
    const clip = card.querySelector<HTMLVideoElement>(".tool__clip");
    if (!clip) return;
    const on = { mouse: false, focus: false };
    let rewind = 0;

    const reveal = () => { if (!clip.paused) card.classList.add("is-playing"); };

    const update = () => {
      window.clearTimeout(rewind);
      if (on.mouse || on.focus) {
        if (!clip.src) {
          clip.muted = true;
          clip.src = `${clip.dataset.src}#t=${CLIP_START}`;
        }
        // the clip covers the thumbnail only once it has a frame to show
        if ("requestVideoFrameCallback" in clip) clip.requestVideoFrameCallback(reveal);
        else (clip as HTMLVideoElement).addEventListener("playing", reveal, { once: true });
        clip.play().catch(() => { /* left again before it could start: the thumbnail stays */ });
        return;
      }
      card.classList.remove("is-playing");
      clip.pause();
      // back to the first frame once it has faded out, ready for the next time
      rewind = window.setTimeout(() => { if (clip.readyState) clip.currentTime = CLIP_START; }, FADE);
    };

    card.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { on.mouse = true; update(); } });
    card.addEventListener("pointerleave", () => { if (on.mouse) { on.mouse = false; update(); } });
    card.addEventListener("focus", () => { if (card.matches(":focus-visible")) { on.focus = true; update(); } });
    card.addEventListener("blur", () => { if (on.focus) { on.focus = false; update(); } });
  });
}
