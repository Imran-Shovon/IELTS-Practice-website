"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import {
  practiceTests,
  speakingEntries,
  studySessions,
  users,
} from "@/db/schema";
import { verifySession } from "@/lib/dal";
import { todayISO } from "@/lib/dates";
import { countWords } from "@/lib/skills";
import { AiError, evaluateSpeaking, type SpeakingFeedback } from "@/lib/ai";
import { getAiConfig } from "@/lib/ai-config";
import type { FormState } from "./study-log";
import { MAX_AUDIO_BYTES } from "@/lib/uploads";

const roundBand = (b: number) =>
  Math.min(9, Math.max(0, Math.round(b * 2) / 2));

const SpeakingSchema = z.object({
  part: z.coerce.number().int().min(1).max(3),
  retryOf: z.coerce.number().int().min(0).optional(),
  question: z.string().trim().min(5).max(2000),
  transcript: z
    .string()
    .trim()
    .max(20000)
    .refine(
      (v) => countWords(v) >= 5,
      "The transcript is empty — record or type your answer first",
    ),
  durationSeconds: z.coerce.number().int().min(0).max(3600).optional(),
});

export async function submitSpeaking(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  const { userId } = await verifySession();
  const parsed = SpeakingSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success)
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors };
  let { part, question } = parsed.data;
  const { transcript, durationSeconds, retryOf } = parsed.data;
  if (retryOf) {
    const parent = await db.query.speakingEntries.findFirst({
      where: and(
        eq(speakingEntries.id, retryOf),
        eq(speakingEntries.userId, userId),
      ),
    });
    if (!parent) return { error: "Original speaking answer not found." };
    part = parent.part;
    question = parent.question;
  }
  const file = formData.get("audio");
  let audioUrl: string | null = null;
  if (file instanceof File && file.size) {
    if (
      file.size > MAX_AUDIO_BYTES ||
      !/^audio\/(webm|ogg|mp4|mpeg|wav)(;.*)?$/.test(file.type)
    )
      return {
        error:
          "Recording must be supported audio under 2.5 MB. Download it or submit the transcript without audio.",
      };
    audioUrl = `data:${file.type.split(";")[0]};base64,${Buffer.from(await file.arrayBuffer()).toString("base64")}`;
  }
  const date = todayISO();

  const [entry] = await db
    .insert(speakingEntries)
    .values({
      userId,
      date,
      part,
      question,
      transcript,
      durationSeconds: durationSeconds || null,
      audioUrl,
      retryOf: retryOf || null,
    })
    .returning({ id: speakingEntries.id });

  if (durationSeconds && durationSeconds >= 30) {
    await db.insert(studySessions).values({
      userId,
      date,
      skill: "speaking",
      minutes: Math.max(1, Math.round(durationSeconds / 60)),
      material: `Speaking Part ${part} practice`,
    });
  }

  revalidatePath("/", "layout");
  redirect(`/speaking/${entry.id}`);
}

export async function requestSpeakingFeedback(
  id: number,
): Promise<{ ok: true } | { error: string }> {
  const { userId } = await verifySession();
  const ai = await getAiConfig(userId);
  if (!ai) return { error: "AI feedback is off. Add an API key in Settings." };

  const entry = await db.query.speakingEntries.findFirst({
    where: and(eq(speakingEntries.id, id), eq(speakingEntries.userId, userId)),
  });
  if (!entry?.transcript) return { error: "Answer not found." };
  if (entry.aiFeedback) return { ok: true };

  const user = await db.query.users.findFirst({
    where: eq(users.id, userId),
    columns: { targetBand: true },
  });

  try {
    const feedback: SpeakingFeedback = await evaluateSpeaking(ai, {
      part: entry.part,
      question: entry.question,
      transcript: entry.transcript,
      durationSeconds: entry.durationSeconds,
      targetBand: user?.targetBand ?? 7,
    });
    await db
      .update(speakingEntries)
      .set({ aiBand: roundBand(feedback.overallBand), aiFeedback: feedback })
      .where(eq(speakingEntries.id, id));
  } catch (err) {
    if (err instanceof AiError) return { error: err.message };
    console.error("Speaking feedback failed", err);
    return { error: "Something went wrong while getting feedback." };
  }

  revalidatePath(`/speaking/${id}`);
  revalidatePath("/speaking");
  return { ok: true };
}

export async function addSpeakingBandToTests(id: number) {
  const { userId } = await verifySession();
  const entry = await db.query.speakingEntries.findFirst({
    where: and(eq(speakingEntries.id, id), eq(speakingEntries.userId, userId)),
  });
  if (!entry?.aiBand) return;
  const source = `Speaking practice #${id} (Part ${entry.part}, AI-graded)`;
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
      date: entry.date,
      skill: "speaking",
      band: entry.aiBand,
      scope: "exercise",
      assessment: "ai_partial",
      source,
      notes: "Estimated from transcript (pronunciation not assessed)",
    });
  }
  revalidatePath("/", "layout");
}

export async function deleteSpeaking(id: number) {
  const { userId } = await verifySession();
  await db
    .delete(speakingEntries)
    .where(and(eq(speakingEntries.id, id), eq(speakingEntries.userId, userId)));
  revalidatePath("/speaking");
  redirect("/speaking");
}
