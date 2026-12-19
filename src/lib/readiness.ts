import { daysBetween } from "./dates";
export const TEST_SKILLS = [
  "listening",
  "reading",
  "writing",
  "speaking",
] as const;
type Result = {
  skill: (typeof TEST_SKILLS)[number];
  band: number;
  date: string;
  scope: string;
  assessment: string;
  source?: string | null;
  testType?: "academic" | "general";
};
export function eligibleResult(
  result: Result,
  testType?: "academic" | "general",
) {
  return (
    result.scope === "full" &&
    result.assessment !== "ai_partial" &&
    (!testType ||
      result.skill === "listening" ||
      result.skill === "speaking" ||
      result.testType === testType) &&
    !/AI.?(graded|examiner)|Writing practice #|Speaking practice #/i.test(
      result.source || "",
    )
  );
}
/** Recent comparable full sections only. Old AI rows are excluded even before migration. */
export function readinessBySkill(
  results: Result[],
  today: string,
  testType?: "academic" | "general",
) {
  return TEST_SKILLS.map((skill) => {
    const recent = results
      .filter(
        (r) =>
          r.skill === skill &&
          eligibleResult(r, testType) &&
          daysBetween(r.date, today) >= 0 &&
          daysBetween(r.date, today) <= 30,
      )
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 3);
    return {
      skill,
      band: recent.length
        ? recent.reduce((sum, r) => sum + r.band, 0) / recent.length
        : null,
      count: recent.length,
      date: recent[0]?.date ?? null,
    };
  });
}
