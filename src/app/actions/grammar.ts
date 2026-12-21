"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { grammarAttempts } from "@/db/schema";
import { verifySession } from "@/lib/dal";
import { LESSON_BY_SLUG } from "@/lib/grammar";
import { acceptedAnswers, isCorrect } from "@/lib/grammar/grade";

export type CheckResult = { correct: boolean; answer: string; explain: string };

/** Marks one answer and reveals the model answer and the reason. */
export async function checkGrammarAnswer(
  slug: string,
  index: number,
  answer: string,
): Promise<CheckResult | { error: string }> {
  await verifySession();
  const ex = LESSON_BY_SLUG.get(slug)?.exercises[index];
  if (!ex || typeof answer !== "string" || answer.length > 500) return { error: "Unknown question." };
  return { correct: isCorrect(ex, answer), answer: acceptedAnswers(ex)[0], explain: ex.explain };
}

/** Saves a finished practice; every answer is marked again on the server. */
export async function saveGrammarAttempt(
  slug: string,
  answers: string[],
  seconds: number,
): Promise<{ error: string } | { ok: true; score: number; total: number }> {
  const { userId } = await verifySession();
  const lesson = LESSON_BY_SLUG.get(slug);
  if (
    !lesson ||
    !Array.isArray(answers) ||
    answers.length !== lesson.exercises.length ||
    answers.some((a) => typeof a !== "string" || a.length > 500)
  )
    return { error: "Could not save this practice." };

  const results = lesson.exercises.map((ex, i) => ({ answer: answers[i], correct: isCorrect(ex, answers[i]) }));
  const score = results.filter((r) => r.correct).length;
  await db.insert(grammarAttempts).values({
    userId,
    lessonSlug: slug,
    score,
    total: results.length,
    seconds: Number.isInteger(seconds) && seconds >= 0 ? Math.min(seconds, 4 * 3600) : 0,
    results,
  });
  revalidatePath("/grammar");
  return { ok: true, score, total: results.length };
}
