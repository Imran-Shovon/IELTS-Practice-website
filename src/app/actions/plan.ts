"use server";
import { and, desc, eq, gte, lte, sql } from "drizzle-orm";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { mistakes, planTasks, practiceTests } from "@/db/schema";
import { getCurrentUser } from "@/lib/dal";
import { addDays, daysBetween, todayISO } from "@/lib/dates";
import { readinessBySkill } from "@/lib/readiness";
import { buildStudyPlan } from "@/lib/study-plan";
import type { FormState } from "./study-log";
export async function generatePlan(
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  const user = await getCurrentUser();
  const budgets = z
    .array(
      z.coerce
        .number()
        .int()
        .min(0)
        .max(720)
        .refine((v) => v === 0 || v >= 10),
    )
    .length(7)
    .safeParse(Array.from({ length: 7 }, (_, i) => data.get(`day${i}`)));
  if (!budgets.success)
    return { error: "Set each day to 0 (rest) or 10–720 minutes." };
  const today = todayISO();
  const [tests, problems] = await Promise.all([
    db
      .select()
      .from(practiceTests)
      .where(eq(practiceTests.userId, user.id))
      .orderBy(desc(practiceTests.date), desc(practiceTests.id)),
    db
      .select({ type: mistakes.questionType, count: sql<number>`count(*)` })
      .from(mistakes)
      .where(and(eq(mistakes.userId, user.id), eq(mistakes.fixed, false)))
      .groupBy(mistakes.questionType)
      .orderBy(sql`count(*) desc`)
      .limit(1),
  ]);
  const stats = readinessBySkill(tests, today, user.testType);
  const focus =
    stats.find((s) => s.band == null)?.skill ??
    [...stats].sort((a, b) => a.band! - b.band!)[0].skill;
  const daysLeft = user.examDate ? daysBetween(today, user.examDate) : null;
  const completed = await db
    .select()
    .from(planTasks)
    .where(
      and(
        eq(planTasks.userId, user.id),
        gte(planTasks.date, today),
        lte(planTasks.date, addDays(today, 6)),
        eq(planTasks.done, true),
      ),
    );
  const remainingBudgets = budgets.data.map((budget, i) =>
    Math.max(
      0,
      budget -
        completed
          .filter((t) => t.date === addDays(today, i))
          .reduce((sum, t) => sum + t.minutes, 0),
    ),
  );
  const tasks = buildStudyPlan(
    today,
    remainingBudgets.map((b) => (b < 10 ? 0 : b)),
    focus,
    problems[0]?.type || null,
    daysLeft != null && daysLeft <= 21 && daysLeft >= 0,
  ).filter(
    (t) => !user.examDate || user.examDate < today || t.date < user.examDate,
  );
  await db.transaction(async (tx) => {
    await tx
      .delete(planTasks)
      .where(
        and(
          eq(planTasks.userId, user.id),
          gte(planTasks.date, today),
          lte(planTasks.date, addDays(today, 6)),
          eq(planTasks.done, false),
        ),
      );
    if (tasks.length)
      await tx
        .insert(planTasks)
        .values(tasks.map((t) => ({ ...t, userId: user.id })));
  });
  revalidatePath("/", "layout");
  return { ok: true };
}
export async function updatePlanTask(id: number, data: FormData) {
  const user = await getCurrentUser();
  const minutes = z.coerce
    .number()
    .int()
    .min(1)
    .max(720)
    .safeParse(data.get("minutes"));
  if (!minutes.success) return;
  await db
    .update(planTasks)
    .set({ minutes: minutes.data, done: data.get("done") === "on" })
    .where(and(eq(planTasks.id, id), eq(planTasks.userId, user.id)));
  revalidatePath("/", "layout");
}
