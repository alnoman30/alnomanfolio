/* Small line icons used inside the tools (24px grid, drawn in the text colour). */
const PATHS = {
  upload: "M12 16V5M7 9.5 12 4.5l5 5M5 19.5h14",
  download: "M12 4v11M7 10l5 5 5-5M5 20h14",
  copy: "M9 9h10v11H9zM15 9V4H5v11h4",
  check: "M5 12.5l4.5 4.5L19 7.5",
  close: "M6 6l12 12M18 6 6 18",
  plus: "M12 5v14M5 12h14",
  trash: "M5 7h14M10 7V4.5h4V7M7 7l1 12.5h8L17 7M10.5 10.5v5.5M13.5 10.5v5.5",
  swap: "M7 4v15M3.5 15.5 7 19l3.5-3.5M17 20V5M13.5 8.5 17 5l3.5 3.5",
  left: "M19 12H5M11 6l-6 6 6 6",
  right: "M5 12h14M13 6l6 6-6 6",
  rotate: "M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.5 3.5v4h-4",
  reset: "M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 3.5v4h4",
  shuffle: "M3.5 7h3.2c4.6 0 6 10 10.6 10h3.2M3.5 17h3.2c1.8 0 3.100-1.500 4.200-3.300M13.200 10.300C14.300 8.500 15.500 7 17.300 7h3.200M18 4.500 20.500 7 18 9.500M18 14.500l2.500 2.500-2.500 2.500",
  pipette: "M4 20l1-4 8.500-8.500 3 3L8 19zM12 6l6 6M15 9l3.500-3.500a1.500 1.500 0 0 0-3-3L12 6",
  lock: "M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3",
  image: "M4 5h16v14H4zM4 16l4.500-4.500 4 4 3-3L20 17M15.500 9h.010",
  file: "M6 3.500h8l4 4v13H6zM14 3.500v4h4",
  alert: "M12 8v5M12 16.500h.010M12 3.500 21.500 20h-19z",
  chevron: "M9 6l6 6-6 6",
  wand: "M5 19 15 9M14 4v3M18.500 5.500l-2 2M20 10h-3M12.500 11.500l2 2",
  // only in "How it works" next to the tool's name
  sliders: "M4 7h8M17.500 7H20M4 17h2.500M12 17h8M14.750 4.250a2.750 2.750 0 1 1 0 5.500 2.750 2.750 0 0 1 0-5.500zM9.250 14.250a2.750 2.750 0 1 1 0 5.500 2.750 2.750 0 0 1 0-5.500z",
  text: "M5 7.500V5h14v2.500M12 5v14M9 19h6",
  code: "M8.500 7 3.500 12l5 5M15.500 7l5 5-5 5M13.500 4.500l-3 15",
  braces: "M9 4.500c-2.500 0-3 1-3 3 0 2.500-.500 4-2.500 4.500 2 .500 2.500 2 2.500 4.500 0 2 .500 3 3 3M15 4.500c2.500 0 3 1 3 3 0 2.500.500 4 2.500 4.500-2 .500-2.500 2-2.500 4.500 0 2-.500 3-3 3",
  layers: "M12 3.500 21 8l-9 4.500L3 8zM3.500 12.200 12 16.500l8.500-4.300M3.500 16.200 12 20.500l8.500-4.300",
  shapes: "M12 3.500l4 6.500H8zM7.500 13.500a3.500 3.500 0 1 1 0 7 3.500 3.500 0 0 1 0-7zM14 14h6.500v6.500H14z",
  palette: "M12 3.500a8.500 8.500 0 1 0 0 17c1.500 0 2-1 1.700-2.100-.400-1.500.500-2.900 2.100-2.900h1.700c1.800 0 3-1.300 3-3.200C20.500 7.300 16.700 3.500 12 3.500zM8 11.500h.010M11 7.800h.010M15.500 8.800h.010",
  gauge: "M4.500 17.500a8.500 8.500 0 1 1 15 0M12 14.500l3.500-5M12 14.500h.010",
  reorder: "M4 4.500h6.500v9H4zM13.500 10.500H20v9h-6.500zM14 5.500h2.500a2 2 0 0 1 2 2M10 18.500H7.500a2 2 0 0 1-2-2",
  pattern: "M12 4v9M8 6.200l8 4.600M16 6.200l-8 4.600M5 18.500h.010M10 18.500h9",
} as const;

export type ToolIconName = keyof typeof PATHS;

export default function ToolIcon({ name }: { name: ToolIconName }) {
  return (
    <svg className="tw-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={PATHS[name]} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
