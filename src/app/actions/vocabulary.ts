"use server";

import { revalidatePath } from "next/cache";
import { and, eq, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { vocabulary } from "@/db/schema";
import { verifySession } from "@/lib/dal";
import { todayISO } from "@/lib/dates";
import { schedule, type Grade } from "@/lib/srs";
import type { FormState } from "./study-log";

const optionalText = z
  .string()
  .trim()
  .max(500)
  .transform((v) => v || null);

const WordSchema = z.object({
  word: z.string().trim().min(1, "Enter a word or phrase").max(100),
  meaning: z.string().trim().min(1, "Enter the meaning").max(500),
  example: optionalText,
  topic: z
    .string()
    .trim()
    .max(50)
    .transform((v) => v.toLowerCase() || null),
});

export async function addWord(_state: FormState, formData: FormData): Promise<FormState> {
  const { userId } = await verifySession();
  const parsed = WordSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { fieldErrors: z.flattenError(parsed.error).fieldErrors };

  const existing = await db.query.vocabulary.findFirst({
    where: and(
      eq(vocabulary.userId, userId),
      sql`lower(${vocabulary.word}) = ${parsed.data.word.toLowerCase()}`,
    ),
    columns: { id: true },
  });
  if (existing) return { error: `"${parsed.data.word}" is already in your list.` };

  await db.insert(vocabulary).values({ ...parsed.data, userId, nextReviewAt: todayISO() });
  revalidatePath("/vocabulary");
  revalidatePath("/");
  return { ok: true };
}

const GRADES = ["again", "hard", "good", "easy"] as const;

export async function reviewWord(id: number, grade: Grade) {
  const { userId } = await verifySession();
  if (!GRADES.includes(grade)) return;
  const card = await db.query.vocabulary.findFirst({
    where: and(eq(vocabulary.id, id), eq(vocabulary.userId, userId)),
  });
  if (!card) return;
  const next = schedule(card, grade, todayISO());
  await db.update(vocabulary).set(next).where(eq(vocabulary.id, id));
  revalidatePath("/vocabulary");
  revalidatePath("/");
}

export async function deleteWord(id: number) {
  const { userId } = await verifySession();
  await db.delete(vocabulary).where(and(eq(vocabulary.id, id), eq(vocabulary.userId, userId)));
  revalidatePath("/vocabulary");
  revalidatePath("/");
}
