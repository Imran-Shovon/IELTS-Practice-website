"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { users } from "@/db/schema";
import { verifySession } from "@/lib/dal";

export type SettingsState =
  | {
      ok?: boolean;
      fieldErrors?: Record<string, string[] | undefined>;
    }
  | undefined;

const SettingsSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name"),
  examDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a date")
    .or(z.literal(""))
    .transform((v) => v || null),
  targetBand: z.coerce
    .number()
    .min(4)
    .max(9)
    .refine((v) => v * 2 === Math.round(v * 2), "Use steps of 0.5"),
  testType: z.enum(["academic", "general"]),
  dailyGoalMinutes: z.coerce.number().int().min(10).max(720),
  dailyNewWords: z.coerce
    .number()
    .int()
    .refine((v) => [10, 15, 20].includes(v), "Pick 10, 15 or 20"),
});

export async function updateSettings(
  _state: SettingsState,
  formData: FormData,
): Promise<SettingsState> {
  const { userId } = await verifySession();
  const parsed = SettingsSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors };
  }
  await db.update(users).set(parsed.data).where(eq(users.id, userId));
  revalidatePath("/", "layout");
  return { ok: true };
}
