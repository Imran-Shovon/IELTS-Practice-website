"use server";

import { revalidatePath } from "next/cache";
import { and, eq, not } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { SKILLS, mistakes } from "@/db/schema";
import { verifySession } from "@/lib/dal";
import type { FormState } from "./study-log";

const MistakeSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a date"),
  skill: z.enum(SKILLS),
  questionType: z.string().trim().min(1, "Pick or type a question type").max(80),
  description: z.string().trim().min(3, "Describe the mistake").max(1000),
});

export async function addMistake(_state: FormState, formData: FormData): Promise<FormState> {
  const { userId } = await verifySession();
  const raw = Object.fromEntries(formData);
  // "Other…" option lets the user type their own question type.
  if (raw.questionType === "__other") raw.questionType = raw.customType ?? "";
  const parsed = MistakeSchema.safeParse(raw);
  if (!parsed.success) return { fieldErrors: z.flattenError(parsed.error).fieldErrors };
  await db.insert(mistakes).values({ ...parsed.data, userId });
  revalidatePath("/mistakes");
  return { ok: true };
}

export async function toggleMistakeFixed(id: number) {
  const { userId } = await verifySession();
  await db
    .update(mistakes)
    .set({ fixed: not(mistakes.fixed) })
    .where(and(eq(mistakes.id, id), eq(mistakes.userId, userId)));
  revalidatePath("/mistakes");
}

export async function deleteMistake(id: number) {
  const { userId } = await verifySession();
  await db.delete(mistakes).where(and(eq(mistakes.id, id), eq(mistakes.userId, userId)));
  revalidatePath("/mistakes");
}
