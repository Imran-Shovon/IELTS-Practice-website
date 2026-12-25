"use server";

import { sql } from "drizzle-orm";
import { db } from "@/db";
import { translateProgress } from "@/db/schema";
import { verifySession } from "@/lib/dal";
import { TRANSLATE_IDS } from "@/lib/translate";
import type { ItemStatus } from "@/lib/translate/types";

/** Saves the latest result for one sentence. */
export async function saveTranslateStatus(itemId: string, status: ItemStatus): Promise<{ error: string } | { ok: true }> {
  const { userId } = await verifySession();
  if (typeof itemId !== "string" || !TRANSLATE_IDS.has(itemId)) return { error: "Unknown sentence." };
  if (status !== "right" && status !== "missed") return { error: "Unknown result." };
  await db
    .insert(translateProgress)
    .values({ userId, itemId, status })
    .onConflictDoUpdate({
      target: [translateProgress.userId, translateProgress.itemId],
      set: { status, updatedAt: sql`(unixepoch())` },
    });
  return { ok: true };
}
