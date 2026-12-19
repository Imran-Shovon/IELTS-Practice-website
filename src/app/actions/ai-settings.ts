"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { users } from "@/db/schema";
import { verifySession } from "@/lib/dal";
import { verifyAiKey } from "@/lib/ai";
import { seal, unseal } from "@/lib/secret-box";

export type AiSettingsState = { ok?: string; error?: string } | undefined;

const Schema = z.object({
  provider: z.enum(["gemini", "anthropic"]),
  apiKey: z.string().trim().max(500),
  model: z
    .string()
    .trim()
    .max(80)
    .regex(/^[\w.\-/]*$/, "Model names use letters, numbers, dots and dashes"),
});

/** Saves (and first verifies) the user's AI provider, key and optional Gemini model. */
export async function saveAiSettings(_state: AiSettingsState, formData: FormData): Promise<AiSettingsState> {
  const { userId } = await verifySession();
  const parsed = Schema.safeParse({
    provider: formData.get("provider"),
    apiKey: formData.get("apiKey") ?? "",
    model: formData.get("model") ?? "",
  });
  if (!parsed.success) return { error: z.flattenError(parsed.error).fieldErrors.model?.[0] ?? "Check the form and try again." };
  const { provider, model } = parsed.data;

  // An empty key field keeps the saved key, if it belongs to the same provider.
  let apiKey = parsed.data.apiKey;
  if (!apiKey) {
    const row = await db.query.users.findFirst({ where: eq(users.id, userId), columns: { aiProvider: true, aiKey: true } });
    const saved = row?.aiKey && row.aiProvider === provider ? unseal(row.aiKey) : null;
    if (!saved) return { error: "Paste your API key." };
    apiKey = saved;
  }

  const modelValue = provider === "gemini" && model ? model : null;
  const check = await verifyAiKey({ provider, apiKey, model: modelValue, source: "settings" });
  if ("error" in check) return { error: check.error };

  await db
    .update(users)
    .set({ aiProvider: provider, aiKey: seal(apiKey), aiKeyHint: apiKey.slice(-4), aiModel: modelValue })
    .where(eq(users.id, userId));
  revalidatePath("/", "layout");
  return { ok: "Key verified and saved. AI feedback is on." };
}

export async function removeAiKey(): Promise<void> {
  const { userId } = await verifySession();
  await db.update(users).set({ aiProvider: null, aiKey: null, aiKeyHint: null, aiModel: null }).where(eq(users.id, userId));
  revalidatePath("/", "layout");
}
