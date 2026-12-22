import "server-only";
import { change, talk } from "./change-talk";
import { feelings, people } from "./feelings-people";
import { money, time } from "./money-time";
import { health, problems } from "./problems-health";
import { IDIOM_THEMES, type Idiom, type IdiomTheme } from "./types";
import { studyWork, success } from "./work-success";

export { IDIOM_THEMES };
export type { Idiom, IdiomTheme };

export const PER_THEME = 40;

export type IdiomEntry = Idiom & { key: string; theme: IdiomTheme };

const SOURCES: [IdiomTheme, Idiom[]][] = [
  ["feelings", feelings],
  ["people", people],
  ["study-work", studyWork],
  ["success", success],
  ["money", money],
  ["time", time],
  ["problems", problems],
  ["health", health],
  ["change", change],
  ["talk", talk],
];

export const idiomKey = (phrase: string) => phrase.trim().toLowerCase().replace(/\s+/g, " ");

/** Same idiom written with a different pronoun or verb, e.g. "a lot on my plate" / "have a lot on your plate". */
const coreKey = (key: string) =>
  key
    .replace(/\b(my|your|his|her|their|our|one's|me|you|him|them|us|myself|yourself)\b/g, "_")
    .replace(/^(be|have|get) /, "")
    .replace(/\s+/g, " ")
    .trim();

/** Weaker picks left out on purpose (old-fashioned, or not really idioms). */
const DROP = new Set(["too many cooks spoil the broth"]);

/** 40 idioms per theme; an idiom listed under two themes stays in the first. */
export const IDIOMS: IdiomEntry[] = (() => {
  const seen = new Set<string>();
  // Duplicates are settled for the themes with the fewest spares first;
  // the list itself keeps the display order.
  const settleFirst: IdiomTheme[] = ["change", "talk"];
  const order = [...SOURCES].sort(
    (a, b) => Number(!settleFirst.includes(a[0])) - Number(!settleFirst.includes(b[0])),
  );
  const byTheme = new Map<IdiomTheme, IdiomEntry[]>();
  for (const [theme, list] of order) {
    const kept: IdiomEntry[] = [];
    for (const i of list) {
      if (kept.length === PER_THEME) break;
      const key = idiomKey(i.phrase);
      const core = coreKey(key);
      if (DROP.has(key) || seen.has(core)) continue;
      seen.add(core);
      kept.push({ ...i, key, theme });
    }
    byTheme.set(theme, kept);
  }
  return SOURCES.flatMap(([theme]) => byTheme.get(theme)!);
})();

export const IDIOM_BY_KEY = new Map(IDIOMS.map((i) => [i.key, i]));
export const THEME_ORDER = SOURCES.map(([t]) => t);
