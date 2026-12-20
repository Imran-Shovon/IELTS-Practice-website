// The fixed structure of a mock IELTS Speaking test (≈ 11–14 minutes).
// Code decides the order; the AI only writes the wording of "ai" steps.

export type MockStep =
  | { kind: "fixed"; part: 0 | 1 | 2 | 3; text: string }
  | { kind: "ai"; part: 1 | 2 | 3; index: number; lead?: string }
  | { kind: "cue"; part: 2 }
  | { kind: "end"; part: 3 };

export const MOCK_STEPS: MockStep[] = [
  {
    kind: "fixed",
    part: 0,
    text: "Good morning. My name is Sarah, and I'll be your examiner today. Can you tell me your full name, please?",
  },
  {
    kind: "ai",
    part: 1,
    index: 1,
    lead: "Thank you. Now, in this first part, I'd like to ask you some questions about yourself.",
  },
  { kind: "ai", part: 1, index: 2 },
  { kind: "ai", part: 1, index: 3, lead: "Now let's talk about something different." },
  { kind: "ai", part: 1, index: 4 },
  { kind: "ai", part: 1, index: 5 },
  { kind: "cue", part: 2 },
  { kind: "ai", part: 2, index: 1, lead: "Thank you." },
  {
    kind: "ai",
    part: 3,
    index: 1,
    lead: "We've been talking about a topic from your own life. Now I'd like to discuss some more general questions related to it.",
  },
  { kind: "ai", part: 3, index: 2 },
  { kind: "ai", part: 3, index: 3 },
  { kind: "ai", part: 3, index: 4 },
  { kind: "end", part: 3 },
];

export const END_TEXT = "Thank you. That is the end of the speaking test.";

export const PART2_INTRO =
  "Now I'm going to give you a topic, and I'd like you to talk about it for one to two minutes. Before you talk, you'll have one minute to think about what you're going to say. You can make some notes if you wish. Here is your topic.";

export const PART2_START = "Alright? Remember, you have one to two minutes for this. Please start speaking now.";

/** Seconds of silence that end an answer, and the hard cap per answer. */
export const ANSWER_LIMITS: Record<0 | 1 | 2 | 3, { silence: number; max: number }> = {
  0: { silence: 2.5, max: 30 },
  1: { silence: 2.8, max: 50 },
  2: { silence: 7, max: 120 },
  3: { silence: 3.2, max: 90 },
};

export const PART1_TOPICS = [
  "your hometown",
  "music",
  "food and cooking",
  "the weather",
  "public transport",
  "mobile phones",
  "reading",
  "sport and exercise",
  "friends",
  "shopping",
  "weekends",
  "holidays",
  "art",
  "the internet",
  "birthdays",
  "plants and gardening",
  "daily routine",
  "neighbours",
  "clothes and fashion",
  "sleep",
  "photographs",
  "gifts",
  "museums",
  "the sky and stars",
  "rain",
  "colours",
  "handwriting",
  "noise",
  "puzzles and games",
];

/** First line of a cue card = the topic ("Describe a …"). */
export function cueTopic(cueCard: string) {
  return cueCard.split("\n")[0];
}
