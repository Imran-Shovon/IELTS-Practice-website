import "server-only";
import { advancedLessonsA } from "./advanced-a";
import { advancedLessonsB } from "./advanced-b";
import { advancedLessonsC } from "./advanced-c";
import { basicsLessonsA } from "./basics-a";
import { basicsLessonsB } from "./basics-b";
import { connectingLessons } from "./connecting";
import { coreLessons } from "./core";
import { futureLessons } from "./future";
import { mechanicsLessons } from "./mechanics";
import { nounLessons } from "./nouns";
import { pastLessons } from "./past";
import { presentLessons } from "./present";
import { sentenceLessons } from "./sentences";
import { isCorrect } from "./grade";
import type { GrammarExercise, GrammarLesson } from "./types";
import { verbLessonsA } from "./verbs-a";
import { verbLessonsB } from "./verbs-b";

const UNIT_ORDER = [1, 2, 3, 4, 5, 6, 7] as const;
// Study order inside each unit (lessons not listed go last, in file order).
const STUDY_ORDER = [
  // Unit 1
  "present-simple",
  "present-continuous",
  "present-perfect",
  "present-perfect-continuous",
  "past-simple",
  "past-continuous",
  "past-perfect",
  "past-perfect-continuous",
  "used-to",
  "future-simple",
  "future-continuous",
  "future-perfect",
  "future-perfect-continuous",
  "tense-review",
  // Unit 2
  "parts-of-speech",
  "verb-be",
  "word-order",
  "questions-negatives",
  "question-tags",
  "sentence-types",
  "run-ons-fragments",
  "subject-verb-agreement",
  // Unit 4
  "modals",
  "passive",
  "conditionals",
  "gerund-infinitive",
  "purpose",
  "reported-speech",
  "phrasal-verbs",
  // Unit 5
  "adjectives-adverbs",
  "comparatives-superlatives",
  "too-enough-so-such",
  "relative-clauses",
  "prepositions",
  "linking-words",
  // Unit 7 (band 8+): most useful for Writing first, inversion last
  "nominalisation",
  "hedging",
  "noun-clauses",
  "participle-clauses",
  "modal-perfects",
  "conditional-alternatives",
  "wishes-regrets",
  "causative",
  "cleft-sentences",
  "inversion",
];

// Within a unit, lessons not in STUDY_ORDER keep this order.
const ALL: GrammarLesson[] = [
  ...presentLessons,
  ...pastLessons,
  ...futureLessons,
  ...sentenceLessons,
  ...nounLessons,
  ...verbLessonsA,
  ...verbLessonsB,
  ...connectingLessons,
  ...mechanicsLessons,
  ...coreLessons,
  ...basicsLessonsA,
  ...basicsLessonsB,
  ...advancedLessonsA,
  ...advancedLessonsB,
  ...advancedLessonsC,
];

/** Every lesson in study order: by unit, then STUDY_ORDER. */
export const GRAMMAR_LESSONS: GrammarLesson[] = UNIT_ORDER.flatMap((u) =>
  ALL.filter((l) => l.unit === u).sort((a, b) => {
    const ia = STUDY_ORDER.indexOf(a.slug);
    const ib = STUDY_ORDER.indexOf(b.slug);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  }),
);
export const LESSON_BY_SLUG = new Map(GRAMMAR_LESSONS.map((l) => [l.slug, l]));

/** What the browser gets: no answers or explanations until a question is checked. */
export type PublicExercise =
  | { kind: "choose"; prompt: string; options: string[] }
  | { kind: "gap" | "correct"; prompt: string }
  | { kind: "rewrite"; prompt: string; instruction: string }
  | { kind: "order"; words: string[] };

/** Deterministic shuffle so "put in order" never shows the answer order. */
function shuffled(words: string[], seed: number): string[] {
  const out = [...words];
  let s = seed || 1;
  for (let i = out.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  if (out.join(" ") === words.join(" ") && out.length > 1) out.push(out.shift()!);
  return out;
}

export function publicExercise(ex: GrammarExercise, index: number): PublicExercise {
  switch (ex.kind) {
    case "choose":
      return { kind: "choose", prompt: ex.prompt, options: ex.options };
    case "gap":
    case "correct":
      return { kind: ex.kind, prompt: ex.prompt };
    case "rewrite":
      return { kind: "rewrite", prompt: ex.prompt, instruction: ex.instruction };
    case "order": {
      // Reshuffle until the order shown is not itself an accepted answer.
      let words = ex.words;
      for (let k = 0; k < 20; k++) {
        words = shuffled(ex.words, index * 7919 + ex.words.length * 31 + k * 104729);
        if (!isCorrect(ex, words.join(" "))) break;
      }
      return { kind: "order", words };
    }
  }
}
