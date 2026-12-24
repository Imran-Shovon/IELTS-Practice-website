/**
 * Grammar lessons. Answers are marked after normalising case, spaces, curly
 * apostrophes and final punctuation, so list every acceptable variant
 * (contractions and full forms, e.g. "has not" and "hasn't").
 */
type Base = {
  /**
   * Exact marking: punctuation and capital letters count (spacing and curly
   * quotes still do not). Use only in punctuation / capital-letter lessons.
   */
  exact?: boolean;
};

export type GrammarExercise = Base & (
  /** Choose the correct form. `answer` is the index of the right option. */
  | { kind: "choose"; prompt: string; options: string[]; answer: number; explain: string }
  /** Fill the gap. `prompt` contains "___" once, often with a base-verb hint, e.g. "She ___ (live) here since 2019." */
  | { kind: "gap"; prompt: string; answers: string[]; explain: string }
  /** Find and correct the mistake. `prompt` is a wrong sentence; `answers` are full corrected sentences. */
  | { kind: "correct"; prompt: string; answers: string[]; explain: string }
  /** Rewrite the sentence following `instruction`; `answers` are full sentences. */
  | { kind: "rewrite"; prompt: string; instruction: string; answers: string[]; explain: string }
  /** Put the words in order. `words` are shown shuffled; `answers` are full sentences. */
  | { kind: "order"; words: string[]; answers: string[]; explain: string }
);

export type GrammarLesson = {
  /** URL slug, e.g. "present-perfect". */
  slug: string;
  unit: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  title: string;
  /** One line shown on the lesson list. */
  summary: string;
  /** When to use it: 3–5 short points. */
  uses: string[];
  /** Form table rows, e.g. { label: "Positive", pattern: "I/you/we/they + have + past participle", example: "I have finished." } */
  form: { label: string; pattern: string; example: string }[];
  /** Optional timeline hint, e.g. "past ──●────── now" with a caption. */
  timeline?: { picture: string; caption: string };
  /** Short Bangla explanation (Bangla script; English grammar words in brackets are fine). */
  bn: string;
  /** 5 natural example sentences. */
  examples: string[];
  /** Mistakes Bangla speakers often make. */
  mistakes: { wrong: string; right: string; why: string }[];
  /** Signal words, e.g. ["since", "for", "already", "yet"]. */
  signals?: string[];
  /** Where this grammar earns marks in IELTS (Writing Task 1/2, Speaking). */
  ieltsTip: string;
  /** 12 exercises, mixing all five kinds. */
  exercises: GrammarExercise[];
};
