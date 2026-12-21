import "server-only";
import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { grammarAttempts } from "@/db/schema";
import { GRAMMAR_LESSONS, LESSON_BY_SLUG } from ".";
import { MASTERY } from "./grade";

/** Review sessions are stored as attempts with this slug; each result names its question. */
export const REVIEW_SLUG = "review";
/** A missed question comes back for review this long after it was missed. */
const REVIEW_DELAY_MS = 20 * 3600 * 1000;
export const REVIEW_SESSION_SIZE = 15;

export type ReviewRef = { slug: string; index: number };

/**
 * Questions whose latest answer was wrong. They are due once a day has
 * passed since that answer, and leave the list when answered correctly.
 */
export async function grammarReviewState(userId: number, now = Date.now()) {
  const rows = await db
    .select({ slug: grammarAttempts.lessonSlug, results: grammarAttempts.results, at: grammarAttempts.createdAt })
    .from(grammarAttempts)
    .where(eq(grammarAttempts.userId, userId))
    .orderBy(asc(grammarAttempts.createdAt), asc(grammarAttempts.id));

  const best = new Map<string, number>();
  const latest = new Map<string, { ref: ReviewRef; correct: boolean; at: number }>();
  for (const row of rows) {
    const isReview = row.slug === REVIEW_SLUG;
    if (!isReview && row.results.length) {
      const pct = row.results.filter((r) => r.correct).length / row.results.length;
      best.set(row.slug, Math.max(best.get(row.slug) ?? 0, pct));
    }
    row.results.forEach((r, i) => {
      const slug = isReview ? r.slug : row.slug;
      const index = isReview ? r.index : i;
      if (!slug || typeof index !== "number" || !LESSON_BY_SLUG.get(slug)?.exercises[index]) return;
      const key = `${slug}#${index}`;
      latest.delete(key); // keep the map in order of the latest answer
      latest.set(key, { ref: { slug, index }, correct: r.correct, at: row.at.getTime() });
    });
  }

  const due: ReviewRef[] = [];
  let waiting = 0;
  for (const v of latest.values()) {
    if (v.correct) continue;
    if (now - v.at >= REVIEW_DELAY_MS) due.push(v.ref);
    else waiting++;
  }
  const mastered = GRAMMAR_LESSONS.filter((l) => (best.get(l.slug) ?? -1) >= MASTERY);
  const next = GRAMMAR_LESSONS.find((l) => (best.get(l.slug) ?? -1) < MASTERY);
  return {
    due,
    waiting,
    mastered: mastered.length,
    started: GRAMMAR_LESSONS.filter((l) => best.has(l.slug)).length,
    total: GRAMMAR_LESSONS.length,
    next: next ? { slug: next.slug, title: next.title, started: best.has(next.slug) } : null,
    reviewsDone: rows.filter((r) => r.slug === REVIEW_SLUG).length,
  };
}
