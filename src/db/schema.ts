import { sql } from "drizzle-orm";
import {
  integer,
  real,
  sqliteTable,
  text,
  index,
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
  fixed: integer("fixed", { mode: "boolean" }).notNull().default(false),
  createdAt: createdAt(),
});

export type User = typeof users.$inferSelect;
