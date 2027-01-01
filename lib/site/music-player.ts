/* =========================================================================
   Background music · the header button plays / pauses ONE song.
   No modal: the button is a small black tile with sound bars. The bars bounce
   while the song plays; when it is paused a slash is drawn across them
   (components/site/MusicIcon.tsx, styles/header-hero.css). The song loops.

   The song goes on when you move to another page: its position is kept for this
   browser tab. A browser that does not allow that carries on with the first click.

   To change the song, put the file in public/assets/sounds/playlist/ and change SONG below.
   Use a new file name: browsers keep the old file for a while.
   ========================================================================= */
const SONG = {
  title: "Background music", // shown on the phone's lock screen while it plays
  artist: "",
  src: "/assets/sounds/playlist/background-music.mp3",
  volume: 0.43, // this file is mastered about 3 dB louder than the last one (that played at 0.6): same loudness
};

export function initMusicPlayer(): void {
  const button = document.querySelector<HTMLButtonElement>("#music-toggle");
  if (!button || button.dataset.ready) return;
  button.dataset.ready = "1";

  const audio = new Audio();
  audio.preload = "none";
  audio.loop = true;
  audio.volume = SONG.volume;

  // the icon stands still until someone reaches for it (it would replay on every page otherwise)
  ["pointerenter", "focus", "click"].forEach((ev) => button.addEventListener(ev, () => button.classList.remove("is-fresh"), { once: true }));

  function setPlaying(on: boolean) {
    if (on) button!.classList.remove("is-fresh");
    button!.classList.toggle("is-playing", on);
    button!.setAttribute("aria-pressed", on ? "true" : "false");
    button!.setAttribute("aria-label", on ? "Pause music" : "Play music");
  }

  function play() {
    if (!audio.src) audio.src = SONG.src; // load the file only on the first click
    const p = audio.play();
    if (p) p.catch(() => setPlaying(false));
  }

  /* ---------- from page to page ---------- */
  const KEY = "music-at"; // seconds; only there while the song plays, gone once the visitor pauses it
  const keep = (at: string | null) => {
    try {
      if (at === null) sessionStorage.removeItem(KEY);
      else sessionStorage.setItem(KEY, at);
    } catch { /* storage is off: the song starts again by hand */ }
  };
  audio.addEventListener("timeupdate", () => { if (!audio.paused) keep(audio.currentTime.toFixed(2)); });
  window.addEventListener("pagehide", () => audio.pause());
  function pause() {
    audio.pause();
    keep(null);
  }
  function resume(from: number) {
    audio.src = SONG.src;
    audio.addEventListener("loadedmetadata", () => { audio.currentTime = from; }, { once: true });
    const go = () => audio.play();
    go().catch(() => {
      setPlaying(false);
      // not allowed without a click on this page: carry on with the first one
      window.addEventListener("pointerdown", (e) => {
        if (!button!.contains(e.target as Node) && audio.paused) go().catch(() => {});
      }, { once: true });
    });
  }
  try {
    const at = sessionStorage.getItem(KEY);
    if (at) resume(parseFloat(at) || 0);
  } catch { /* storage is off */ }
  window.addEventListener("pageshow", (e) => {
    if (!e.persisted) return; // back button, page kept in memory
    try {
      const at = sessionStorage.getItem(KEY);
      if (at) resume(parseFloat(at) || 0);
    } catch { /* storage is off */ }
  });

  audio.addEventListener("play", () => setPlaying(true));
  audio.addEventListener("pause", () => setPlaying(!audio.paused)); // a late event can arrive after the song went on
  audio.addEventListener("error", () => setPlaying(false));

  button.addEventListener("click", () => {
    if (audio.paused) play();
    else pause();
  });

  if ("mediaSession" in navigator) {
    try {
      navigator.mediaSession.setActionHandler("play", play);
      navigator.mediaSession.setActionHandler("pause", pause);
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
