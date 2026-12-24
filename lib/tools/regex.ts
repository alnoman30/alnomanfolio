/* The Regex Tester's messages to and from its worker, its flags, examples and cheat sheet. */
export type RegexJob = { id: number; source: string; flags: string; text: string; replacement: string | null };
export type RegexMatch = { index: number; text: string; groups: (string | null)[] };
export type RegexAnswer = { id: number; matches: RegexMatch[]; more: boolean; replaced: string | null; error?: string };

export const FLAGS: { flag: string; name: string; hint: string }[] = [
  { flag: "g", name: "Global", hint: "Find every match, not only the first" },
  { flag: "i", name: "Ignore case", hint: "A and a are the same" },
  { flag: "m", name: "Multiline", hint: "^ and $ match at every line" },
  { flag: "s", name: "Dot all", hint: "The dot also matches line breaks" },
  { flag: "u", name: "Unicode", hint: "Read emoji and \\p{…} correctly" },
  { flag: "y", name: "Sticky", hint: "Each match must start where the last one ended" },
];

export const EXAMPLES: { name: string; source: string; flags: string; text: string; replacement: string }[] = [
  {
    name: "Email addresses",
    source: "(?<user>[\\w.+-]+)@(?<domain>[\\w-]+(?:\\.[\\w-]+)+)",
    flags: "g",
    text: "Write to hello@example.com or to first.last+news@mail.example.org.\nThis one is not complete: name@example",
    replacement: "$<user> at $<domain>",
  },
  {
    name: "Links",
    source: "https?:\\/\\/[^\\s<>\"')]+",
    flags: "gi",
    text: "Docs: https://developer.mozilla.org/en-US/docs/Web\nOld link: http://example.com/page?id=7#top (moved)",
    replacement: "[$&]",
  },
  {
    name: "Dates (YYYY-MM-DD)",
    source: "(\\d{4})-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])",
    flags: "g",
    text: "Start: 2026-02-16\nEnd: 2026-12-31\nNot a date: 2026-13-45",
    replacement: "$3/$2/$1",
  },
  {
    name: "Hex colors",
    source: "#(?:[0-9a-f]{3}){1,2}\\b",
    flags: "gi",
    text: "color: #5661ff;\nbackground: #FFF;\nborder-color: #12345;",
    replacement: "var(--brand)",
  },
  {
    name: "Repeated words",
    source: "\\b(\\w+)\\s+\\1\\b",
    flags: "gi",
    text: "This sentence has has a word twice, and and here is another one.",
    replacement: "$1",
  },
  {
    name: "Spaces at line ends",
    source: "[ \\t]+$",
    flags: "gm",
    text: "first line   \nsecond line\nthird line\t",
    replacement: "",
  },
];

export const CHEATS: { title: string; items: [token: string, meaning: string][] }[] = [
  { title: "Characters", items: [["\\d", "a digit"], ["\\w", "letter, digit or _"], ["\\s", "space, tab, line break"], [".", "any character"], ["[abc]", "a, b or c"], ["[^abc]", "none of these"], ["[a-z]", "a to z"]] },
  { title: "How many", items: [["*", "0 or more"], ["+", "1 or more"], ["?", "0 or 1"], ["{3}", "exactly 3"], ["{2,5}", "2 to 5"], ["+?", "1 or more, as few as possible"]] },
  { title: "Position", items: [["^", "start"], ["$", "end"], ["\\b", "edge of a word"], ["(?=…)", "followed by"], ["(?!…)", "not followed by"], ["(?<=…)", "comes after"], ["(?<!…)", "does not come after"]] },
  { title: "Groups", items: [["(…)", "group"], ["(?:…)", "group without a number"], ["(?<name>…)", "group with a name"], ["a|b", "a or b"], ["\\1", "same text as group 1"]] },
];

/** The names of the groups by number: "(a)(?<year>b)" → [null, "year"] */
export function groupNames(source: string): (string | null)[] {
  const names: (string | null)[] = [];
  let inSet = false;
  for (let i = 0; i < source.length; i++) {
    const c = source[i];
    if (c === "\\") i++;
    else if (inSet) { if (c === "]") inSet = false; }
    else if (c === "[") inSet = true;
    else if (c === "(") {
      const named = /^\(\?<([^=!>][^>]*)>/.exec(source.slice(i));
      if (named) names.push(named[1]);
      else if (source[i + 1] !== "?") names.push(null);
    }
  }
  return names;
}
