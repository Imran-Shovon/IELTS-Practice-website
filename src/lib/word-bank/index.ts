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
  return [...interleave(BATCH_1, seen), ...interleave(BATCH_2, seen)];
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
