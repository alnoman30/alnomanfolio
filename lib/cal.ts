/* Cal.com booking shown by the header "Let's talk" button.
   To book a different event, change CAL_LINK (username/event). */
export const CAL_ORIGIN = "https://app.cal.com";
export const CAL_LINK = "alnomaan30/30min";
export const CAL_NAMESPACE = "30min";
export const CAL_URL = `https://cal.com/${CAL_LINK}`;

/* The calendar's own colours: icy accents on the dark panel.
   The panel behind it is painted in styles/talk-modal.css, so the backgrounds stay see-through. */
export const CAL_COLORS: Record<string, string> = {
  "cal-brand": "#b9d0ff", // selected day, Confirm button
  "cal-brand-emphasis": "#e4edff",
  "cal-brand-text": "#14161f",
  "cal-bg": "transparent",
  "cal-bg-muted": "transparent",
  "cal-bg-subtle": "rgba(185, 208, 255, .1)",
  "cal-bg-emphasis": "rgba(185, 208, 255, .2)", // days you can book
  "cal-border": "rgba(185, 208, 255, .24)",
  "cal-border-subtle": "rgba(185, 208, 255, .16)",
  "cal-border-booker": "transparent",
  "cal-text": "#d5e2ff",
  "cal-text-emphasis": "#f4f7ff",
  "cal-text-subtle": "#a9b8dc",
  "cal-text-muted": "#8290b8",
};
