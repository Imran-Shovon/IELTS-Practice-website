import "server-only";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { exercises } from "@/db/schema";
import { STARTER_EXERCISES, type Exercise } from "./practice";
export async function getExercise(
  key: string,
  userId: number,
): Promise<Exercise | null> {
  const starter = STARTER_EXERCISES.find((e) => e.key === key);
  if (starter) return starter;
  if (!/^custom-\d+$/.test(key)) return null;
  const row = await db.query.exercises.findFirst({
    where: and(
      eq(exercises.id, Number(key.slice(7))),
      eq(exercises.userId, userId),
    ),
  });
  return row
    ? {
        key,
        title: row.title,
        skill: row.skill,
        testType: row.testType,
        minutes: row.minutes,
        content: row.content,
      }
    : null;
}
