import { sql } from "drizzle-orm";
import {
  integer,
  real,
  sqliteTable,
  text,
  index,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";

// Skills tracked across the app
export const SKILLS = [
  "listening",
  "reading",
  "writing",
  "speaking",
  "vocabulary",
] as const;
export type Skill = (typeof SKILLS)[number];

const createdAt = () =>
  integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`);

const userId = () =>
  integer("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" });

export const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  examDate: text("exam_date"), // YYYY-MM-DD
  targetBand: real("target_band").notNull().default(7),
  testType: text("test_type", { enum: ["academic", "general"] })
    .notNull()
    .default("academic"),
  dailyGoalMinutes: integer("daily_goal_minutes").notNull().default(150),
  dailyNewWords: integer("daily_new_words").notNull().default(20),
  // AI feedback key entered in Settings (encrypted; see lib/secret-box.ts).
  aiProvider: text("ai_provider", { enum: ["gemini", "anthropic"] }),
  aiKey: text("ai_key"),
  aiKeyHint: text("ai_key_hint"), // last 4 characters, for display
  aiModel: text("ai_model"), // optional Gemini model override
  // Set for accounts created by the super admin: the first login must pick a new password.
  mustChangePassword: integer("must_change_password", { mode: "boolean" }).notNull().default(false),
  createdAt: createdAt(),
});

export const studySessions = sqliteTable(
  "study_sessions",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    userId: userId(),
    date: text("date").notNull(), // YYYY-MM-DD
    skill: text("skill", { enum: SKILLS }).notNull(),
    minutes: integer("minutes").notNull(),
    material: text("material"),
    notes: text("notes"),
    createdAt: createdAt(),
  },
  (t) => [index("study_sessions_user_date_idx").on(t.userId, t.date)],
);

export const practiceTests = sqliteTable(
  "practice_tests",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    userId: userId(),
    date: text("date").notNull(),
    skill: text("skill", {
      enum: ["listening", "reading", "writing", "speaking"],
    }).notNull(),
    rawScore: integer("raw_score"), // e.g. 31 (listening/reading)
    total: integer("total"), // e.g. 40
    band: real("band").notNull(),
    testType: text("test_type", { enum: ["academic", "general"] })
      .notNull()
      .default("academic"),
    scope: text("scope", { enum: ["full", "exercise"] })
      .notNull()
      .default("full"),
    assessment: text("assessment", {
      enum: ["practice", "teacher", "ai_partial"],
    })
      .notNull()
      .default("practice"),
    source: text("source"), // e.g. "Cambridge 18 Test 2"
    notes: text("notes"),
    createdAt: createdAt(),
  },
  (t) => [index("practice_tests_user_date_idx").on(t.userId, t.date)],
);

export const writingEntries = sqliteTable("writing_entries", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userId: userId(),
  date: text("date").notNull(),
  taskType: text("task_type", { enum: ["task1", "task2"] }).notNull(),
  testType: text("test_type", { enum: ["academic", "general"] })
    .notNull()
    .default("academic"),
  revisionOf: integer("revision_of"),
  visualId: text("visual_id"),
  visualImage: text("visual_image"),
  prompt: text("prompt").notNull(),
  essay: text("essay").notNull(),
  wordCount: integer("word_count").notNull(),
  timeTakenSeconds: integer("time_taken_seconds"),
  aiBand: real("ai_band"),
  aiFeedback: text("ai_feedback", { mode: "json" }),
  createdAt: createdAt(),
});

export const speakingEntries = sqliteTable("speaking_entries", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userId: userId(),
  date: text("date").notNull(),
  part: integer("part").notNull(), // 1 | 2 | 3
  retryOf: integer("retry_of"),
  durationSeconds: integer("duration_seconds"),
  question: text("question").notNull(),
  audioUrl: text("audio_url"),
  transcript: text("transcript"),
  aiBand: real("ai_band"),
  aiFeedback: text("ai_feedback", { mode: "json" }),
  createdAt: createdAt(),
});

export type MockTurn = {
  role: "examiner" | "candidate";
  part: 0 | 1 | 2 | 3;
  text: string;
};

export const mockTests = sqliteTable("mock_tests", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userId: userId(),
  date: text("date").notNull(),
  status: text("status", { enum: ["in_progress", "completed"] })
    .notNull()
    .default("in_progress"),
  step: integer("step").notNull().default(0), // index into MOCK_STEPS
  cueCard: text("cue_card").notNull(),
  p1Topic: text("p1_topic").notNull(),
  turns: text("turns", { mode: "json" }).$type<MockTurn[]>().notNull(),
  speakingSeconds: integer("speaking_seconds").notNull().default(0),
  aiBand: real("ai_band"),
  aiFeedback: text("ai_feedback", { mode: "json" }),
  createdAt: createdAt(),
});

export const vocabulary = sqliteTable(
  "vocabulary",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    userId: userId(),
    word: text("word").notNull(),
    meaning: text("meaning").notNull(),
    example: text("example"),
    topic: text("topic"),
    // spaced repetition (SM-2)
    ease: real("ease").notNull().default(2.5),
    intervalDays: integer("interval_days").notNull().default(0),
    repetitions: integer("repetitions").notNull().default(0),
    nextReviewAt: text("next_review_at").notNull(), // YYYY-MM-DD
    createdAt: createdAt(),
  },
  (t) => [index("vocabulary_user_review_idx").on(t.userId, t.nextReviewAt)],
);

export const mistakes = sqliteTable("mistakes", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userId: userId(),
  date: text("date").notNull(),
  skill: text("skill", { enum: SKILLS }).notNull(),
  questionType: text("question_type").notNull(),
  description: text("description").notNull(),
  question: text("question"),
  yourAnswer: text("your_answer"),
  correctAnswer: text("correct_answer"),
  nextReviewAt: text("next_review_at"),
  reviewCount: integer("review_count").notNull().default(0),
  intervalDays: integer("interval_days").notNull().default(0),
  lastRetry: text("last_retry"),
  fixed: integer("fixed", { mode: "boolean" }).notNull().default(false),
  createdAt: createdAt(),
});

export type PracticeQuestion = {
  question: string;
  answers: string[];
  explanation: string;
  type: string;
};
export type ExerciseContent = {
  passage: string;
  transcript?: string;
  audioUrl?: string;
  questions: PracticeQuestion[];
};
export const exercises = sqliteTable("exercises", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userId: userId(),
  title: text("title").notNull(),
  skill: text("skill", { enum: ["listening", "reading"] }).notNull(),
  testType: text("test_type", { enum: ["academic", "general"] })
    .notNull()
    .default("academic"),
  minutes: integer("minutes").notNull(),
  content: text("content", { mode: "json" }).$type<ExerciseContent>().notNull(),
  createdAt: createdAt(),
});
export type AnswerResult = PracticeQuestion & {
  answer: string;
  correct: boolean;
};
export const exerciseAttempts = sqliteTable("exercise_attempts", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userId: userId(),
  exerciseKey: text("exercise_key").notNull(),
  title: text("title").notNull(),
  skill: text("skill", { enum: ["listening", "reading"] }).notNull(),
  testType: text("test_type", { enum: ["academic", "general"] }).notNull(),
  score: integer("score").notNull(),
  total: integer("total").notNull(),
  seconds: integer("seconds").notNull(),
  results: text("results", { mode: "json" }).$type<AnswerResult[]>().notNull(),
  createdAt: createdAt(),
});
export const planTasks = sqliteTable(
  "plan_tasks",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    userId: userId(),
    date: text("date").notNull(),
    title: text("title").notNull(),
    skill: text("skill", { enum: SKILLS }).notNull(),
    minutes: integer("minutes").notNull(),
    href: text("href").notNull(),
    done: integer("done", { mode: "boolean" }).notNull().default(false),
    createdAt: createdAt(),
  },
  (t) => [index("plan_tasks_user_date_idx").on(t.userId, t.date)],
);
export const examSessions = sqliteTable("exam_sessions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userId: userId(),
  testType: text("test_type", { enum: ["academic", "general"] }).notNull(),
  listeningKey: text("listening_key").notNull(),
  readingKey: text("reading_key").notNull(),
  task1Prompt: text("task1_prompt").notNull(),
  task2Prompt: text("task2_prompt").notNull(),
  startedAt: integer("started_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`),
  phaseStartedAt: integer("phase_started_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`),
  stage: integer("stage").notNull().default(0),
  completed: integer("completed", { mode: "boolean" }).notNull().default(false),
  listeningAttemptId: integer("listening_attempt_id"),
  readingAttemptId: integer("reading_attempt_id"),
  task1EntryId: integer("task1_entry_id"),
  task2EntryId: integer("task2_entry_id"),
});

export type User = typeof users.$inferSelect;

// Daily words: which word-bank entries a user has been given, and their choice.
export const dailyWords = sqliteTable(
  "daily_words",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    userId: userId(),
    wordKey: text("word_key").notNull(), // word-bank key (the headword)
    date: text("date").notNull(), // day it was given, YYYY-MM-DD
    position: integer("position").notNull(),
    status: text("status", { enum: ["new", "known", "learning"] }).notNull().default("new"),
    createdAt: createdAt(),
  },
  (t) => [
    uniqueIndex("daily_words_user_word_idx").on(t.userId, t.wordKey),
    index("daily_words_user_date_idx").on(t.userId, t.date),
  ],
);

export const dailyWordQuizzes = sqliteTable(
  "daily_word_quizzes",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    userId: userId(),
    date: text("date").notNull(),
    correct: integer("correct").notNull(),
    total: integer("total").notNull(),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("daily_word_quizzes_user_date_idx").on(t.userId, t.date)],
);

/** One completed Grammar lesson practice (12 questions). */
export const grammarAttempts = sqliteTable(
  "grammar_attempts",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    userId: userId(),
    lessonSlug: text("lesson_slug").notNull(),
    score: integer("score").notNull(),
    total: integer("total").notNull(),
    seconds: integer("seconds").notNull(),
    results: text("results", { mode: "json" })
      .$type<{ answer: string; correct: boolean; slug?: string; index?: number }[]>()
      .notNull(),
    createdAt: createdAt(),
  },
  (t) => [index("grammar_attempts_user_lesson_idx").on(t.userId, t.lessonSlug)],
);

/** Bangla → English practice: the latest result for each sentence a user has tried. */
export const translateProgress = sqliteTable(
  "translate_progress",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    userId: userId(),
    /** Sentence id from src/lib/translate, e.g. "daily-life:1x2y3z". */
    itemId: text("item_id").notNull(),
    /** "right": translated correctly (or marked right). "missed": the answer was revealed. */
    status: text("status", { enum: ["right", "missed"] }).notNull(),
    updatedAt: integer("updated_at", { mode: "timestamp" })
      .notNull()
      .default(sql`(unixepoch())`),
  },
  (t) => [uniqueIndex("translate_progress_user_item_idx").on(t.userId, t.itemId)],
);
