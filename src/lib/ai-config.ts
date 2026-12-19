import "server-only";
import { cache } from "react";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { envAiConfig, type AiConfig } from "@/lib/ai";
import { unseal } from "@/lib/secret-box";

/**
 * The AI config for a user: the key they saved in Settings, otherwise the
 * server's environment variables, otherwise null (AI off).
 */
export const getAiConfig = cache(async (userId: number): Promise<AiConfig | null> => {
  const row = await db.query.users.findFirst({
    where: eq(users.id, userId),
    columns: { aiProvider: true, aiKey: true, aiModel: true },
  });
  if (row?.aiProvider && row.aiKey) {
    const apiKey = unseal(row.aiKey);
    if (apiKey) return { provider: row.aiProvider, apiKey, model: row.aiModel, source: "settings" };
  }
  return envAiConfig();
});
