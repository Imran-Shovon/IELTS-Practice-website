import type { Skill } from "@/db/schema";
import { addDays } from "./dates";
export type PlannedTask = {
  date: string;
  title: string;
  skill: Skill;
  minutes: number;
  href: string;
};
export function buildStudyPlan(
  today: string,
  budgets: number[],
  focus: Exclude<Skill, "vocabulary">,
  problem: string | null,
  examSoon: boolean,
): PlannedTask[] {
  const skills = ["listening", "reading", "writing", "speaking"] as const;
  const links = {
    listening: "/practice",
    reading: "/practice",
    writing: "/writing/new",
    speaking: "/speaking/mock",
  };
  return budgets.flatMap((budget, index) => {
    if (budget === 0) return [];
    const date = addDays(today, index);
    const reviewMinutes = Math.max(1, Math.floor(budget * 0.15));
    const vocabularyMinutes = Math.max(1, Math.floor(budget * 0.1));
    const mainMinutes = Math.max(1, Math.floor(budget * 0.5));
    const secondaryMinutes =
      budget - reviewMinutes - vocabularyMinutes - mainMinutes;
    const secondary = skills.filter((s) => s !== focus)[index % 3];
    return [
      {
        date,
        skill: "vocabulary" as const,
        title: "Review due vocabulary and use 3 phrases in sentences",
        minutes: vocabularyMinutes,
        href: "/vocabulary/review",
      },
      {
        date,
        skill: focus,
        title: problem
          ? `Retry mistakes: ${problem}`
          : "Review recent corrections and explain the lesson",
        minutes: reviewMinutes,
        href: "/mistakes/review",
      },
      {
        date,
        skill: focus,
        title: `${examSoon ? "Timed practice" : "Build your weakest skill"}: ${focus}`,
        minutes: mainMinutes,
        href: links[focus],
      },
      {
        date,
        skill: secondary,
        title: `${secondary === "writing" ? "Write or revise an essay" : secondary === "speaking" ? "Answer aloud and review your recording" : `Practise ${secondary} and check answer evidence`}`,
        minutes: secondaryMinutes,
        href: links[secondary],
      },
    ].filter((task) => task.minutes > 0);
  });
}
