import type { Exercise } from "./practice";
import type { PracticeQuestion } from "../db/schema";
import { listeningS1 } from "./drills/listening-s1";
import { listeningS2 } from "./drills/listening-s2";
import { listeningS3 } from "./drills/listening-s3";
import { listeningS4 } from "./drills/listening-s4";
import { listeningS1b } from "./drills/listening-s1b";
import { listeningS2b } from "./drills/listening-s2b";
import { listeningS3b } from "./drills/listening-s3b";
import { listeningS4b } from "./drills/listening-s4b";
import { readingP1 } from "./drills/reading-p1";
import { readingP2 } from "./drills/reading-p2";
import { readingP3 } from "./drills/reading-p3";
import { generalReading } from "./exam/general-reading";

// Keys and source order must remain stable so saved exams can be resumed.
export function combineExamParts(key: string, title: string, parts: Exercise[]): Exercise {
  let offset = 0;
  const passages = parts.map((part, i) => {
    const first = offset + 1;
    const passage = part.content.passage.replace(
      /\b(Questions?\s+)(\d+)(?:([–-])(\d+))?/g,
      (_, label: string, from: string, separator?: string, to?: string) =>
        `${label}${Number(from) + offset}${to ? `${separator}${Number(to) + offset}` : ""}`,
    );
    offset += part.content.questions.length;
    return `Part ${i + 1}: ${part.title}\nQuestions ${first}–${offset}\n\n${passage}`;
  });
  return {
    key,
    title,
    skill: parts[0].skill,
    testType: parts[0].testType,
    minutes: parts[0].skill === "listening" ? 30 : 60,
    content: {
      passage: passages.join("\n\n——————————\n\n"),
      ...(parts[0].skill === "listening"
        ? {
            transcript: parts.map((p, i) =>
              `Narrator: Part ${i + 1}.\n${p.content.transcript}`,
            ).join("\n\n"),
          }
        : {}),
      questions: parts.flatMap((part, i) => part.content.questions.map((q) => ({
        ...q,
        question: `Part ${i + 1}: ${q.question}`,
      }))),
    },
  };
}

// A further original question makes each third passage 14 questions (40 total).
const extraReadingQuestions: PracticeQuestion[] = [
  {
    question: "Which paragraph contrasts two views of the purpose of government? Write A–G.",
    answers: ["g"],
    explanation: "Paragraph G contrasts the state as a provider of outcomes with a guarantor of conditions for citizens to pursue their own ends.",
    type: "Matching information",
  },
  {
    question: "Complete using ONE WORD from paragraph E: The first generations of revived animals might survive only in _____.",
    answers: ["captivity"],
    explanation: "Paragraph E states that the first generations might survive only in captivity.",
    type: "Sentence completion",
  },
  {
    question: "Complete using ONE WORD from paragraph G: Institutions could defend human authorship by requiring the _____ of algorithmic involvement.",
    answers: ["disclosure"],
    explanation: "Paragraph G suggests requiring the disclosure of algorithmic involvement.",
    type: "Sentence completion",
  },
];

export const ACADEMIC_FINAL_PARTS: Exercise[] = readingP3.map((part, i) => ({
  ...part,
  content: {
    ...part.content,
    questions: [...part.content.questions, extraReadingQuestions[i]],
  },
}));

const listeningGroups = [
  [listeningS1, listeningS2, listeningS3, listeningS4],
  [listeningS1b, listeningS2b, listeningS3b, listeningS4b],
];

export const EXAM_MATERIALS: Exercise[] = [
  ...listeningGroups.flatMap((group, batch) => group[0].map((_, i) =>
    combineExamParts(
      `exam-listening-${batch + 1}-${i + 1}`,
      `Built-in Listening ${batch * 3 + i + 1} · 4 parts · 40 questions`,
      group.map((parts) => parts[i]),
    ),
  )),
  ...readingP1.map((part, i) => combineExamParts(
    `exam-reading-academic-${i + 1}`,
    `Built-in Academic Reading ${i + 1} · 3 passages · 40 questions`,
    [part, readingP2[i], ACADEMIC_FINAL_PARTS[i]],
  )),
  combineExamParts("exam-reading-general-1", "Built-in General Training Reading 1 · 3 sections · 40 questions", generalReading),
];

export const EXAM_MATERIAL_BY_KEY = new Map(EXAM_MATERIALS.map((e) => [e.key, e]));
