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

/** Opens the next built-in drill of this skill that the user has not tried yet. */
export async function startNextDrill(skill: "reading" | "listening") {
  const user = await getCurrentUser();
  if (skill !== "reading" && skill !== "listening") return;
  const { eq, and } = await import("drizzle-orm");
  const { DRILL_BANK } = await import("@/lib/drills");
  const tried = await db
    .select({ key: exerciseAttempts.exerciseKey, id: exerciseAttempts.id })
    .from(exerciseAttempts)
    .where(and(eq(exerciseAttempts.userId, user.id), eq(exerciseAttempts.skill, skill)));
  const lastTry = new Map<string, number>();
  for (const t of tried) lastTry.set(t.key, Math.max(lastTry.get(t.key) ?? 0, t.id));
  const pool = DRILL_BANK.filter((e) => e.skill === skill);
  // First untried drill; when all are done, the one tried longest ago.
  const next =
    pool.find((e) => !lastTry.has(e.key)) ??
    [...pool].sort((a, b) => (lastTry.get(a.key) ?? 0) - (lastTry.get(b.key) ?? 0))[0];
  redirect(`/practice/${next.key}`);
}

export type GenerateState = { error?: string } | undefined;

/** Writes a brand-new drill on a fresh topic with the user's AI key and opens it. */
export async function generateDrill(_state: GenerateState, formData: FormData): Promise<GenerateState> {
  const user = await getCurrentUser();
  const skill = formData.get("skill");
  if (skill !== "reading" && skill !== "listening") return { error: "Pick Reading or Listening." };
  const { getAiConfig } = await import("@/lib/ai-config");
  const { generateExercise, AiError } = await import("@/lib/ai");
  const { DRILL_BANK } = await import("@/lib/drills");
  const { eq } = await import("drizzle-orm");
  const cfg = await getAiConfig(user.id);
  if (!cfg) return { error: "AI is off. Add a free Google Gemini key in Settings to generate new sets." };

  const mine = await db
    .select({ title: exercises.title })
    .from(exercises)
    .where(eq(exercises.userId, user.id));
  const avoid = [...mine.map((m) => m.title), ...DRILL_BANK.map((e) => e.title)].map((t) =>
    t.replace(/^(AI )?(Reading|Listening):\s*/i, ""),
  );

  let drill;
  try {
    drill = await generateExercise(cfg, { skill, testType: user.testType, avoid });
  } catch (err) {
    return { error: err instanceof AiError ? err.message : "Couldn't generate a set. Try again." };
  }
  const questions = drill.questions
    .map((q) => ({ ...q, answers: q.answers.map((a) => a.trim().toLowerCase()).filter(Boolean) }))
    .filter((q) => q.question.trim() && q.answers.length)
    .slice(0, 10);
  const passageOk = skill === "reading" ? drill.passage.trim().length > 200 : drill.transcript.trim().length > 100;
  if (questions.length < 4 || !passageOk) return { error: "The AI returned an incomplete set. Try again." };

  const label = skill === "reading" ? "Reading" : "Listening";
  const note = skill === "listening" ? " This is an AI-written drill with a synthetic voice, not an official IELTS recording." : "";
  const [row] = await db
    .insert(exercises)
    .values({
      userId: user.id,
      title: `AI ${label}: ${drill.title.trim().slice(0, 120)}`,
      skill,
      testType: user.testType,
      minutes: skill === "reading" ? 12 : 8,
      content: {
        passage: skill === "reading" ? `${drill.instructions.trim()}\n\n${drill.passage.trim()}` : `${drill.instructions.trim()}${note}`,
        transcript: skill === "listening" ? drill.transcript.trim() : undefined,
        questions,
      },
    })
    .returning({ id: exercises.id });
  revalidatePath("/practice");
  redirect(`/practice/custom-${row.id}`);
}
