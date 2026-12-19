ALTER TABLE practice_tests ADD COLUMN scope text NOT NULL DEFAULT 'full';
--> statement-breakpoint
ALTER TABLE practice_tests ADD COLUMN assessment text NOT NULL DEFAULT 'practice';
--> statement-breakpoint
ALTER TABLE practice_tests ADD COLUMN test_type text NOT NULL DEFAULT 'academic';
--> statement-breakpoint
ALTER TABLE writing_entries ADD COLUMN test_type text NOT NULL DEFAULT 'academic';
--> statement-breakpoint
ALTER TABLE writing_entries ADD COLUMN revision_of integer;
--> statement-breakpoint
ALTER TABLE writing_entries ADD COLUMN visual_id text;
--> statement-breakpoint
ALTER TABLE writing_entries ADD COLUMN visual_image text;
--> statement-breakpoint
ALTER TABLE speaking_entries ADD COLUMN retry_of integer;
--> statement-breakpoint
ALTER TABLE mistakes ADD COLUMN question text;
--> statement-breakpoint
ALTER TABLE mistakes ADD COLUMN your_answer text;
--> statement-breakpoint
ALTER TABLE mistakes ADD COLUMN correct_answer text;
--> statement-breakpoint
ALTER TABLE mistakes ADD COLUMN next_review_at text;
--> statement-breakpoint
ALTER TABLE mistakes ADD COLUMN review_count integer NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE mistakes ADD COLUMN interval_days integer NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE mistakes ADD COLUMN last_retry text;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS exercises (id integer PRIMARY KEY AUTOINCREMENT, user_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE, title text NOT NULL, skill text NOT NULL, test_type text NOT NULL DEFAULT 'academic', minutes integer NOT NULL, content text NOT NULL, created_at integer NOT NULL DEFAULT (unixepoch()));
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS exercise_attempts (id integer PRIMARY KEY AUTOINCREMENT, user_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE, exercise_key text NOT NULL, title text NOT NULL, skill text NOT NULL, test_type text NOT NULL, score integer NOT NULL, total integer NOT NULL, seconds integer NOT NULL, results text NOT NULL, created_at integer NOT NULL DEFAULT (unixepoch()));
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS plan_tasks (id integer PRIMARY KEY AUTOINCREMENT, user_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE, date text NOT NULL, title text NOT NULL, skill text NOT NULL, minutes integer NOT NULL, href text NOT NULL, done integer NOT NULL DEFAULT false, created_at integer NOT NULL DEFAULT (unixepoch()));
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS plan_tasks_user_date_idx ON plan_tasks(user_id,date);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS exam_sessions (id integer PRIMARY KEY AUTOINCREMENT, user_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE, test_type text NOT NULL, listening_key text NOT NULL, reading_key text NOT NULL, task1_prompt text NOT NULL, task2_prompt text NOT NULL, started_at integer NOT NULL DEFAULT (unixepoch()), phase_started_at integer NOT NULL DEFAULT (unixepoch()), stage integer NOT NULL DEFAULT 0, completed integer NOT NULL DEFAULT false, listening_attempt_id integer, reading_attempt_id integer, task1_entry_id integer, task2_entry_id integer);
--> statement-breakpoint
UPDATE practice_tests SET assessment = 'ai_partial', scope = CASE WHEN source LIKE 'Mock speaking test #% (AI examiner)' THEN 'full' ELSE 'exercise' END WHERE source LIKE 'Writing practice #%AI-graded%' OR source LIKE 'Speaking practice #%AI-graded%' OR source LIKE 'Mock speaking test #% (AI examiner)';
