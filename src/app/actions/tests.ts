"use server";

import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { practiceTests, users } from "@/db/schema";
import { verifySession } from "@/lib/dal";
import { rawToBand } from "@/lib/band";
import type { FormState } from "./study-log";

const optionalText = z
  .string()
  .trim()
  .max(500)
  .transform((v) => v || null);

const base = {
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a date"),
  source: optionalText,
  notes: optionalText,
  scope: z.enum(["full", "exercise"]).default("full"),
  assessment: z.enum(["practice", "teacher", "ai_partial"]).default("practice"),
};

const TestSchema = z.discriminatedUnion("skill", [
  z.object({
    ...base,
    skill: z.enum(["listening", "reading"]),
    rawScore: z.coerce
      .number("Enter your score")
      .int("Whole number only")
      .min(0, "0–40")
      .max(40, "0–40"),
  }),
  z.object({
    ...base,
    skill: z.enum(["writing", "speaking"]),
    band: z.coerce
      .number("Pick a band")
      .min(0)
      .max(9)
      .refine((v) => v * 2 === Math.round(v * 2), "Use steps of 0.5"),
  }),
]);

export async function addPracticeTest(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  const { userId } = await verifySession();
  const parsed = TestSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors };
  }
  const data = parsed.data;
  const user = await db.query.users.findFirst({
    where: eq(users.id, userId),
    columns: { testType: true },
  });

  if ("rawScore" in data) {
    // Band is always computed on the server from the raw score.
    await db.insert(practiceTests).values({
      ...data,
      userId,
      total: 40,
      testType: user?.testType ?? "academic",
      band: rawToBand(data.skill, data.rawScore, user?.testType),
    });
  } else if ("band" in data) {
    await db
      .insert(practiceTests)
      .values({ ...data, userId, testType: user?.testType ?? "academic" });
  }

  revalidatePath("/", "layout");
  return { ok: true };
}

export async function deletePracticeTest(id: number) {
  const { userId } = await verifySession();
  await db
    .delete(practiceTests)
    .where(and(eq(practiceTests.id, id), eq(practiceTests.userId, userId)));
  revalidatePath("/", "layout");
}
