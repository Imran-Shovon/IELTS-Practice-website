import type { Skill } from "@/db/schema";

export const SKILL_LABELS: Record<Skill, string> = {
  listening: "Listening",
  reading: "Reading",
  writing: "Writing",
  speaking: "Speaking",
  vocabulary: "Vocabulary",
};

/**
 * One fixed colour per skill (validated categorical palette, slots 1–5, in order).
 * Used for chart series and the dot on skill chips, so identity matches everywhere.
 */
export const SKILL_COLORS: Record<Skill, string> = {
  listening: "#257de0",
  reading: "#f47230",
  writing: "#00b894",
  speaking: "#f2a600",
  vocabulary: "#ee7fac",
};

export function formatMinutes(min: number) {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}

export function countWords(text: string) {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}
