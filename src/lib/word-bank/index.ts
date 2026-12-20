import "server-only";
import type { WordTuple } from "./types";
import { argument } from "./argument";
import { cities } from "./cities";
import { culture } from "./culture";
import { education } from "./education";
import { environment } from "./environment";
import { government } from "./government";
import { health } from "./health";
import { media } from "./media";
import { science } from "./science";
import { society } from "./society";
import { technology } from "./technology";
import { trends } from "./trends";
import { work } from "./work";
import { argument2 } from "./argument2";
import { trends2 } from "./trends2";
import { environment2 } from "./environment2";
import { education2 } from "./education2";
import { technology2 } from "./technology2";
import { health2 } from "./health2";
import { work2 } from "./work2";
import { society2 } from "./society2";
import { government2 } from "./government2";
import { cities2 } from "./cities2";
import { media2 } from "./media2";
import { science2 } from "./science2";
import { culture2 } from "./culture2";
import { bn as bnA } from "./bn/batch1-a";
import { bn as bnB } from "./bn/batch1-b";
import { bn as bnC } from "./bn/batch1-c";
import { bn as bn_argument2 } from "./bn/argument2";
import { bn as bn_trends2 } from "./bn/trends2";
import { bn as bn_environment2 } from "./bn/environment2";
import { bn as bn_education2 } from "./bn/education2";
import { bn as bn_technology2 } from "./bn/technology2";
import { bn as bn_health2 } from "./bn/health2";
import { bn as bn_work2 } from "./bn/work2";
import { bn as bn_society2 } from "./bn/society2";
import { bn as bn_government2 } from "./bn/government2";
import { bn as bn_cities2 } from "./bn/cities2";
import { bn as bn_media2 } from "./bn/media2";
import { bn as bn_science2 } from "./bn/science2";
import { bn as bn_culture2 } from "./bn/culture2";
import { argument3 } from "./argument3";
import { bn as bn_argument3 } from "./bn/argument3";
import { trends3 } from "./trends3";
import { bn as bn_trends3 } from "./bn/trends3";
import { environment3 } from "./environment3";
import { bn as bn_environment3 } from "./bn/environment3";
import { education3 } from "./education3";
import { bn as bn_education3 } from "./bn/education3";
import { technology3 } from "./technology3";
import { bn as bn_technology3 } from "./bn/technology3";
import { health3 } from "./health3";
import { bn as bn_health3 } from "./bn/health3";
import { work3 } from "./work3";
import { bn as bn_work3 } from "./bn/work3";
import { society3 } from "./society3";
import { bn as bn_society3 } from "./bn/society3";
import { government3 } from "./government3";
import { bn as bn_government3 } from "./bn/government3";
import { cities3 } from "./cities3";
import { bn as bn_cities3 } from "./bn/cities3";
import { media3 } from "./media3";
import { bn as bn_media3 } from "./bn/media3";
import { science3 } from "./science3";
import { bn as bn_science3 } from "./bn/science3";
import { culture3 } from "./culture3";
import { bn as bn_culture3 } from "./bn/culture3";
import { food } from "./food";
import { bn as bn_food } from "./bn/food";
import { family } from "./family";
import { bn as bn_family } from "./bn/family";
import { speaking } from "./speaking";
import { bn as bn_speaking } from "./bn/speaking";

import { TOPIC_LABELS, type TopicKey } from "./topics";
export { TOPIC_LABELS, type TopicKey };

export type BankWord = {
  key: string;
  word: string;
  pos: WordTuple[1];
  meaning: string;
  example: string;
  collocations: string[];
  family: string[];
  synonyms: string[];
  topic: TopicKey;
  /** Short Bangla meaning, if available. */
  bn?: string;
};

const BANGLA: Record<string, string> = Object.assign(
  {},
  bnA,
  bnB,
  bnC,
  bn_argument2,
  bn_trends2,
  bn_environment2,
  bn_education2,
  bn_technology2,
  bn_health2,
  bn_work2,
  bn_society2,
  bn_government2,
  bn_cities2,
  bn_media2,
  bn_science2,
  bn_culture2,
  bn_argument3,
  bn_trends3,
  bn_environment3,
  bn_education3,
  bn_technology3,
  bn_health3,
  bn_work3,
  bn_society3,
  bn_government3,
  bn_cities3,
  bn_media3,
  bn_science3,
  bn_culture3,
  bn_food,
  bn_family,
  bn_speaking,
);

// Order matters: topics are interleaved in this order, so every day mixes them.
// The core set (batch 1) is handed out before the second set.
const BATCH_2: [TopicKey, WordTuple[]][] = [
  ["argument", argument2],
  ["trends", trends2],
  ["environment", environment2],
  ["education", education2],
  ["technology", technology2],
  ["health", health2],
  ["work", work2],
  ["society", society2],
  ["government", government2],
  ["cities", cities2],
  ["media", media2],
  ["science", science2],
  ["culture", culture2],
];
// Batch 3 and the newer topics are mixed in with batch 2, so they arrive before the exam.
const BATCH_3: [TopicKey, WordTuple[]][] = [
  ["argument", argument3],
  ["trends", trends3],
  ["environment", environment3],
  ["education", education3],
  ["technology", technology3],
  ["health", health3],
  ["work", work3],
  ["society", society3],
  ["government", government3],
  ["cities", cities3],
  ["media", media3],
  ["science", science3],
  ["culture", culture3],
  ["food", food],
  ["family", family],
  ["speaking", speaking],
];
const BATCH_1: [TopicKey, WordTuple[]][] = [
  ["argument", argument],
  ["trends", trends],
  ["environment", environment],
  ["education", education],
  ["technology", technology],
  ["health", health],
  ["work", work],
  ["society", society],
  ["government", government],
  ["cities", cities],
  ["media", media],
  ["science", science],
  ["culture", culture],
];

const list = (s: string) =>
  s
    .split(";")
    .map((x) => x.trim())
    .filter(Boolean);

function build(): BankWord[] {
  const seen = new Set<string>();
  return [...interleave(BATCH_1, seen), ...interleave([...BATCH_2, ...BATCH_3], seen)];
}

function interleave(sources: [TopicKey, WordTuple[]][], seen: Set<string>): BankWord[] {
  const perTopic = sources.map(([topic, tuples]) =>
    tuples.flatMap(([word, pos, meaning, example, collocations, family, synonyms]) => {
      const key = word.trim().toLowerCase();
      if (!key || seen.has(key)) return [];
      seen.add(key);
      return [
        {
          key,
          word: word.trim(),
          pos,
          meaning: meaning.trim(),
          example: example.trim(),
          collocations: list(collocations),
          family: list(family),
          synonyms: list(synonyms),
          topic,
          bn: BANGLA[key],
        } satisfies BankWord,
      ];
    }),
  );
  // Round-robin across topics.
  const out: BankWord[] = [];
  const longest = Math.max(...perTopic.map((l) => l.length));
  for (let i = 0; i < longest; i++) for (const l of perTopic) if (l[i]) out.push(l[i]);
  return out;
}

/** Every word in the bank, in the order they are handed out. */
export const WORD_BANK: BankWord[] = build();
export const WORD_BY_KEY = new Map(WORD_BANK.map((w) => [w.key, w]));
