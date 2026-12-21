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

type Ref = { slug: string; index: number };

function validRefs(refs: unknown, max: number): refs is Ref[] {
  return (
    Array.isArray(refs) &&
    refs.length > 0 &&
    refs.length <= max &&
    refs.every(
      (r) =>
        r &&
        typeof r.slug === "string" &&
        Number.isInteger(r.index) &&
        Boolean(LESSON_BY_SLUG.get(r.slug)?.exercises[r.index]),
    )
  );
}

/** Saves a review of past mistakes; each result records which question it was. */
export async function saveGrammarReview(
  refs: Ref[],
  answers: string[],
  seconds: number,
): Promise<{ error: string } | { ok: true; score: number; total: number }> {
  const { userId } = await verifySession();
  if (
    !validRefs(refs, 30) ||
    !Array.isArray(answers) ||
    answers.length !== refs.length ||
    answers.some((a) => typeof a !== "string" || a.length > 500)
  )
    return { error: "Could not save this review." };

  const results = refs.map((r, i) => {
    const ex = LESSON_BY_SLUG.get(r.slug)!.exercises[r.index];
    return { answer: answers[i], correct: isCorrect(ex, answers[i]), slug: r.slug, index: r.index };
  });
  const score = results.filter((r) => r.correct).length;
  await db.insert(grammarAttempts).values({
    userId,
    lessonSlug: "review",
    score,
    total: results.length,
    seconds: Number.isInteger(seconds) && seconds >= 0 ? Math.min(seconds, 4 * 3600) : 0,
    results,
  });
  // No revalidatePath here: refreshing /grammar/review would swap the results
  // screen for the "nothing due" message. Grammar pages read fresh data per visit.
  return { ok: true, score, total: results.length };
}

export type PlacementResult = { slug: string; correct: boolean; answer: string; explain: string }[];

/** Marks the placement check. Nothing is saved: it only suggests where to start. */
export async function checkPlacement(refs: Ref[], answers: string[]): Promise<PlacementResult | { error: string }> {
  await verifySession();
  if (
    !validRefs(refs, 80) ||
    !Array.isArray(answers) ||
    answers.length !== refs.length ||
    answers.some((a) => typeof a !== "string" || a.length > 500)
  )
    return { error: "Could not mark the check." };
  return refs.map((r, i) => {
    const ex = LESSON_BY_SLUG.get(r.slug)!.exercises[r.index];
    return { slug: r.slug, correct: isCorrect(ex, answers[i]), answer: acceptedAnswers(ex)[0], explain: ex.explain };
  });
}

export type WritingCheck =
  | { error: string; needsKey?: boolean }
  | { ok: true; feedback: import("@/lib/ai").GrammarWritingFeedback };

/** Sends the learner's own sentences to their AI provider for a grammar check. */
export async function checkGrammarWriting(slug: string, text: string): Promise<WritingCheck> {
  const { userId } = await verifySession();
  const lesson = LESSON_BY_SLUG.get(slug);
  if (!lesson || typeof text !== "string") return { error: "Unknown lesson." };
  const clean = text.trim();
  if (clean.length < 10) return { error: "Write at least one full sentence first." };
  if (clean.length > 1200) return { error: "Keep it under 1,200 characters (about 3–5 sentences)." };

  const { getAiConfig } = await import("@/lib/ai-config");
  const { checkGrammarSentences, AiError } = await import("@/lib/ai");
  const cfg = await getAiConfig(userId);
  if (!cfg) return { error: "AI checking is off.", needsKey: true };
  try {
    const feedback = await checkGrammarSentences(cfg, { title: lesson.title, summary: lesson.summary, text: clean });
    return { ok: true, feedback };
  } catch (err) {
    return { error: err instanceof AiError ? err.message : "Couldn't check your sentences. Try again." };
  }
}
