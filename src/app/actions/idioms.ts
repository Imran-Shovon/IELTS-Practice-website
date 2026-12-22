"use server";

import { revalidatePath } from "next/cache";
import { and, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { studySessions, vocabulary } from "@/db/schema";
import { verifySession } from "@/lib/dal";
import { addDays, todayISO } from "@/lib/dates";
import { IDIOM_BY_KEY } from "@/lib/idioms";

/** Adds an idiom to the Vocabulary flashcards (first review tomorrow), or takes it out. */
export async function setIdiomFlashcard(key: string, add: boolean): Promise<{ error: string } | { ok: true }> {
  const { userId } = await verifySession();
  const idiom = typeof key === "string" ? IDIOM_BY_KEY.get(key) : undefined;
  if (!idiom) return { error: "Unknown idiom." };

  const same = and(eq(vocabulary.userId, userId), sql`lower(${vocabulary.word}) = ${idiom.key}`);
  const existing = await db.query.vocabulary.findFirst({ where: same, columns: { id: true } });
  if (add && !existing) {
    await db.insert(vocabulary).values({
      userId,
      word: idiom.phrase,
      meaning: `(idiom${idiom.use === "speaking" ? ", Speaking only" : ""}) ${idiom.meaning} — ${idiom.bn}`,
      example: idiom.example,
      topic: "idioms",
      nextReviewAt: addDays(todayISO(), 1),
    });
  } else if (!add && existing) {
    await db.delete(vocabulary).where(same);
  }
  revalidatePath("/idioms");
  revalidatePath("/vocabulary");
  return { ok: true };
}

/** Logs a finished idioms quiz as vocabulary study (if it took at least a minute). */
export async function logIdiomQuiz(correct: number, total: number, seconds: number) {
  const { userId } = await verifySession();
  const ints = [correct, total, seconds].every((n) => Number.isInteger(n) && n >= 0);
  if (!ints || total < 1 || total > 50 || correct > total) return { error: "Bad score." };
  if (seconds < 60) return { ok: true };
  await db.insert(studySessions).values({
    userId,
    date: todayISO(),
    skill: "vocabulary",
    minutes: Math.min(60, Math.round(seconds / 60)),
    material: "Idioms quiz",
    notes: `${correct}/${total}`,
  });
  return { ok: true };
}
