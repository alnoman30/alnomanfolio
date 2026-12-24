/* Runs the pattern of the Regex Tester away from the page. A pattern that would never end
   (catastrophic backtracking) only blocks this worker, and the tool stops it. */
import type { RegexAnswer, RegexJob, RegexMatch } from "./regex";

const MAX_MATCHES = 5000;

self.onmessage = (e: MessageEvent<RegexJob>) => {
  const { id, source, flags, text, replacement } = e.data;
  const answer: RegexAnswer = { id, matches: [], more: false, replaced: null };
  try {
    const re = new RegExp(source, flags);
    const read = (m: RegExpExecArray): RegexMatch => ({ index: m.index, text: m[0], groups: m.slice(1).map((g) => g ?? null) });
    if (re.global) {
      let m: RegExpExecArray | null;
      while ((m = re.exec(text))) {
        if (answer.matches.length >= MAX_MATCHES) { answer.more = true; break; }
        answer.matches.push(read(m));
        // an empty match: step on by one character (by a whole emoji with the u flag)
        if (m[0] === "") re.lastIndex += re.unicode && (text.codePointAt(re.lastIndex) ?? 0) > 0xffff ? 2 : 1;
      }
    } else {
      const m = re.exec(text);
      if (m) answer.matches.push(read(m));
    }
    if (replacement !== null) { re.lastIndex = 0; answer.replaced = text.replace(re, replacement); }
  } catch (err) {
    answer.error = err instanceof Error ? err.message : String(err);
  }
  self.postMessage(answer);
};

self.postMessage("ready");
