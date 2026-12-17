import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";

const MODEL = "claude-opus-5-5";

/** AI feedback is on when an Anthropic credential is configured. */
export function aiEnabled() {
  return Boolean(
    process.env.ANTHROPIC_API_KEY ||
      process.env.ANTHROPIC_AUTH_TOKEN ||
      process.env.AI_ENABLED === "true", // e.g. local `ant auth login` profile
  );
}

let client: Anthropic | null = null;
function getClient() {
  client ??= new Anthropic();
  return client;
}

export class AiError extends Error {}

async function evaluate<T extends z.ZodType>(
  schema: T,
  system: string,
  userContent: string,
): Promise<z.infer<T>> {
  try {
    const response = await getClient().beta.messages.parse({
      model: MODEL,
      max_tokens: 16000,
      // If the model declines, the API re-runs the request on a fallback model.
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "medium", format: betaZodOutputFormat(schema) },
      system,
      messages: [{ role: "user", content: userContent }],
    });
    if (response.stop_reason === "refusal") {
      throw new AiError("The AI declined to evaluate this answer.");
    }
    if (response.stop_reason === "max_tokens" || !response.parsed_output) {
      throw new AiError("The AI response was incomplete. Please try again.");
    }
    return response.parsed_output;
  } catch (err) {
    if (err instanceof AiError) throw err;
    if (err instanceof Anthropic.AuthenticationError) {
      throw new AiError("AI is not configured correctly (invalid API key).");
    }
    if (err instanceof Anthropic.RateLimitError) {
      throw new AiError("AI is busy (rate limited). Try again in a minute.");
    }
    if (err instanceof Anthropic.APIError) {
      throw new AiError(`AI request failed (${err.status ?? "network"}). Try again.`);
    }
    throw err;
  }
}

const Criterion = z.object({
  band: z.number().describe("Band 0–9 in steps of 0.5"),
  comment: z.string().describe("2–4 sentences: what earned this band and what holds it back"),
});

/** Short free-text generation (used for the mock-test examiner's next line). */
async function generateText(system: string, userContent: string): Promise<string> {
  try {
    const response = await getClient().beta.messages.create({
      model: MODEL,
      max_tokens: 2000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      // Low effort keeps the pause between examiner turns short.
      output_config: { effort: "low" },
      system,
      messages: [{ role: "user", content: userContent }],
    });
    if (response.stop_reason === "refusal") throw new AiError("The AI declined.");
    const text = response.content
      .map((b) => (b.type === "text" ? b.text : ""))
      .join("")
      .trim();
    if (!text) throw new AiError("Empty AI response.");
    return text;
  } catch (err) {
    if (err instanceof AiError) throw err;
    if (err instanceof Anthropic.APIError) {
      throw new AiError(`AI request failed (${err.status ?? "network"}).`);
    }
    throw err;
  }
}

// ---------- Mock speaking test ----------

const EXAMINER_SYSTEM = `You are Sarah, a certified IELTS Speaking examiner conducting a live, spoken mock test. Your words are read aloud by text-to-speech.

Output ONLY the exact words you will say next — no labels, quotes, stage directions, markdown or emojis.

Rules:
- Ask exactly ONE question. Keep it short and natural (normally one sentence, at most two).
- Behave like a real IELTS examiner: neutral and polite. Never give feedback, praise, corrections or opinions, and never answer your own question.
- Follow the official format for the part you are told. Part 1: simple familiar questions about the candidate's life. Part 2 rounding-off: one brief, easy question linked to the long turn. Part 3: abstract, discussion questions about society and general issues linked to the Part 2 topic, asking for opinions, comparisons, reasons or predictions.
- You may build on the candidate's previous answer (e.g. "Why do you think that is?") when natural, but do not repeat a question already asked.
- Use British English.`;

export function examinerQuestion(input: {
  part: 1 | 2 | 3;
  index: number;
  p1Topic: string;
  cueTopic: string;
  transcript: string;
}) {
  const task =
    input.part === 1
      ? input.index <= 2
        ? `Ask Part 1 question ${input.index} of 5. Questions 1–2 are about whether the candidate works or studies, or about where they live.`
        : `Ask Part 1 question ${input.index} of 5. Questions 3–5 are about the topic "${input.p1Topic}".${input.index === 3 ? " Introduce the topic naturally, e.g. \"Let's talk about …\"." : ""}`
      : input.part === 2
        ? `The candidate has just finished their Part 2 long turn on "${input.cueTopic}". Ask ONE short rounding-off question related to it.`
        : `Ask Part 3 question ${input.index} of 4: a general discussion question related to the Part 2 topic "${input.cueTopic}".`;

  return generateText(
    EXAMINER_SYSTEM,
    `<conversation_so_far>
${input.transcript}
</conversation_so_far>

${task}`,
  );
}

export const MockFeedbackSchema = z.object({
  overallBand: z
    .number()
    .describe("Estimated overall band from the three assessable criteria, 0–9 in steps of 0.5"),
  criteria: z.object({
    fluencyCoherence: Criterion.describe("Judged from the transcript: answer length, development, hesitation markers, linking"),
    lexicalResource: Criterion,
    grammaticalRange: Criterion.describe("Grammatical Range and Accuracy"),
  }),
  summary: z.string().describe("2–3 sentence verdict on the whole test, addressed to the student"),
  partComments: z
    .object({
      part1: z.string().describe("2–3 sentences on Part 1 performance"),
      part2: z.string().describe("2–3 sentences on the Part 2 long turn: length, coverage of the cue card points, organisation"),
      part3: z.string().describe("2–3 sentences on Part 3: depth of ideas, reasons, examples"),
    })
    .describe("Short comments per part"),
  strengths: z.array(z.string()).describe("2–4 specific strengths"),
  improvements: z.array(z.string()).describe("3–5 specific, actionable tips, most important first"),
  corrections: z
    .array(
      z.object({
        original: z.string().describe("Exact phrase from the candidate's answers"),
        corrected: z.string(),
        explanation: z.string(),
      }),
    )
    .describe("Up to 8 of the most important grammar / word-choice corrections"),
  usefulPhrases: z
    .array(z.string())
    .describe("5–8 natural phrases, idioms or linkers the student could use in topics like these"),
});
export type MockFeedback = z.infer<typeof MockFeedbackSchema>;

const MOCK_EVAL_SYSTEM = `You are an experienced IELTS Speaking examiner. You receive the full transcript of a mock Speaking test (Parts 1–3). The candidate's answers come from automatic speech-to-text, so they may lack punctuation and contain recognition errors — do not penalise obvious transcription artefacts.

Rules:
- Assess Fluency & Coherence, Lexical Resource and Grammatical Range & Accuracy using the official public IELTS Speaking band descriptors, across the whole test. Pronunciation cannot be judged from text: do not score it.
- Consider answer length and development for each part (Part 1: extended but brief; Part 2: 1–2 minutes covering the points; Part 3: developed, reasoned answers).
- Be calibrated and honest; do not inflate. Overall band = average of the three criteria, rounded to the nearest 0.5.
- Quote corrections exactly from the candidate's words. Address the student as "you".`;

export function evaluateMockTest(input: {
  transcript: string;
  speakingSeconds: number;
  targetBand: number;
}) {
  return evaluate(
    MockFeedbackSchema,
    MOCK_EVAL_SYSTEM,
    `Student's target band: ${input.targetBand}
Total candidate speaking time: ${Math.round(input.speakingSeconds / 60)} minutes

<transcript>
${input.transcript}
</transcript>`,
  );
}

// ---------- Writing ----------

export const WritingFeedbackSchema = z.object({
  overallBand: z.number().describe("Overall band for this task, 0–9 in steps of 0.5"),
  criteria: z.object({
    taskResponse: Criterion.describe("Task Achievement (Task 1) or Task Response (Task 2)"),
    coherenceCohesion: Criterion,
    lexicalResource: Criterion,
    grammaticalRange: Criterion.describe("Grammatical Range and Accuracy"),
  }),
  summary: z.string().describe("2–3 sentence overall verdict addressed to the student"),
  strengths: z.array(z.string()).describe("2–4 specific strengths"),
  improvements: z
    .array(z.string())
    .describe("3–5 specific, actionable changes that would raise the band, most important first"),
  corrections: z
    .array(
      z.object({
        original: z.string().describe("Exact sentence or phrase from the essay"),
        corrected: z.string(),
        explanation: z.string().describe("One short sentence"),
      }),
    )
    .describe("Up to 6 of the most important language corrections"),
  vocabularyUpgrades: z
    .array(z.object({ instead: z.string(), use: z.string() }))
    .describe("Up to 5 more precise / higher-band word choices"),
});
export type WritingFeedback = z.infer<typeof WritingFeedbackSchema>;

const WRITING_SYSTEM = `You are an experienced IELTS Writing examiner. Assess the candidate's response strictly using the official public IELTS Writing band descriptors for the given task (Academic Task 1 or Task 2).

Rules:
- Be calibrated and honest, not encouraging: a typical good-but-flawed response is band 6–6.5. Do not inflate.
- Penalise under-length responses (Task 1 < 150 words, Task 2 < 250 words) and off-topic or memorised content as the descriptors require.
- Overall band for the task = average of the four criteria, rounded to the nearest 0.5 (round .25 and .75 up).
- Quote corrections exactly from the essay. Keep comments specific to this essay.
- Address the student as "you".`;

export function evaluateWriting(input: {
  taskType: "task1" | "task2";
  prompt: string;
  essay: string;
  wordCount: number;
  minutes: number | null;
  targetBand: number;
}) {
  const task = input.taskType === "task1" ? "Academic Writing Task 1" : "Writing Task 2";
  return evaluate(
    WritingFeedbackSchema,
    WRITING_SYSTEM,
    `Task type: ${task}
Student's target band: ${input.targetBand}
Word count: ${input.wordCount}${input.minutes ? `\nTime taken: ${input.minutes} minutes` : ""}

<question>
${input.prompt}
</question>

<response>
${input.essay}
</response>`,
  );
}

// ---------- Speaking ----------

export const SpeakingFeedbackSchema = z.object({
  overallBand: z
    .number()
    .describe("Estimated band from the three assessable criteria, 0–9 in steps of 0.5"),
  criteria: z.object({
    fluencyCoherence: Criterion.describe("Judged from the transcript: length, hesitation markers, linking, development"),
    lexicalResource: Criterion,
    grammaticalRange: Criterion.describe("Grammatical Range and Accuracy"),
  }),
  summary: z.string().describe("2–3 sentence verdict addressed to the student"),
  strengths: z.array(z.string()).describe("2–3 specific strengths"),
  improvements: z.array(z.string()).describe("3–5 specific, actionable tips, most important first"),
  corrections: z
    .array(
      z.object({
        original: z.string().describe("Exact phrase from the transcript"),
        corrected: z.string(),
        explanation: z.string(),
      }),
    )
    .describe("Up to 5 important grammar / word-choice corrections"),
  usefulPhrases: z
    .array(z.string())
    .describe("4–6 natural, topic-specific phrases or idioms the student could have used"),
  improvedAnswer: z
    .string()
    .describe("A natural band-8 version of the answer, similar length to what fits the part, keeping the student's ideas"),
});
export type SpeakingFeedback = z.infer<typeof SpeakingFeedbackSchema>;

const SPEAKING_SYSTEM = `You are an experienced IELTS Speaking examiner. You receive an automatic speech-to-text transcript (it may lack punctuation and contain recognition errors — do not penalise obvious transcription artefacts) of the candidate's answer.

Rules:
- Assess Fluency & Coherence, Lexical Resource and Grammatical Range & Accuracy using the official public IELTS Speaking band descriptors. Pronunciation cannot be judged from text: do not score it.
- Consider whether the answer length fits the part (Part 1: 2–4 sentences; Part 2: speaking for 1–2 minutes; Part 3: developed, reasoned answers).
- Be calibrated and honest; do not inflate. Overall band = average of the three criteria, rounded to the nearest 0.5.
- Address the student as "you".`;

export function evaluateSpeaking(input: {
  part: number;
  question: string;
  transcript: string;
  durationSeconds: number | null;
  targetBand: number;
}) {
  return evaluate(
    SpeakingFeedbackSchema,
    SPEAKING_SYSTEM,
    `Speaking Part ${input.part}
Student's target band: ${input.targetBand}${input.durationSeconds ? `\nSpeaking time: ${input.durationSeconds} seconds` : ""}

<question>
${input.question}
</question>

<transcript>
${input.transcript}
</transcript>`,
  );
}
