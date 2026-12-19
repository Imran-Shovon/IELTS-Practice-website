"use server";
import { z } from "zod";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import {
  exerciseAttempts,
  exercises,
  mistakes,
  practiceTests,
  studySessions,
} from "@/db/schema";
import { getCurrentUser } from "@/lib/dal";
import { getExercise } from "@/lib/exercises";
import { gradeAnswers } from "@/lib/practice";
import { todayISO } from "@/lib/dates";
import { rawToBand } from "@/lib/band";
import type { FormState } from "./study-log";

const ExerciseSchema = z.object({
  title: z.string().trim().min(3).max(150),
  skill: z.enum(["reading", "listening"]),
  testType: z.enum(["academic", "general"]),
  minutes: z.coerce.number().int().min(1).max(90),
  passage: z.string().trim().min(10).max(50000),
  audioUrl: z.union([
    z.literal(""),
    z.url().refine((v) => v.startsWith("https://"), "Use an HTTPS audio URL"),
  ]),
  questions: z.string().trim().min(5).max(40000),
});
export async function createExercise(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await getCurrentUser();
  const parsed = ExerciseSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success)
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors };
  const { questions: raw, passage, audioUrl, ...data } = parsed.data;
  const questions = raw
    .split(/\r?\n/)
    .filter((line) => line.trim())
    .map((line) => {
      const [question, answers, explanation, type] = line
        .split("|")
        .map((v) => v.trim());
      return {
        question,
        answers: (answers || "")
          .split("/")
          .map((v) => v.trim())
          .filter(Boolean),
        explanation: explanation || "Check your source answer key.",
        type: type || "Short answer",
      };
    });
  if (
    questions.length > 40 ||
    questions.some((q) => !q.question || !q.answers.length)
  )
    return {
      error:
        "Use 1–40 lines, each with a question | answer | explanation. Separate accepted answers with /.",
    };
  const [row] = await db
    .insert(exercises)
    .values({
      ...data,
      userId: user.id,
      content: { passage, audioUrl: audioUrl || undefined, questions },
    })
    .returning({ id: exercises.id });
  revalidatePath("/practice");
  redirect(`/practice/custom-${row.id}`);
}
export async function submitExercise(
  key: string,
  answers: string[],
  seconds: number,
) {
  const user = await getCurrentUser();
  const parsed = z
    .object({
      key: z.string().max(100),
      answers: z.array(z.string().max(500)).max(40),
      seconds: z.number().int().min(0).max(10800),
    })
    .safeParse({ key, answers, seconds });
  if (!parsed.success) return { error: "Check your answers and try again." };
  const exercise = await getExercise(key, user.id);
  if (!exercise) return { error: "Exercise not found." };
  const results = gradeAnswers(exercise.content, answers);
  const score = results.filter((r) => r.correct).length;
  const [attempt] = await db.transaction(async (tx) => {
    const rows = await tx
      .insert(exerciseAttempts)
      .values({
        userId: user.id,
        exerciseKey: key,
        title: exercise.title,
        skill: exercise.skill,
        testType: exercise.testType,
        score,
        total: results.length,
        seconds,
        results,
      })
      .returning({ id: exerciseAttempts.id });
    if (seconds >= 30)
      await tx.insert(studySessions).values({
        userId: user.id,
        date: todayISO(),
        skill: exercise.skill,
        minutes: Math.max(1, Math.round(seconds / 60)),
        material: exercise.title,
      });
    if (results.length === 40)
      await tx.insert(practiceTests).values({
        userId: user.id,
        date: todayISO(),
        skill: exercise.skill,
        rawScore: score,
        total: 40,
        band: rawToBand(exercise.skill, score, exercise.testType),
        testType: exercise.testType,
        source: exercise.title,
        scope: "full",
      });
    return rows;
  });
  revalidatePath("/", "layout");
  return { id: attempt.id };
}
export async function saveAttemptMistake(attemptId: number, index: number) {
  const user = await getCurrentUser();
  const { and, eq } = await import("drizzle-orm");
  const attempt = await db.query.exerciseAttempts.findFirst({
    where: and(
      eq(exerciseAttempts.id, attemptId),
      eq(exerciseAttempts.userId, user.id),
    ),
  });
  const item =
    Number.isInteger(index) && index >= 0 ? attempt?.results[index] : undefined;
  if (!attempt || !item || item.correct) return { error: "Answer not found." };
  const question = `${attempt.title}: ${item.question}`;
  const existing = await db.query.mistakes.findFirst({
    where: and(eq(mistakes.userId, user.id), eq(mistakes.question, question)),
  });
  if (!existing)
    await db.insert(mistakes).values({
      userId: user.id,
      date: todayISO(),
      skill: attempt.skill,
      questionType: item.type,
      question,
      yourAnswer: item.answer || "(blank)",
      correctAnswer: item.answers.join(" / "),
      description: item.explanation,
      nextReviewAt: todayISO(),
    });
  revalidatePath("/", "layout");
  return { ok: true };
}
