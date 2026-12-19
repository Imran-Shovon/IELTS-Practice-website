"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import {
  practiceTests,
  studySessions,
  users,
  writingEntries,
} from "@/db/schema";
import { verifySession } from "@/lib/dal";
import { todayISO } from "@/lib/dates";
import { countWords } from "@/lib/skills";
import { AiError, evaluateWriting, type WritingFeedback } from "@/lib/ai";
import { getAiConfig } from "@/lib/ai-config";
import type { FormState } from "./study-log";
import { validImageData } from "@/lib/uploads";

const roundBand = (b: number) =>
  Math.min(9, Math.max(0, Math.round(b * 2) / 2));

const WritingSchema = z.object({
  taskType: z.enum(["task1", "task2"]),
  revisionOf: z.coerce.number().int().min(0).optional(),
  visualId: z.string().max(80).optional(),
  visualImage: z
    .string()
    .refine(
      (v) => !v || validImageData(v),
      "Upload a PNG, JPEG or WebP under 700 KB",
    )
    .optional(),
  prompt: z.string().trim().min(10, "Add the question / prompt").max(5000),
  essay: z
    .string()
    .trim()
    .max(20000)
    .refine(
      (v) => countWords(v) >= 20,
      "Write at least 20 words before submitting",
    ),
  timeTakenSeconds: z.coerce
    .number()
    .int()
    .min(0)
    .max(6 * 3600)
    .optional(),
});

export async function submitWriting(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  const { userId } = await verifySession();
  const parsed = WritingSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success)
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors };
  let { taskType, prompt, visualId, visualImage } = parsed.data;
  const { essay, timeTakenSeconds, revisionOf } = parsed.data;
  const owner = await db.query.users.findFirst({
    where: eq(users.id, userId),
    columns: { testType: true },
  });
  let testType = owner?.testType ?? "academic";
  if (revisionOf) {
    const parent = await db.query.writingEntries.findFirst({
      where: and(
        eq(writingEntries.id, revisionOf),
        eq(writingEntries.userId, userId),
      ),
    });
    if (!parent) return { error: "Original essay not found." };
    taskType = parent.taskType;
    prompt = parent.prompt;
    testType = parent.testType;
    visualId = parent.visualId ?? undefined;
    visualImage = parent.visualImage ?? undefined;
  }
  const date = todayISO();

  const [entry] = await db
    .insert(writingEntries)
    .values({
      userId,
      date,
      taskType,
      testType,
      revisionOf: revisionOf || null,
      visualId: visualId || null,
      visualImage: visualImage || null,
      prompt,
      essay,
      wordCount: countWords(essay),
      timeTakenSeconds: timeTakenSeconds || null,
    })
    .returning({ id: writingEntries.id });

  // Count the practice in the study log automatically.
  if (timeTakenSeconds && timeTakenSeconds >= 60) {
    await db.insert(studySessions).values({
      userId,
      date,
      skill: "writing",
      minutes: Math.round(timeTakenSeconds / 60),
      material: `Writing ${taskType === "task1" ? "Task 1" : "Task 2"} practice`,
    });
  }

  revalidatePath("/", "layout");
  return { ok: true, savedId: entry.id };
}

export async function requestWritingFeedback(
  id: number,
): Promise<{ ok: true } | { error: string }> {
  const { userId } = await verifySession();
  const ai = await getAiConfig(userId);
  if (!ai) return { error: "AI feedback is off. Add an API key in Settings." };

  const entry = await db.query.writingEntries.findFirst({
    where: and(eq(writingEntries.id, id), eq(writingEntries.userId, userId)),
  });
  if (!entry) return { error: "Essay not found." };
  if (entry.aiFeedback) return { ok: true };

  const user = await db.query.users.findFirst({
    where: eq(users.id, userId),
    columns: { targetBand: true },
  });

  try {
    const feedback: WritingFeedback = await evaluateWriting(ai, {
      taskType: entry.taskType,
      testType: entry.testType,
      image: entry.visualImage,
      prompt: entry.prompt,
      essay: entry.essay,
      wordCount: entry.wordCount,
      minutes: entry.timeTakenSeconds
        ? Math.round(entry.timeTakenSeconds / 60)
        : null,
      targetBand: user?.targetBand ?? 7,
    });
    await db
      .update(writingEntries)
      .set({ aiBand: roundBand(feedback.overallBand), aiFeedback: feedback })
      .where(eq(writingEntries.id, id));
  } catch (err) {
    if (err instanceof AiError) return { error: err.message };
    console.error("Writing feedback failed", err);
    return { error: "Something went wrong while getting feedback." };
  }

  revalidatePath(`/writing/${id}`);
  revalidatePath("/writing");
  return { ok: true };
}

/** Copies the AI band into Practice Tests so it shows on the dashboard. */
export async function addWritingBandToTests(id: number) {
  const { userId } = await verifySession();
  const entry = await db.query.writingEntries.findFirst({
    where: and(eq(writingEntries.id, id), eq(writingEntries.userId, userId)),
  });
  if (!entry?.aiBand) return;
  const source = `Writing practice #${id} (${entry.taskType === "task1" ? "Task 1" : "Task 2"}, AI-graded)`;
  const exists = await db.query.practiceTests.findFirst({
    where: and(
      eq(practiceTests.userId, userId),
      eq(practiceTests.source, source),
    ),
    columns: { id: true },
  });
  if (!exists) {
    await db.insert(practiceTests).values({
      userId,
      date: entry.date,
      skill: "writing",
      scope: "exercise",
      assessment: "ai_partial",
      band: entry.aiBand,
      testType: entry.testType,
      source,
    });
  }
  revalidatePath("/", "layout");
}

export async function deleteWriting(id: number) {
  const { userId } = await verifySession();
  await db
    .delete(writingEntries)
    .where(and(eq(writingEntries.id, id), eq(writingEntries.userId, userId)));
  revalidatePath("/writing");
  redirect("/writing");
}
