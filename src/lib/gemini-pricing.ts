/**
 * Which Gemini text models Google's free tier covers, from the official pricing
 * page (https://aistudio.google.com/docs/pricing, read 24 Dec 2026, Standard tier).
 * Google changes this often: a model missing here is shown with no label and a
 * pointer to the pricing page, never guessed. Update both lists when it changes.
 */
export const GEMINI_PRICING_URL = "https://aistudio.google.com/docs/pricing";

const FREE = new Set([
  "gemini-3.8-flash",
  "gemini-3.6-flash",
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
  "gemini-3-flash-preview",
  "gemini-2.5-flash-lite",
  "gemini-helium",
  "gemini-4-hydrogen",
]);

const PAID = new Set([
  "gemini-4-carbon",
  "gemini-4-neon",
  "gemini-omni-1.2-flash",
  "gemini-3.1-pro-preview",
  "gemini-3.1-pro-preview-customtools",
]);

export type GeminiTier = "free" | "paid" | null;

export function geminiTier(model: string): GeminiTier {
  return FREE.has(model) ? "free" : PAID.has(model) ? "paid" : null;
}
