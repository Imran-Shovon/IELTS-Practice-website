"use server";

import { revalidatePath } from "next/cache";
import { and, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { dailyWordQuizzes, dailyWords, studySessions, vocabulary } from "@/db/schema";
import { verifySession } from "@/lib/dal";
import { addDays, todayISO } from "@/lib/dates";
import { TOPIC_LABELS, WORD_BY_KEY } from "@/lib/word-bank";

/**
 * Records the choice for one of today's words. "learning" also puts the word
 * into the user's vocabulary list, due for its first review tomorrow.
 */
export async function markDailyWord(wordKey: string, status: "known" | "learning") {
  const { userId } = await verifySession();
  if (status !== "known" && status !== "learning") return { error: "Bad choice." };
  const bank = WORD_BY_KEY.get(wordKey);
  if (!bank) return { error: "Unknown word." };

  const row = await db.query.dailyWords.findFirst({
    where: and(eq(dailyWords.userId, userId), eq(dailyWords.wordKey, wordKey), eq(dailyWords.date, todayISO())),
  });
  if (!row) return { error: "That word is not in today's set." };

  await db.update(dailyWords).set({ status }).where(eq(dailyWords.id, row.id));

  const sameWord = and(eq(vocabulary.userId, userId), sql`lower(${vocabulary.word}) = ${bank.key}`);
  if (status === "learning") {
    const existing = await db.query.vocabulary.findFirst({ where: sameWord, columns: { id: true } });
    if (!existing) {
      await db.insert(vocabulary).values({
        userId,
        word: bank.word,
        meaning: `(${bank.pos}) ${bank.meaning}${bank.bn ? ` — ${bank.bn}` : ""}`,
        example: bank.example,
        topic: TOPIC_LABELS[bank.topic].toLowerCase(),
        nextReviewAt: addDays(todayISO(), 1),
      });
    }
  } else if (row.status === "learning") {
    // Changed their mind: take it back out, but only if it was never reviewed.
    await db.delete(vocabulary).where(and(sameWord, eq(vocabulary.repetitions, 0)));
  }

  revalidatePath("/vocabulary");
  revalidatePath("/");
  return { ok: true };
}

/** Saves today's quiz score (latest attempt wins) and logs the study time once a day. */
export async function saveDailyQuiz(correct: number, total: number, seconds: number) {
  const { userId } = await verifySession();
  const ints = [correct, total, seconds].every((n) => Number.isInteger(n) && n >= 0);
  if (!ints || total < 1 || total > 50 || correct > total) return { error: "Bad score." };
  const today = todayISO();

  const previous = await db.query.dailyWordQuizzes.findFirst({
    where: and(eq(dailyWordQuizzes.userId, userId), eq(dailyWordQuizzes.date, today)),
    columns: { id: true },
  });
  if (previous) {
    await db.update(dailyWordQuizzes).set({ correct, total }).where(eq(dailyWordQuizzes.id, previous.id));
  } else {
    await db.insert(dailyWordQuizzes).values({ userId, date: today, correct, total });
    const minutes = Math.min(60, Math.max(5, Math.round(seconds / 60)));
    await db.insert(studySessions).values({
      userId,
      date: today,
      skill: "vocabulary",
      minutes,
      material: "Daily words",
      notes: `Quiz ${correct}/${total}`,
    });
  }

  revalidatePath("/vocabulary");
  revalidatePath("/");
  return { ok: true };
}
