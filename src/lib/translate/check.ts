/**
 * Marking for Bangla → English translations. Runs in the browser, no AI.
 *
 * An answer is right when it matches one of the accepted translations after
 * normalising things that do not change the English: case, punctuation,
 * spacing, contractions (don't = do not), British/American spelling,
 * number words (six = 6) and "%" / "per cent".
 */

const NUMBER_WORDS: Record<string, string> = {
  zero: "0", one: "1", two: "2", three: "3", four: "4", five: "5", six: "6", seven: "7",
  eight: "8", nine: "9", ten: "10", eleven: "11", twelve: "12", thirteen: "13",
  fourteen: "14", fifteen: "15", sixteen: "16", seventeen: "17", eighteen: "18",
  nineteen: "19", twenty: "20", thirty: "30", forty: "40", fifty: "50", sixty: "60",
  seventy: "70", eighty: "80", ninety: "90", hundred: "100",
};

/** American → British, for words where only the spelling differs. */
const SPELLING: Record<string, string> = {
  color: "colour", colors: "colours", favorite: "favourite", favorites: "favourites",
  neighbor: "neighbour", neighbors: "neighbours", neighborhood: "neighbourhood",
  neighborhoods: "neighbourhoods", behavior: "behaviour", behaviors: "behaviours",
  labor: "labour", honor: "honour", humor: "humour", harbor: "harbour", flavor: "flavour",
  center: "centre", centers: "centres", theater: "theatre", theaters: "theatres",
  meter: "metre", meters: "metres", liter: "litre", liters: "litres",
  kilometer: "kilometre", kilometers: "kilometres", program: "programme",
  programs: "programmes", traveled: "travelled", traveling: "travelling",
  traveler: "traveller", travelers: "travellers", canceled: "cancelled",
  canceling: "cancelling", fueled: "fuelled", labeled: "labelled", modeling: "modelling",
  defense: "defence", offense: "offence", license: "licence", gray: "grey",
  jewelry: "jewellery", mom: "mum", moms: "mums", percent: "per cent",
  apartment: "flat", apartments: "flats", fall: "autumn",
  aging: "ageing", enroll: "enrol", enrolled: "enrolled", fulfill: "fulfil",
  analyze: "analyse", analyzed: "analysed", analyzing: "analysing",
};

const PRONOUN_S = new Set([
  "it", "he", "she", "that", "there", "what", "who", "where", "here", "how", "this", "everyone", "nobody",
]);

/** One spelling for each word; each choice lists the forms a token can stand for. */
function tokenChoices(raw: string): string[][] {
  let t = raw
    .replace(/n't$/, " not")
    .replace(/^can not$/, "cannot")
    .replace(/^ca not$/, "cannot")
    .replace(/^wo not$/, "will not")
    .replace(/^sha not$/, "shall not")
    .replace(/'m$/, " am")
    .replace(/'re$/, " are")
    .replace(/'ve$/, " have")
    .replace(/'ll$/, " will");
  if (/'d$/.test(t)) return [[t.slice(0, -2)], ["would", "had"]];
  const s = /^(.+)'s$/.exec(t);
  if (s && PRONOUN_S.has(s[1])) return [[s[1]], ["is", "has"]];
  if (t === "cannot") t = "can not";
  return t.split(" ").map((w) => [normWord(w)]);
}

function normWord(w: string): string {
  if (NUMBER_WORDS[w]) return NUMBER_WORDS[w];
  if (SPELLING[w]) return SPELLING[w];
  // -ize / -ization → -ise / -isation (both sides get the same treatment).
  return w.replace(/iz(e|es|ed|ing|ation|ations)$/, "is$1").replace(/yz(e|es|ed|ing)$/, "ys$1");
}

/** Lower-case words with punctuation removed (contractions kept as typed). */
export function rawWords(text: string): string[] {
  return text
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/\b([ap])\.\s?m\.?/g, "$1m")
    .replace(/(\d),(\d{3})/g, "$1$2")
    .replace(/%/g, " per cent ")
    .replace(/(\d)\.(\d)/g, "$1_$2")
    .replace(/[^\p{L}\p{N}'_\s-]/gu, " ")
    .replace(/(^|\s)'|'(\s|$)/g, " ")
    .replace(/(\p{L})-(\p{L})/gu, "$1 $2")
    .replace(/-/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.replace(/_/g, "."));
}

/** All comparison keys for a sentence (more than one when 's or 'd is ambiguous). */
export function sentenceKeys(text: string): string[] {
  let keys: string[][] = [[]];
  for (const raw of rawWords(text)) {
    for (const choice of tokenChoices(raw)) {
      const next: string[][] = [];
      for (const k of keys) for (const c of choice) next.push([...k, ...c.split(" ")]);
      keys = next.slice(0, 16);
    }
  }
  return keys.map((k) => k.join(" "));
}

/** Word-level edit distance. */
function distance(a: string[], b: string[]): number {
  const prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let diag = prev[0];
    prev[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const up = prev[j];
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + (a[i - 1] === b[j - 1] ? 0 : 1));
      diag = up;
    }
  }
  return prev[b.length];
}

export type TranslationResult = {
  verdict: "right" | "almost" | "wrong";
  /** Index of the accepted answer closest to what was typed. */
  closest: number;
};

export function checkTranslation(answer: string, accepted: string[]): TranslationResult {
  const mine = sentenceKeys(answer).map((k) => k.split(" ").filter(Boolean));
  if (mine[0].length === 0) return { verdict: "wrong", closest: 0 };
  let best = Infinity;
  let closest = 0;
  accepted.forEach((a, i) => {
    for (const key of sentenceKeys(a)) {
      const words = key.split(" ");
      for (const m of mine) {
        const d = distance(m, words);
        if (d < best) {
          best = d;
          closest = i;
        }
      }
    }
  });
  const len = sentenceKeys(accepted[closest])[0].split(" ").length;
  const allowed = len <= 8 ? 1 : len <= 16 ? 2 : 3;
  return { verdict: best === 0 ? "right" : best <= allowed ? "almost" : "wrong", closest };
}

/**
 * Marks which words of `a` and of `b` are shared (longest common subsequence),
 * comparing words loosely. Used to highlight the differences.
 */
export function diffWords(a: string, b: string): { a: { word: string; same: boolean }[]; b: { word: string; same: boolean }[] } {
  const wa = a.trim().split(/\s+/).filter(Boolean);
  const wb = b.trim().split(/\s+/).filter(Boolean);
  const key = (w: string) => sentenceKeys(w)[0] ?? "";
  const ka = wa.map(key);
  const kb = wb.map(key);
  const dp = Array.from({ length: ka.length + 1 }, () => new Array<number>(kb.length + 1).fill(0));
  for (let i = ka.length - 1; i >= 0; i--)
    for (let j = kb.length - 1; j >= 0; j--)
      dp[i][j] = ka[i] === kb[j] && ka[i] !== "" ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const sameA = new Array<boolean>(wa.length).fill(false);
  const sameB = new Array<boolean>(wb.length).fill(false);
  let i = 0;
  let j = 0;
  while (i < ka.length && j < kb.length) {
    if (ka[i] === kb[j] && ka[i] !== "") {
      sameA[i++] = true;
      sameB[j++] = true;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  // Words that are only punctuation count as the same.
  return {
    a: wa.map((word, n) => ({ word, same: sameA[n] || ka[n] === "" })),
    b: wb.map((word, n) => ({ word, same: sameB[n] || kb[n] === "" })),
  };
}
