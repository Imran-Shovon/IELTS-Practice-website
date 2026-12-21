"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import {
  mockTests,
  practiceTests,
  studySessions,
  users,
  type MockTurn,
} from "@/db/schema";
import { verifySession } from "@/lib/dal";
import { todayISO } from "@/lib/dates";
import {
  AiError,
  evaluateMockTest,
  examinerQuestion,
  type MockFeedback,
} from "@/lib/ai";
import { getAiConfig } from "@/lib/ai-config";
import { getMockExam } from "@/lib/mock-exams";
import {
  SPEAKING_PART1,
  SPEAKING_PART2,
  SPEAKING_PART3,
  pickRandom,
} from "@/lib/prompts";
import {
  END_TEXT,
  MOCK_STEPS,
  PART1_TOPICS,
  PART2_INTRO,
  PART2_START,
  cueTopic,
} from "@/lib/mock-test";

export type ExaminerLine = {
  step: number;
  kind: "question" | "cue" | "end";
  part: 0 | 1 | 2 | 3;
  say: string;
  cueCard?: string;
};

const roundBand = (b: number) =>
  Math.min(9, Math.max(0, Math.round(b * 2) / 2));

function formatTranscript(turns: MockTurn[]) {
  return turns
    .map((t) =>
      t.role === "examiner"
        ? `Examiner${t.part ? ` (Part ${t.part})` : ""}: ${t.text}`
        : `Candidate: ${t.text}`,
    )
    .join("\n");
}

async function loadTest(id: number, userId: number) {
  return db.query.mockTests.findFirst({
    where: and(eq(mockTests.id, id), eq(mockTests.userId, userId)),
  });
}

/** Bank question used when AI is off or a request fails, so the test never stalls. */
function fallbackQuestion(part: 1 | 2 | 3, index: number, asked: string) {
  if (part === 1 && index === 1) return "Do you work, or are you a student?";
  if (part === 1 && index === 2) return "Where do you live at the moment?";
  if (part === 2)
    return "Is this something you often talk about with other people?";
  const bank = (part === 1 ? SPEAKING_PART1 : SPEAKING_PART3).filter(
    (q) => !asked.includes(q),
  );
  return pickRandom(
    bank.length ? bank : part === 1 ? SPEAKING_PART1 : SPEAKING_PART3,
  );
}

export async function startMockTest(mockId?: number): Promise<{
  id: number;
  line: ExaminerLine;
}> {
  const { userId } = await verifySession();
  const catalogMock = mockId === undefined ? null : getMockExam(mockId, "academic");
  if (mockId !== undefined && !catalogMock) throw new Error("Choose a mock test from 1 to 40.");
  const first = MOCK_STEPS[0];
  if (first.kind !== "fixed")
    throw new Error("Mock test must start with a fixed line");

  // Prefer a cue card this user has not had in an earlier mock test.
  const used = new Set(
    (
      await db
        .select({ cueCard: mockTests.cueCard })
        .from(mockTests)
        .where(eq(mockTests.userId, userId))
    ).map((r) => r.cueCard),
  );
  const freshCards = SPEAKING_PART2.filter((c) => !used.has(c));

  const [row] = await db
    .insert(mockTests)
    .values({
      userId,
      date: todayISO(),
      cueCard: catalogMock?.cueCard ?? pickRandom(freshCards.length ? freshCards : SPEAKING_PART2),
      p1Topic: catalogMock?.speakingTopic ?? pickRandom(PART1_TOPICS),
      turns: [{ role: "examiner", part: first.part, text: first.text }],
    })
    .returning({ id: mockTests.id });

  revalidatePath("/speaking");
  return {
    id: row.id,
    line: { step: 0, kind: "question", part: first.part, say: first.text },
  };
}

/**
 * Records the candidate's answer to `step` and returns the examiner's next line.
 * Idempotent per step: a repeated or stale call just returns the current line.
 */
export async function respondMockTest(
  id: number,
  step: number,
  answer: string,
  seconds: number,
): Promise<ExaminerLine | { error: string }> {
  const { userId } = await verifySession();
  const test = await loadTest(id, userId);
  if (!test) return { error: "Test not found." };

  const currentLine = (): ExaminerLine => {
    const last = [...test.turns].reverse().find((t) => t.role === "examiner");
    const s = MOCK_STEPS[test.step];
    return {
      step: test.step,
      kind: s.kind === "cue" ? "cue" : s.kind === "end" ? "end" : "question",
      part: s.part,
      say: last?.text ?? "",
      cueCard: s.kind === "cue" ? test.cueCard : undefined,
    };
  };
  if (test.status === "completed" || step !== test.step) return currentLine();

  const turns: MockTurn[] = [
    ...test.turns,
    {
      role: "candidate",
      part: MOCK_STEPS[step].part,
      text: answer.trim().slice(0, 5000) || "(no answer)",
    },
  ];
  const speakingSeconds =
    test.speakingSeconds + Math.max(0, Math.min(600, Math.round(seconds)));
  const nextStep = step + 1;
  const next = MOCK_STEPS[nextStep];

  let line: ExaminerLine;
  let examinerText: string;

  if (next.kind === "fixed") {
    examinerText = next.text;
    line = {
      step: nextStep,
      kind: "question",
      part: next.part,
      say: next.text,
    };
  } else if (next.kind === "cue") {
    examinerText = `${PART2_INTRO}\n[Cue card]\n${test.cueCard}\n${PART2_START}`;
    line = {
      step: nextStep,
      kind: "cue",
      part: 2,
      say: PART2_INTRO,
      cueCard: test.cueCard,
    };
  } else if (next.kind === "end") {
    examinerText = END_TEXT;
    line = { step: nextStep, kind: "end", part: 3, say: END_TEXT };
  } else {
    const transcript = formatTranscript(turns);
    const ai = await getAiConfig(userId);
    let question: string;
    try {
      if (!ai) throw new AiError("AI off");
      question = await examinerQuestion(ai, {
        part: next.part,
        index: next.index,
        p1Topic: test.p1Topic,
        cueTopic: cueTopic(test.cueCard),
        transcript,
      });
    } catch (err) {
      if (!(err instanceof AiError) || ai)
        console.error("Examiner question failed", err);
      question = fallbackQuestion(next.part, next.index, transcript);
    }
    examinerText = next.lead ? `${next.lead} ${question}` : question;
    line = {
      step: nextStep,
      kind: "question",
      part: next.part,
      say: examinerText,
    };
  }

  turns.push({ role: "examiner", part: next.part, text: examinerText });
  const done = next.kind === "end";

  await db
    .update(mockTests)
    .set({
      turns,
      step: nextStep,
      speakingSeconds,
      status: done ? "completed" : "in_progress",
    })
    .where(and(eq(mockTests.id, id), eq(mockTests.step, step))); // guards double submits

  if (done) {
    const minutes = Math.max(
      1,
      Math.min(30, Math.round((Date.now() - test.createdAt.getTime()) / 60000)),
    );
    await db.insert(studySessions).values({
      userId,
      date: test.date,
      skill: "speaking",
      minutes,
      material: "Mock speaking test (AI examiner)",
    });
    revalidatePath("/", "layout");
  }
  return line;
}

export async function requestMockFeedback(
  id: number,
): Promise<{ ok: true } | { error: string }> {
  const { userId } = await verifySession();
  const ai = await getAiConfig(userId);
  if (!ai) return { error: "AI feedback is off. Add an API key in Settings." };
  const test = await loadTest(id, userId);
  if (!test) return { error: "Test not found." };
  if (test.status !== "completed")
    return { error: "This test wasn't finished." };
  if (test.aiFeedback) return { ok: true };

  const user = await db.query.users.findFirst({
    where: eq(users.id, userId),
    columns: { targetBand: true },
  });
  try {
    const feedback: MockFeedback = await evaluateMockTest(ai, {
      transcript: formatTranscript(test.turns),
      speakingSeconds: test.speakingSeconds,
      targetBand: user?.targetBand ?? 7,
    });
    await db
      .update(mockTests)
      .set({ aiBand: roundBand(feedback.overallBand), aiFeedback: feedback })
      .where(eq(mockTests.id, id));
  } catch (err) {
    if (err instanceof AiError) return { error: err.message };
    console.error("Mock test feedback failed", err);
    return { error: "Something went wrong while getting feedback." };
  }
  revalidatePath(`/speaking/mock/${id}`);
  revalidatePath("/speaking");
  return { ok: true };
}

export async function addMockBandToTests(id: number) {
  const { userId } = await verifySession();
  const test = await loadTest(id, userId);
  if (!test?.aiBand) return;
  const source = `Mock speaking test #${id} (AI examiner)`;
  const exists = await db.query.practiceTests.findFirst({
    where: and(
      eq(practiceTests.userId, userId),
      eq(practiceTests.source, source),
    ),
    columns: { id: true },
  });
  if (!exists) {
    await db.insert(practiceTests).values({
      userId,
      date: test.date,
      skill: "speaking",
      band: test.aiBand,
      scope: "full",
      assessment: "ai_partial",
      source,
      notes: "Estimated from transcript (pronunciation not assessed)",
    });
  }
  revalidatePath("/", "layout");
}

export async function deleteMockTest(id: number) {
  const { userId } = await verifySession();
  await db
    .delete(mockTests)
    .where(and(eq(mockTests.id, id), eq(mockTests.userId, userId)));
  revalidatePath("/speaking");
  redirect("/speaking");
}
