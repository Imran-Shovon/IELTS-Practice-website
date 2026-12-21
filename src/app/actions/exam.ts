"use server";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import {
  examSessions,
  exerciseAttempts,
  practiceTests,
  studySessions,
  writingEntries,
} from "@/db/schema";
import { getCurrentUser } from "@/lib/dal";
import { getExercise } from "@/lib/exercises";
import { gradeAnswers } from "@/lib/practice";
import { rawToBand } from "@/lib/band";
import { todayISO } from "@/lib/dates";
import { countWords } from "@/lib/skills";
import { EXAM_PHASES } from "@/lib/exam";
import { getMockExam, mockExamId } from "@/lib/mock-exams";
import type { FormState } from "./study-log";
export async function startExam(
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  const user = await getCurrentUser();
  const parsed = z.coerce.number().int().min(1).max(40).safeParse(data.get("mockId"));
  if (!parsed.success)
    return { error: "Choose a mock test from 1 to 40." };
  const mock = getMockExam(parsed.data, user.testType)!;
  const [exam] = await db
    .insert(examSessions)
    .values({
      userId: user.id, testType: user.testType, stage: -1,
      listeningKey: mock.listeningKey, readingKey: mock.readingKey,
      task1Prompt: mock.task1Prompt, task2Prompt: mock.task2Prompt,
    })
    .returning({ id: examSessions.id });
  revalidatePath("/exam");
  redirect(`/exam/${exam.id}`);
}

export async function beginExamSection(
  id: number,
  stage: number,
): Promise<FormState> {
  const user = await getCurrentUser();
  if (!Number.isInteger(id) || id < 1 || !Number.isInteger(stage) || stage < 0 || stage > 2)
    return { error: "Choose a valid section." };
  const exam = await db.query.examSessions.findFirst({
    where: and(eq(examSessions.id, id), eq(examSessions.userId, user.id)),
  });
  if (!exam || !mockExamId(exam.listeningKey)) return { error: "Mock test not found." };
  const finished = [exam.listeningAttemptId, exam.readingAttemptId, exam.task1EntryId];
  if (exam.completed || finished[stage]) return { error: "This section has already been submitted." };
  if (exam.stage === stage) redirect(`/exam/${id}`);
  if (exam.stage !== -1) return { error: "Finish your active section before starting another one." };
  const claimed = await db.update(examSessions)
    .set({ stage, phaseStartedAt: new Date() })
    .where(and(eq(examSessions.id, id), eq(examSessions.userId, user.id), eq(examSessions.stage, -1)))
    .returning({ id: examSessions.id });
  if (!claimed.length) return { error: "A section was already started. Reload to continue." };
  revalidatePath("/exam");
  redirect(`/exam/${id}`);
}
export async function advanceExam(
  id: number,
  stage: number,
  input: { answers: string[]; task1: string; task2: string },
) {
  const user = await getCurrentUser();
  const parsed = z
    .object({
      id: z.number().int().positive(),
      stage: z.number().int().min(0).max(2),
      input: z.object({
        answers: z.array(z.string().max(500)).max(40),
        task1: z.string().max(20000),
        task2: z.string().max(20000),
      }),
    })
    .safeParse({ id, stage, input });
  if (!parsed.success)
    return { error: "Your answers exceed the allowed length." };
  const exam = await db.query.examSessions.findFirst({
    where: and(eq(examSessions.id, id), eq(examSessions.userId, user.id)),
  });
  if (!exam || exam.completed || exam.stage !== stage)
    return { error: "This section was already submitted. Reload to continue." };
  const seconds = Math.min(
    EXAM_PHASES[stage].seconds,
    Math.max(
      0,
      Math.floor((Date.now() - exam.phaseStartedAt.getTime()) / 1000),
    ),
  );
  const exercise =
    stage < 2
      ? await getExercise(
          stage === 0 ? exam.listeningKey : exam.readingKey,
          user.id,
        )
      : null;
  if (stage < 2 && !exercise)
    return { error: "Source material could not be found." };
  const catalogExam = mockExamId(exam.listeningKey) !== null;
  const completed = catalogExam
    ? Boolean((stage === 0 || exam.listeningAttemptId) &&
        (stage === 1 || exam.readingAttemptId) && (stage === 2 || exam.task1EntryId))
    : stage === 2;
  await db.transaction(async (tx) => {
    const claimed = await tx
      .update(examSessions)
      .set({
        stage: catalogExam ? -1 : stage + 1,
        phaseStartedAt: new Date(),
        completed,
      })
      .where(
        and(
          eq(examSessions.id, id),
          eq(examSessions.userId, user.id),
          eq(examSessions.stage, stage),
        ),
      )
      .returning({ id: examSessions.id });
    if (!claimed.length) throw new Error("Section already submitted");
    if (exercise) {
      const results = gradeAnswers(exercise.content, input.answers);
      const score = results.filter((r) => r.correct).length;
      const [attempt] = await tx
        .insert(exerciseAttempts)
        .values({
          userId: user.id,
          exerciseKey: exercise.key,
          title: `Mock #${id}: ${exercise.title}`,
          skill: exercise.skill,
          testType: exam.testType,
          score,
          total: 40,
          seconds,
          results,
        })
        .returning({ id: exerciseAttempts.id });
      await tx
        .update(examSessions)
        .set(
          stage === 0
            ? { listeningAttemptId: attempt.id }
            : { readingAttemptId: attempt.id },
        )
        .where(eq(examSessions.id, id));
      await tx
        .insert(practiceTests)
        .values({
          userId: user.id,
          date: todayISO(),
          skill: exercise.skill,
          rawScore: score,
          total: 40,
          band: rawToBand(exercise.skill, score, exam.testType),
          testType: exam.testType,
          source: `Full mock #${id}`,
          scope: "full",
        });
    } else {
      const entries = await tx
        .insert(writingEntries)
        .values([
          {
            userId: user.id,
            date: todayISO(),
            testType: exam.testType,
            taskType: "task1",
            prompt: exam.task1Prompt,
            essay: input.task1,
            wordCount: countWords(input.task1),
          },
          {
            userId: user.id,
            date: todayISO(),
            testType: exam.testType,
            taskType: "task2",
            prompt: exam.task2Prompt,
            essay: input.task2,
            wordCount: countWords(input.task2),
          },
        ])
        .returning({ id: writingEntries.id });
      await tx
        .update(examSessions)
        .set({ task1EntryId: entries[0].id, task2EntryId: entries[1].id })
        .where(eq(examSessions.id, id));
    }
    if (seconds >= 30)
      await tx
        .insert(studySessions)
        .values({
          userId: user.id,
          date: todayISO(),
          skill:
            stage === 0 ? "listening" : stage === 1 ? "reading" : "writing",
          minutes: Math.max(1, Math.round(seconds / 60)),
          material: `Full mock #${id}: ${EXAM_PHASES[stage].title}`,
        });
  });
  revalidatePath("/", "layout");
  return { ok: true };
}
