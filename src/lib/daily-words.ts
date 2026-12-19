import "server-only";
import { and, asc, eq, lt, sql } from "drizzle-orm";
import { db } from "@/db";
import { dailyWordQuizzes, dailyWords, vocabulary } from "@/db/schema";
import { todayISO } from "@/lib/dates";
import { WORD_BANK, WORD_BY_KEY, type BankWord } from "@/lib/word-bank";

export const DAILY_WORD_OPTIONS = [10, 15, 20] as const;

export type DailyWord = BankWord & { status: "new" | "known" | "learning" };

/**
 * Returns today's word set, creating it on first visit of the day.
 * Words left untouched on earlier days come first, so missing a day loses
 * nothing; the rest is filled with the next unseen words from the bank.
 * Safe to call more than once.
 */
export async function ensureTodaySet(userId: number, size: number): Promise<DailyWord[]> {
  const today = todayISO();
  let rows = await todayRows(userId, today);
  if (rows.length > 0) return toWords(rows);

  // 1. Carry over words never answered on earlier days.
  const stale = await db
    .select({ id: dailyWords.id })
    .from(dailyWords)
    .where(and(eq(dailyWords.userId, userId), eq(dailyWords.status, "new"), lt(dailyWords.date, today)))
    .orderBy(asc(dailyWords.date), asc(dailyWords.position))
    .limit(size);
  for (const [i, s] of stale.entries()) {
    await db.update(dailyWords).set({ date: today, position: i }).where(eq(dailyWords.id, s.id));
  }

  // 2. Fill up with fresh words, skipping ones already given or already in the user's list.
  const need = size - stale.length;
  if (need > 0) {
    const [given, own] = await Promise.all([
      db.select({ key: dailyWords.wordKey }).from(dailyWords).where(eq(dailyWords.userId, userId)),
      db
        .select({ word: sql<string>`lower(${vocabulary.word})` })
        .from(vocabulary)
        .where(eq(vocabulary.userId, userId)),
    ]);
    const skip = new Set([...given.map((g) => g.key), ...own.map((o) => o.word)]);
    const fresh = WORD_BANK.filter((w) => !skip.has(w.key)).slice(0, need);
    if (fresh.length > 0) {
      await db
        .insert(dailyWords)
        .values(
          fresh.map((w, i) => ({
            userId,
            wordKey: w.key,
            date: today,
            position: stale.length + i,
          })),
        )
        .onConflictDoNothing();
    }
  }

  rows = await todayRows(userId, today);
  return toWords(rows);
}

function todayRows(userId: number, today: string) {
  return db
    .select({ wordKey: dailyWords.wordKey, status: dailyWords.status })
    .from(dailyWords)
    .where(and(eq(dailyWords.userId, userId), eq(dailyWords.date, today)))
    .orderBy(asc(dailyWords.position));
}

function toWords(rows: { wordKey: string; status: DailyWord["status"] }[]): DailyWord[] {
  return rows.flatMap((r) => {
    const w = WORD_BY_KEY.get(r.wordKey);
    return w ? [{ ...w, status: r.status }] : [];
  });
}

/** Today's progress without creating anything (for the dashboard). */
export async function dailyWordsToday(userId: number) {
  const today = todayISO();
  const [rows, quiz] = await Promise.all([
    todayRows(userId, today),
    db.query.dailyWordQuizzes.findFirst({
      where: and(eq(dailyWordQuizzes.userId, userId), eq(dailyWordQuizzes.date, today)),
    }),
  ]);
  return {
    started: rows.length > 0,
    answered: rows.filter((r) => r.status !== "new").length,
    total: rows.length,
    quiz: quiz ? { correct: quiz.correct, total: quiz.total } : null,
  };
}

/** Lifetime counts. */
export async function dailyWordStats(userId: number) {
  const rows = await db
    .select({ status: dailyWords.status, n: sql<number>`count(*)` })
    .from(dailyWords)
    .where(eq(dailyWords.userId, userId))
    .groupBy(dailyWords.status);
  const by = Object.fromEntries(rows.map((r) => [r.status, Number(r.n)]));
  return {
    learning: by.learning ?? 0,
    known: by.known ?? 0,
    bankSize: WORD_BANK.length,
  };
}
