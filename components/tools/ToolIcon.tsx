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
} as const;

export type ToolIconName = keyof typeof PATHS;

export default function ToolIcon({ name }: { name: ToolIconName }) {
  return (
    <svg className="tw-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={PATHS[name]} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
