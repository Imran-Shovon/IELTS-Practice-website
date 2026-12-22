export type IdiomTheme =
  | "feelings"
  | "people"
  | "study-work"
  | "success"
  | "money"
  | "time"
  | "problems"
  | "health"
  | "change"
  | "talk";

export type Idiom = {
  /** Base form, e.g. "hit the books". */
  phrase: string;
  /** Plain-English meaning (B1 level). */
  meaning: string;
  /** Meaning in Bangla. */
  bn: string;
  /** An IELTS-style sentence that contains `phrase` exactly. */
  example: string;
  /** "speaking": informal, keep it for Speaking. "both": also safe in Writing. */
  use: "speaking" | "both";
  /** Optional usage note or common mistake. */
  tip?: string;
};

export const IDIOM_THEMES: Record<IdiomTheme, { title: string; blurb: string }> = {
  feelings: { title: "Feelings and moods", blurb: "Happy, nervous, angry, relieved: describe how you felt." },
  people: { title: "People and relationships", blurb: "Friends, family, colleagues and getting along." },
  "study-work": { title: "Study and work", blurb: "Exams, deadlines, jobs and careers." },
  success: { title: "Success, failure and effort", blurb: "Trying hard, doing well and learning from mistakes." },
  money: { title: "Money and shopping", blurb: "Prices, saving, spending and the cost of living." },
  time: { title: "Time, speed and routine", blurb: "Being busy, being late and daily habits." },
  problems: { title: "Problems, decisions and risk", blurb: "Difficulties, choices and taking chances." },
  health: { title: "Health, lifestyle and free time", blurb: "Feeling well or ill, relaxing and hobbies." },
  change: { title: "Change, progress and society", blurb: "Trends, new ideas and big issues: many work in essays too." },
  talk: { title: "Opinions and communication", blurb: "Agreeing, disagreeing, explaining and giving views." },
};
