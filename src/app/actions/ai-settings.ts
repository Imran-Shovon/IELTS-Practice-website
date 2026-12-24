"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { users } from "@/db/schema";
import { verifySession } from "@/lib/dal";
import { verifyAiKey } from "@/lib/ai";
import { seal, unseal } from "@/lib/secret-box";
import { geminiTier, type GeminiTier } from "@/lib/gemini-pricing";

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

export type GeminiModelOption = { id: string; label: string; tier: GeminiTier };

// Gemini models that aren't for text feedback (speech, images, embeddings, live audio…).
const NOT_FOR_TEXT = /embedding|tts|image|nano-banana|imagen|veo|audio|live|robotics|computer-use|aqa|learnlm/i;

/**
 * Lists the Gemini models this user's key can use for text, straight from Google
 * (free; no tokens used). Uses the key typed in the form, otherwise the saved one.
 */
export async function listGeminiModels(typedKey: string): Promise<{ models: GeminiModelOption[] } | { error: string }> {
  const { userId } = await verifySession();
  let apiKey = typedKey.trim().slice(0, 500);
  if (!apiKey) {
    const row = await db.query.users.findFirst({ where: eq(users.id, userId), columns: { aiProvider: true, aiKey: true } });
    apiKey = (row?.aiProvider === "gemini" && row.aiKey ? unseal(row.aiKey) : null) ?? "";
  }
  if (!apiKey) return { error: "Add your Gemini key to see the models it can use." };
  try {
    const { GoogleGenAI } = await import("@google/genai");
    const pager = await new GoogleGenAI({ apiKey }).models.list({ config: { pageSize: 200 } });
    const seen = new Set<string>();
    const models: GeminiModelOption[] = [];
    for await (const m of pager) {
      const id = (m.name ?? "").replace(/^models\//, "");
      if (!id.startsWith("gemini") || NOT_FOR_TEXT.test(id) || seen.has(id)) continue;
      if (m.supportedActions && !m.supportedActions.includes("generateContent")) continue;
      seen.add(id);
      models.push({ id, label: m.displayName && m.displayName !== id ? `${m.displayName} (${id})` : id, tier: geminiTier(id) });
    }
    // Free-tier models first, then unlisted, then paid; newest first within each group.
    const rank = (t: GeminiTier) => (t === "free" ? 0 : t === "paid" ? 2 : 1);
    models.sort((a, b) => rank(a.tier) - rank(b.tier) || b.id.localeCompare(a.id, undefined, { numeric: true }));
    return { models };
  } catch {
    return { error: "Couldn't load the model list from Google. Check your key, or type a model name." };
  }
}
