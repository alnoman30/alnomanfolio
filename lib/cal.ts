/* Cal.com booking shown by the header "Let's talk" button.
   To book a different event, change CAL_LINK (username/event). */
export const CAL_ORIGIN = "https://app.cal.com";
export const CAL_LINK = "alnomaan30/30min";
export const CAL_NAMESPACE = "30min";
export const CAL_URL = `https://cal.com/${CAL_LINK}`;

/* The calendar's own colours: periwinkle accents on the dark panel.
   The panel behind it is painted in styles/talk-modal.css, so the backgrounds stay see-through. */
export const CAL_COLORS: Record<string, string> = {
  "cal-brand": "#bdb2ff", // selected day, Confirm button
  "cal-brand-emphasis": "#a0c4ff",
  "cal-brand-text": "#171717",
  "cal-bg": "transparent",
  "cal-bg-muted": "transparent",
  "cal-bg-subtle": "rgba(189, 178, 255, .1)",
  "cal-bg-emphasis": "rgba(189, 178, 255, .2)", // days you can book
  "cal-border": "rgba(189, 178, 255, .24)",
  "cal-border-subtle": "rgba(189, 178, 255, .16)",
  "cal-border-booker": "transparent",
  "cal-text": "#e8e8e8",
  "cal-text-emphasis": "#ffffff",
  "cal-text-subtle": "#bdbdbd",
  "cal-text-muted": "#949494",
};
