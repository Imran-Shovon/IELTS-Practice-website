"use server";

import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { SKILLS, studySessions } from "@/db/schema";
import { verifySession } from "@/lib/dal";

export type FormState =
  | {
      ok?: boolean;
      savedId?: number;
      error?: string;
      fieldErrors?: Record<string, string[] | undefined>;
    }
  | undefined;

const optionalText = z
  .string()
  .trim()
  .max(500)
  .transform((v) => v || null);

const StudySessionSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a date"),
  skill: z.enum(SKILLS, "Pick a skill"),
  minutes: z.coerce
    .number("Enter minutes")
    .int("Whole minutes only")
    .min(1, "At least 1 minute")
    .max(720, "Max 12 hours per entry"),
  material: optionalText,
  notes: optionalText,
});

export async function addStudySession(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  const { userId } = await verifySession();
  const parsed = StudySessionSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors };
  }
  await db.insert(studySessions).values({ ...parsed.data, userId });
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function deleteStudySession(id: number) {
  const { userId } = await verifySession();
  await db
    .delete(studySessions)
    .where(and(eq(studySessions.id, id), eq(studySessions.userId, userId)));
  revalidatePath("/", "layout");
}
