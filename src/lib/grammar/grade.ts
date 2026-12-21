import type { GrammarExercise } from "./types";

/**
 * Comparison key for an answer: case, spacing, curly apostrophes, dashes and
 * punctuation (except apostrophes and hyphens) do not matter.
 */
export function answerKey(value: string): string {
  return value
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[–—]/g, "-")
    .replace(/[.,!?;:"“”()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Exact key: only spacing and quote/apostrophe styles are normalised. */
export function exactKey(value: string): string {
  return value
    .normalize("NFKC")
    .replace(/[’‘`]/g, "'")
    .replace(/[“”]/g, "\"")
    .replace(/\s+/g, " ")
    .replace(/\s+([.,!?;:])/g, "$1")
    .trim();
}

export function acceptedAnswers(ex: GrammarExercise): string[] {
  return ex.kind === "choose" ? [ex.options[ex.answer]] : ex.answers;
}

export function isCorrect(ex: GrammarExercise, answer: string): boolean {
  if (ex.kind === "choose") return answer === String(ex.answer);
  const keyOf = ex.exact ? exactKey : answerKey;
  const key = keyOf(answer);
  return key !== "" && ex.answers.some((a) => keyOf(a) === key);
}

export const MASTERY = 0.8;
