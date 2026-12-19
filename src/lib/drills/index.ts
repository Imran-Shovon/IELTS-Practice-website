import "server-only";
import { STARTER_EXERCISES, type Exercise } from "../practice";
import { listeningA } from "./listening-a";
import { listeningB } from "./listening-b";
import { readingA } from "./reading-a";
import { readingB } from "./reading-b";

function interleave(...lists: Exercise[][]): Exercise[] {
  const out: Exercise[] = [];
  const longest = Math.max(...lists.map((l) => l.length));
  for (let i = 0; i < longest; i++) for (const l of lists) if (l[i]) out.push(l[i]);
  return out;
}

const starterListening = STARTER_EXERCISES.filter((e) => e.skill === "listening");
const starterReading = STARTER_EXERCISES.filter((e) => e.skill === "reading");

/** All built-in drills, in the order "Next new set" hands them out. */
export const DRILL_BANK: Exercise[] = [
  ...starterListening,
  ...interleave(listeningA, listeningB),
  ...starterReading,
  ...interleave(readingA, readingB),
];

export const DRILL_BY_KEY = new Map(DRILL_BANK.map((e) => [e.key, e]));
