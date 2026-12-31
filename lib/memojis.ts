/* The memojis in the header and in the memoji dialog, in tap order.
   Used by components/site/MemojiDialog.tsx (markup) and lib/site/memoji-dialog.ts (behaviour).

   To change a face, replace its file. To change what it says, edit `lines`:
   every time a face comes round again it says its next line. */
export interface Memoji {
  name: string;
  src: string;
  lines: string[];
}

const DIR = "/assets/images/memoji";

export const MEMOJI_AVATAR = `${DIR}/noman-memoji-avatar.webp`; // small, for the header circle

/* The big memoji in the hero (components/sections/HeroMemoji.tsx). Made from noman-memoji-smile.webp:
   the irises are taken out (they are drawn on top and move), and the lids file is a strip of the same
   face with its eyes shut. All three have to be made again together when the face changes. */
export const HERO_MEMOJI = `${DIR}/noman-memoji-hero.webp`;
export const HERO_MEMOJI_SRCSET = `${DIR}/noman-memoji-hero-900.webp 900w, ${DIR}/noman-memoji-hero.webp 1800w`;
export const HERO_MEMOJI_SIZES = "(max-width: 900px) min(88vw, 460px), min(77vh, 54vw)";
export const HERO_MEMOJI_LIDS = `${DIR}/noman-memoji-hero-lids.webp`;

export const MEMOJIS: Memoji[] = [
  {
    name: "smile",
    src: `${DIR}/noman-memoji-smile.webp`,
    lines: ["Hey, I'm Noman!", "Good to see you here!", "Hi again!"],
  },
  {
    name: "thinking",
    src: `${DIR}/noman-memoji-thinking.webp`,
    lines: ["Hmm, what should we build?", "React or Laravel? Or both?", "Let me think about that..."],
  },
  {
    name: "wink",
    src: `${DIR}/noman-memoji-wink.webp`,
    lines: ["I knew you'd tap again!", "Our little secret.", "You're good at this."],
  },
  {
    name: "thumbs-up",
    src: `${DIR}/noman-memoji-thumbs-up.webp`,
    lines: ["Sounds good, let's build it!", "Great choice!", "Deal. Send me the brief!"],
  },
];
