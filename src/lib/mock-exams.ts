import type { Exercise } from "./practice";
import { combineExamParts, ACADEMIC_FINAL_PARTS } from "./exam-materials";
import { GENERAL_NOTICES, GENERAL_WORK } from "./exam/general-parts";
import { generalReading } from "./exam/general-reading";
import { readingP1 } from "./drills/reading-p1";
import { readingP2 } from "./drills/reading-p2";
import { readingA } from "./drills/reading-a";
import { readingB } from "./drills/reading-b";
import { listeningS1 } from "./drills/listening-s1";
import { listeningS2 } from "./drills/listening-s2";
import { listeningS3 } from "./drills/listening-s3";
import { listeningS4 } from "./drills/listening-s4";
import { listeningS1b } from "./drills/listening-s1b";
import { listeningS2b } from "./drills/listening-s2b";
import { listeningS3b } from "./drills/listening-s3b";
import { listeningS4b } from "./drills/listening-s4b";
import { GENERAL_TASK1, VISUAL_TASKS } from "./writing-tasks";
import { SPEAKING_PART2, WRITING_TASK2 } from "./prompts";
import { PART1_TOPICS } from "./mock-test";

export const MOCK_EXAM_COUNT = 40;
export const MOCK_EXAMS = Array.from({ length: MOCK_EXAM_COUNT }, (_, i) => ({
  id: i + 1,
  title: `Mock Test ${i + 1}`,
}));

export function getMockExam(id: number, testType: "academic" | "general") {
  if (!Number.isInteger(id) || id < 1 || id > MOCK_EXAM_COUNT) return null;
  const i = id - 1;
  return {
    ...MOCK_EXAMS[i],
    listeningKey: `mock-${id}-listening`,
    readingKey: `mock-${id}-reading-${testType}`,
    task1Prompt: testType === "general"
      ? GENERAL_TASK1[i % GENERAL_TASK1.length]
      : VISUAL_TASKS[i % VISUAL_TASKS.length].prompt,
    task2Prompt: WRITING_TASK2[i % WRITING_TASK2.length],
    cueCard: SPEAKING_PART2[i % SPEAKING_PART2.length],
    speakingTopic: PART1_TOPICS[i % PART1_TOPICS.length],
  };
}

export function mockExamId(key: string): number | null {
  const match = /^mock-(\d+)-listening$/.exec(key);
  const id = match ? Number(match[1]) : 0;
  return id >= 1 && id <= MOCK_EXAM_COUNT ? id : null;
}

const listeningParts = [
  [...listeningS1, ...listeningS1b], [...listeningS2, ...listeningS2b],
  [...listeningS3, ...listeningS3b], [...listeningS4, ...listeningS4b],
];

// Fixed bundles draw on the shared original question bank. No questions are
// shuffled at runtime: the same numbered mock always resolves to the same set.
const pairedReading = combineExamParts("mock-paired-reading", "Vertical farms and public libraries", [readingA[0], readingB[0]]);
pairedReading.content.passage = pairedReading.content.passage.replaceAll("Part 1", "Text A").replaceAll("Part 2", "Text B");
pairedReading.content.questions = pairedReading.content.questions.map((q) => ({
  ...q, question: q.question.replace("Part 1:", "Text A:").replace("Part 2:", "Text B:"),
}));
const academicThird = [...ACADEMIC_FINAL_PARTS, generalReading[2], pairedReading];
const generalFirst = [generalReading[0], ...GENERAL_NOTICES];
const generalSecond = [generalReading[1], ...GENERAL_WORK];
const generalThird = [generalReading[2], ...ACADEMIC_FINAL_PARTS.slice(0, 2)];

export const MOCK_EXAM_MATERIALS: Exercise[] = MOCK_EXAMS.flatMap(({ id, title }) => {
  const i = id - 1;
  const listeningIndex = (i * 37) % 1296;
  const academicIndex = (i * 17) % 45;
  const generalIndex = (i * 13) % 48;
  return [
    combineExamParts(`mock-${id}-listening`, `${title}: Listening`,
      listeningParts.map((parts, n) => parts[Math.floor(listeningIndex / 6 ** n) % 6])),
    combineExamParts(`mock-${id}-reading-academic`, `${title}: Academic Reading`, [
      readingP1[academicIndex % 3], readingP2[Math.floor(academicIndex / 3) % 3],
      academicThird[Math.floor(academicIndex / 9) % 5],
    ]),
    combineExamParts(`mock-${id}-reading-general`, `${title}: General Training Reading`, [
      generalFirst[generalIndex % 4], generalSecond[Math.floor(generalIndex / 4) % 4],
      generalThird[Math.floor(generalIndex / 16) % 3],
    ]),
  ];
});

export const MOCK_EXAM_MATERIAL_BY_KEY = new Map(MOCK_EXAM_MATERIALS.map((e) => [e.key, e]));
