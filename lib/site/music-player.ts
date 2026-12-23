/* =========================================================================
   Background music · the header button plays / pauses ONE song.
   No modal: the button is a small black tile with sound bars. The bars bounce
   while the song plays; when it is paused a slash is drawn across them
   (components/site/MusicIcon.tsx, styles/header-hero.css). The song loops.

   To change the song, replace the file and the title / artist below.
   ========================================================================= */
const SONG = {
  title: "Lumina",
  artist: "Shuta Yasukochi",
  src: "/assets/sounds/playlist/lumina-calm-ambient.mp3", // soft, calm ambient (Epidemic Sound)
};

export function initMusicPlayer(): void {
  const button = document.querySelector<HTMLButtonElement>("#music-toggle");
  if (!button || button.dataset.ready) return;
  button.dataset.ready = "1";

  const audio = new Audio();
  audio.preload = "none";
  audio.loop = true;
  audio.volume = 0.6;

  function setPlaying(on: boolean) {
    button!.classList.toggle("is-playing", on);
    button!.setAttribute("aria-pressed", on ? "true" : "false");
    button!.setAttribute("aria-label", on ? "Pause music" : "Play music");
  }

  function play() {
    if (!audio.src) audio.src = SONG.src; // load the file only on the first click
    const p = audio.play();
    if (p) p.catch(() => setPlaying(false));
  }

  audio.addEventListener("play", () => setPlaying(true));
  audio.addEventListener("pause", () => setPlaying(false));
  audio.addEventListener("error", () => setPlaying(false));

  button.addEventListener("click", () => {
    if (audio.paused) play();
    else audio.pause();
  });

  if ("mediaSession" in navigator) {
    try {
      navigator.mediaSession.setActionHandler("play", play);
      navigator.mediaSession.setActionHandler("pause", () => audio.pause());
      audio.addEventListener("play", () => {
        if ("MediaMetadata" in window) {
          navigator.mediaSession.metadata = new MediaMetadata({ title: SONG.title, artist: SONG.artist });
        }
      }, { once: true });
    } catch {
      /* older browsers */
    }
  }
}
