/**
 * One word-bank entry, kept compact:
 * [word, part of speech, meaning, example, collocations, word family, synonyms]
 * The last three are "; "-separated lists (may be empty strings).
 */
export type WordTuple = [
  word: string,
  pos: "noun" | "verb" | "adjective" | "adverb" | "phrase",
  meaning: string,
  example: string,
  collocations: string,
  family: string,
  synonyms: string,
];
