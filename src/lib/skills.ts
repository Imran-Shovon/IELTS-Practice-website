import type { Skill } from "@/db/schema";

export const SKILL_LABELS: Record<Skill, string> = {
  listening: "Listening",
  reading: "Reading",
  writing: "Writing",
  speaking: "Speaking",
  vocabulary: "Vocabulary",
};

/**
 * One theme-aware colour per skill, with a stable hue in both appearances.
 * Used for chart series and the dot on skill chips, so identity matches everywhere.
 */
export const SKILL_COLORS: Record<Skill, string> = {
  listening: "var(--skill-listening)",
  reading: "var(--skill-reading)",
  writing: "var(--skill-writing)",
  speaking: "var(--skill-speaking)",
  vocabulary: "var(--skill-vocabulary)",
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
