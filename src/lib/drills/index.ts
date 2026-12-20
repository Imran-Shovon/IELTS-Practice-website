import "server-only";
import { STARTER_EXERCISES, type Exercise } from "../practice";
import { listeningA } from "./listening-a";
import { listeningB } from "./listening-b";
import { listeningS1 } from "./listening-s1";
import { listeningS2 } from "./listening-s2";
import { listeningS3 } from "./listening-s3";
import { listeningS4 } from "./listening-s4";
import { listeningS1b } from "./listening-s1b";
import { listeningS2b } from "./listening-s2b";
import { listeningS3b } from "./listening-s3b";
import { listeningS4b } from "./listening-s4b";
import { readingA } from "./reading-a";
import { readingB } from "./reading-b";
import { readingP1 } from "./reading-p1";
import { readingP2 } from "./reading-p2";
import { readingP3 } from "./reading-p3";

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
  // Full-length sections first (about 5 minutes of audio, 10 questions each)
  ...interleave(listeningS1, listeningS2, listeningS3, listeningS4),
  ...interleave(listeningS1b, listeningS2b, listeningS3b, listeningS4b),
  ...starterListening,
  ...interleave(listeningA, listeningB),
  // Full-length passages first (20 minutes, 13 questions each)
  ...interleave(readingP1, readingP2, readingP3),
  ...starterReading,
  ...interleave(readingA, readingB),
];

export const DRILL_BY_KEY = new Map(DRILL_BANK.map((e) => [e.key, e]));
