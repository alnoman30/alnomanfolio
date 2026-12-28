/* The categories a project can be in (`cat` in lib/projects.ts).
   Read by the menu of "All work" on the home page (components/sections/CategorySelect.tsx)
   and by the tabs of the Work page (components/pages/WorkPage.tsx). */
export const CATEGORIES = [
  { value: "all", label: "All categories" },
  { value: "react", label: "React & Next.js" },
  { value: "laravel", label: "Laravel" },
  { value: "html", label: "HTML & Tailwind" },
];
