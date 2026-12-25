import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { translateProgress } from "@/db/schema";
import { environmentCities, society } from "./advanced-a";
import { speaking, writing } from "./advanced-b";
import { dailyLife, familyHome } from "./basic-a";
import { foodShopping, travelPlaces } from "./basic-b";
import { study, workMoney } from "./intermediate-a";
import { healthSport, technology } from "./intermediate-b";
import { sentenceKeys } from "./check";
import { TRANSLATE_TOPICS, type TranslateItem, type TranslateProgress, type TranslateTopic } from "./types";

export { TRANSLATE_TOPICS };
export type { TranslateTopic };

/** A sentence as the practice screen gets it. `id` stays the same when the list is reordered. */
export type TranslateEntry = TranslateItem & { id: string; topic: TranslateTopic; n: number };

const SOURCES: [TranslateTopic, TranslateItem[]][] = [
  ["daily-life", dailyLife],
  ["family-home", familyHome],
  ["food-shopping", foodShopping],
  ["travel-places", travelPlaces],
  ["study", study],
  ["work-money", workMoney],
  ["health-sport", healthSport],
  ["technology", technology],
  ["environment-cities", environmentCities],
  ["society", society],
  ["speaking", speaking],
  ["writing", writing],
];

/** Short stable id from the Bangla text. */
function hash(text: string): string {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

export const TOPIC_ORDER: TranslateTopic[] = SOURCES.map(([t]) => t);

/** Drops answers the checker already treats as the same (e.g. "5" and "five", US spelling). */
function distinct(answers: string[]): string[] {
  const seen = new Set<string>();
  return answers.filter((a) => {
    const key = sentenceKeys(a)[0];
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export const TRANSLATE_ITEMS: TranslateEntry[] = SOURCES.flatMap(([topic, list]) =>
  list.map((item, i) => ({ ...item, en: distinct(item.en), id: `${topic}:${hash(item.bn)}`, topic, n: i + 1 })),
);

export const itemsForTopic = (topic: TranslateTopic) => TRANSLATE_ITEMS.filter((i) => i.topic === topic);

export const isTopic = (value: string): value is TranslateTopic => value in TRANSLATE_TOPICS;

export const TRANSLATE_IDS = new Set(TRANSLATE_ITEMS.map((i) => i.id));

/** The user's saved result for each sentence they have tried. */
export async function getTranslateProgress(userId: number): Promise<TranslateProgress> {
  const rows = await db
    .select({ itemId: translateProgress.itemId, status: translateProgress.status })
    .from(translateProgress)
    .where(eq(translateProgress.userId, userId));
  // Ids of sentences that were later edited or removed are ignored.
  return Object.fromEntries(rows.filter((r) => TRANSLATE_IDS.has(r.itemId)).map((r) => [r.itemId, r.status]));
}
