# IELTS Tracker

Personal website to plan, practice and track IELTS preparation. See [IELTS_PREP_PLAN.md](IELTS_PREP_PLAN.md) for the full plan.

## Stack

Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS + shadcn/ui · Drizzle ORM · SQLite / libSQL (Turso in production) · jose (session cookie)

## Run locally

```bash
npm install
cp .env.example .env.local   # then set SESSION_SECRET (command is in the file)
npm run db:push              # create / update tables in local.db
npm run dev                  # http://localhost:3000
```

Open the site, click **Create an account**, then set your exam date in **Settings**.

## AI feedback (Writing & Speaking)

Open **Settings → AI feedback**, pick a provider and paste your API key. The app checks it with a free request, then stores it encrypted (AES-256-GCM, with a key derived from `SESSION_SECRET`). Only the last 4 characters are ever shown again. Changing `SESSION_SECRET` makes saved keys unreadable, and users then re-enter them.

- **Google Gemini:** free tier. Get a key at https://aistudio.google.com/apikey.
- **Anthropic Claude:** paid per use, most accurate.

As a server-wide fallback for users who haven't saved a key, you can also set environment variables:

```bash
# Free tier (Google Gemini): get a key at https://aistudio.google.com/apikey
GEMINI_API_KEY=...
# GEMINI_MODEL=gemini-3.8-flash   # optional override

# Paid, most accurate (Claude Opus 5.5)
ANTHROPIC_API_KEY=sk-ant-...
```

If both are set, Claude is used unless `AI_PROVIDER=gemini`. Essays and speaking transcripts are graded against the IELTS band descriptors, with corrections and tips. The Gemini free tier has daily limits that Google changes from time to time, and on the free tier Google may use prompts to improve its products. With Claude, each evaluation is one API call (a few cents). Without any key, everything else works and the feedback panel explains how to turn it on.

Speaking uses the browser's built-in speech recognition for the live transcript (Chrome or Edge). In individual Speaking practice, recordings up to 2.5 MB are saved privately with the submitted answer and can be replayed or downloaded. Larger recordings can be downloaded locally while the transcript is saved. Mock Speaking feedback remains transcript-based; pronunciation is not assessed.

## Preparation workflows

- **Listening & Reading (`/practice`)**: timed original short drills, local or HTTPS audio playback, and an importer for your own passages, questions, answer keys and explanations. On import, use one question per line: `question | answer / alternative | explanation | question type`. Wrong answers can be saved directly to mistake review. Only complete 40-question sections generate a band estimate.
- **Mistake review (`/mistakes/review`)**: retry an answer before revealing the correction. Honest self-grading schedules another review at increasing intervals; missed answers return the next day. Existing mistake notes can also be reviewed.
- **Writing**: Academic Task 1 tables, line/bar charts, maps and processes; raster image uploads (PNG/JPEG/WebP, up to 700 KB); and General Training letter prompts and evaluation. Uploaded visuals are sent to the selected AI provider with the essay when feedback is requested. Use **Rewrite this essay** to retain the original question and compare criterion feedback with a revision.
- **Speaking**: use **Retry this question** to save a fresh answer and compare it with the previous transcript, recording and feedback.
- **Feedback practice**: save corrections into the mistake queue, practise a correction, or add a useful phrase to vocabulary with your own meaning/usage note.
- **Weekly plan (`/plan`)**: set a separate time budget for each of the next seven days (0 for a rest day). Plans use recent comparable results, recurring mistakes and the exam date. Regeneration preserves completed tasks and subtracts their time from each day's budget. Completion tracking does not duplicate logged study time.
- **Full mock (`/exam`)**: first import 40-question Listening and Reading sets, then choose them with two Writing questions. The practice limits are 30/60/60 minutes; sections lock after submission and advance on expiry. Timers survive reloads and answer drafts stay in the same browser. Both Writing tasks share 60 minutes, and the results page combines their estimates with Task 2 weighted twice. Speaking is practised separately. Use the correct official timing and transfer rules for your booked test's delivery format when practising with external materials.
- **Readiness**: the dashboard averages up to three full sections per skill from the last 30 days. Individual tasks, short drills, transcript-only AI estimates and incompatible Reading/Writing test types are excluded. Practice Tests retains the complete history with assessment labels.

The built-in short drills are original practice material, not official IELTS papers. Use the linked official samples or material you have permission to import for full sections.

### Upgrade an existing database

For an existing workspace database, run `npm run db:upgrade`. The additive, repeatable migration preserves existing entries and classifies older AI-only results separately. For a fresh database, `npm run db:push` creates the complete schema.

For deployment, apply the same upgrade against the intended environment **before deploying the app**: `DRIZZLE_ENV_FILE=.env.vercel-prod npm run db:upgrade -- --configured` (in PowerShell, set `$env:DRIZZLE_ENV_FILE` first). Without `--configured`, the upgrade intentionally targets only `file:local.db`.

### Validation

`npm run test:preparation` checks answer grading, readiness filtering, plan budgets, review spacing, weighted Writing scores and migration preservation/schema compatibility.

The optional browser suite uses Playwright and a local database. Start `node scripts/serve-preparation-test.cjs --dev`, then run `node tests/preparation.browser.cjs` with Playwright available (or set `PLAYWRIGHT_MODULE` to a cached module path). The helper uses port 3101 and an isolated build directory; AI calls are disabled. Browser tests create temporary accounts and remove only their own records afterward.

### Mock speaking test (AI examiner)

`/speaking/mock` runs a full Speaking test out loud: introduction, 5 Part 1 questions, a Part 2 cue card with 1 minute to prepare, a rounding-off question and 4 Part 3 questions. The examiner's lines are read with the browser's text-to-speech, and your answers are transcribed with speech recognition (or typed). The test structure is fixed in code (`src/lib/mock-test.ts`). The AI only writes the wording of each follow-up question. Without a key, questions come from the built-in bank. At the end the whole transcript is graded once (Fluency, Lexical Resource and Grammar; pronunciation is not assessed). A full test costs roughly 12 short calls plus one evaluation.

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / server |
| `npm run db:push` | Apply `src/db/schema.ts` to the database |
| `npm run db:studio` | Browse the database in the browser |
| `npm run db:upgrade` | Upgrade an existing local preparation database without deleting records |
| `npm run test:preparation` | Domain and database migration checks |

## Project structure

```text
src/
  app/
    (auth)/login, signup     Public pages
    (app)/                   Logged-in pages (dashboard, log, tests, writing, …)
    actions/                 Server Actions (auth, settings)
  components/                UI + shadcn components
  db/schema.ts               All tables
  lib/                       session, data access layer, dates, band helpers
  proxy.ts                   Redirects logged-out users to /login
```

## Deployment

Live at **https://ielts-practice-website.vercel.app** (Vercel project `ielts-practice-website`).

- Every push to `main` on GitHub deploys to production automatically.
- Database: Turso (`ielts-db`) from the Vercel Marketplace, which sets `TURSO_DATABASE_URL` / `TURSO_AUTH_TOKEN` on the project.
- Other production env vars: `SESSION_SECRET`, `APP_TIMEZONE=Asia/Dhaka`, and optionally `GEMINI_API_KEY` or `ANTHROPIC_API_KEY`.

After changing `src/db/schema.ts`, apply it to the production database:

```bash
vercel env pull .env.vercel-prod --environment production --yes
DRIZZLE_ENV_FILE=.env.vercel-prod npx drizzle-kit push
rm .env.vercel-prod
```
