"use server";

import { revalidatePath } from "next/cache";
import { and, eq, not } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { SKILLS, mistakes } from "@/db/schema";
import { verifySession } from "@/lib/dal";
import type { FormState } from "./study-log";
import { addDays, todayISO } from "@/lib/dates";
import { mistakeReviewInterval } from "@/lib/srs";

const MistakeSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a date"),
  skill: z.enum(SKILLS),
  questionType: z
    .string()
    .trim()
    .min(1, "Pick or type a question type")
    .max(80),
  description: z.string().trim().min(3, "Describe the mistake").max(1000),
  question: z.string().trim().max(3000).optional(),
  yourAnswer: z.string().trim().max(3000).optional(),
  correctAnswer: z.string().trim().max(3000).optional(),
});

export async function addMistake(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  const { userId } = await verifySession();
  const raw = Object.fromEntries(formData);
  // "Other…" option lets the user type their own question type.
  if (raw.questionType === "__other") raw.questionType = raw.customType ?? "";
  const parsed = MistakeSchema.safeParse(raw);
  if (!parsed.success)
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors };
  await db
    .insert(mistakes)
    .values({ ...parsed.data, userId, nextReviewAt: todayISO() });
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function toggleMistakeFixed(id: number) {
  const { userId } = await verifySession();
  await db
    .update(mistakes)
    .set({
      fixed: not(mistakes.fixed),
      nextReviewAt: todayISO(),
      intervalDays: 0,
    })
    .where(and(eq(mistakes.id, id), eq(mistakes.userId, userId)));
  revalidatePath("/mistakes");
}

export async function deleteMistake(id: number) {
  const { userId } = await verifySession();
  await db
    .delete(mistakes)
    .where(and(eq(mistakes.id, id), eq(mistakes.userId, userId)));
  revalidatePath("/mistakes");
}

export async function reviewMistake(
  id: number,
  retry: string,
  remembered: boolean,
) {
  const { userId } = await verifySession();
  const input = z
    .object({
      id: z.number().int().positive(),
      retry: z.string().trim().min(1).max(3000),
      remembered: z.boolean(),
    })
    .safeParse({ id, retry, remembered });
  if (!input.success) return { error: "Write your retry answer first." };
  const mistake = await db.query.mistakes.findFirst({
    where: and(eq(mistakes.id, id), eq(mistakes.userId, userId)),
  });
  if (!mistake) return { error: "Mistake not found." };
  const intervalDays = mistakeReviewInterval(mistake.intervalDays, remembered);
  await db
    .update(mistakes)
    .set({
      lastRetry: input.data.retry,
      reviewCount: mistake.reviewCount + 1,
      intervalDays,
      nextReviewAt: addDays(todayISO(), intervalDays),
      fixed: remembered && intervalDays >= 21,
    })
    .where(and(eq(mistakes.id, id), eq(mistakes.userId, userId)));
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function saveFeedbackMistake(input: {
  skill: "writing" | "speaking";
  original: string;
  corrected: string;
  explanation: string;
}) {
  const { userId } = await verifySession();
  const parsed = z
    .object({
      skill: z.enum(["writing", "speaking"]),
      original: z.string().trim().min(1).max(3000),
      corrected: z.string().trim().min(1).max(3000),
      explanation: z.string().trim().max(1000),
    })
    .safeParse(input);
  if (!parsed.success) return { error: "This correction is too long to save." };
  const data = parsed.data;
  const existing = await db.query.mistakes.findFirst({
    where: and(
      eq(mistakes.userId, userId),
      eq(mistakes.skill, data.skill),
      eq(mistakes.yourAnswer, data.original),
      eq(mistakes.correctAnswer, data.corrected),
    ),
  });
  if (!existing)
    await db
      .insert(mistakes)
      .values({
        userId,
        date: todayISO(),
        skill: data.skill,
        questionType: "Grammar / word choice",
        description:
          data.explanation ||
          "Practise the corrected phrase in a new sentence.",
        question:
          "Rewrite this phrase correctly, then use it in your own sentence.",
        yourAnswer: data.original,
        correctAnswer: data.corrected,
        nextReviewAt: todayISO(),
      });
  revalidatePath("/", "layout");
  return { ok: true };
}
