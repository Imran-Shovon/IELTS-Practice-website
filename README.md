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

Add an Anthropic API key to `.env.local` and restart:

```bash
ANTHROPIC_API_KEY=sk-ant-...
```

Essays and speaking transcripts are then graded by Claude (`claude-opus-5-5`) against the IELTS band descriptors, with corrections and tips. Each evaluation is one API call (a few cents). Without a key, everything else works and the feedback panel explains how to turn it on.

Speaking uses the browser's built-in speech recognition for the live transcript (Chrome or Edge). Recordings stay in the browser and are not uploaded.

### Mock speaking test (AI examiner)

`/speaking/mock` runs a full Speaking test out loud: introduction, 5 Part 1 questions, a Part 2 cue card with 1 minute to prepare, a rounding-off question and 4 Part 3 questions. The examiner's lines are read with the browser's text-to-speech, and your answers are transcribed with speech recognition (or typed). The test structure is fixed in code (`src/lib/mock-test.ts`). Claude only writes the wording of each follow-up question, with low effort to keep pauses short. Without a key, questions come from the built-in bank. At the end the whole transcript is graded once (Fluency, Lexical Resource and Grammar; pronunciation is not assessed). A full test costs roughly 12 short calls plus one evaluation.

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / server |
| `npm run db:push` | Apply `src/db/schema.ts` to the database |
| `npm run db:studio` | Browse the database in the browser |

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
- Other production env vars: `SESSION_SECRET`, `APP_TIMEZONE=Asia/Dhaka`, and optionally `ANTHROPIC_API_KEY`.

After changing `src/db/schema.ts`, apply it to the production database:

```bash
vercel env pull .env.vercel-prod --environment production --yes
DRIZZLE_ENV_FILE=.env.vercel-prod npx drizzle-kit push
rm .env.vercel-prod
```
