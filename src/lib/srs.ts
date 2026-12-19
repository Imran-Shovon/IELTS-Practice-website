import { addDays } from "./dates";

export type Grade = "again" | "hard" | "good" | "easy";

export type CardState = {
  ease: number;
  intervalDays: number;
  repetitions: number;
};

/** SM-2 style scheduling. Returns the new state and the next review date. */
export function schedule(card: CardState, grade: Grade, today: string) {
  let { ease, intervalDays, repetitions } = card;

  if (grade === "again") {
    repetitions = 0;
    intervalDays = 1;
    ease = Math.max(1.3, ease - 0.2);
  } else {
    if (grade === "hard") {
      intervalDays =
        repetitions === 0
          ? 1
          : Math.max(intervalDays + 1, Math.round(intervalDays * 1.2));
      ease = Math.max(1.3, ease - 0.15);
    } else if (grade === "good") {
      intervalDays =
        repetitions === 0
          ? 1
          : repetitions === 1
            ? 3
            : Math.round(intervalDays * ease);
    } else {
      intervalDays =
        repetitions === 0
          ? 3
          : repetitions === 1
            ? 6
            : Math.round(intervalDays * ease * 1.3);
      ease = ease + 0.15;
    }
    repetitions += 1;
  }

  intervalDays = Math.min(intervalDays, 180);
  return {
    ease: Math.round(ease * 100) / 100,
    intervalDays,
    repetitions,
    nextReviewAt: addDays(today, intervalDays),
  };
}

/** A word counts as "learned" once its interval reaches 3 weeks. */
export const LEARNED_INTERVAL = 21;

export function mistakeReviewInterval(current: number, remembered: boolean) {
  return remembered
    ? current === 0
      ? 1
      : current === 1
        ? 3
        : Math.min(30, current * 2 + 1)
    : 1;
}
