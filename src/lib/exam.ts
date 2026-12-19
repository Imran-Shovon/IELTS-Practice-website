export const EXAM_PHASES = [
  { title: "Listening", seconds: 30 * 60 },
  { title: "Reading", seconds: 60 * 60 },
  { title: "Writing", seconds: 60 * 60 },
] as const;
export function weightedWritingBand(task1: number, task2: number) {
  return Math.round(((task1 + 2 * task2) / 3) * 2) / 2;
}
