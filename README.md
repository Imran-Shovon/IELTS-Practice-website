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

## Deploy (later)

1. Create a free database on [Turso](https://turso.tech) → copy URL + token.
2. Import the project on Vercel and set `DATABASE_URL`, `DATABASE_AUTH_TOKEN`, `SESSION_SECRET`, `APP_TIMEZONE` (e.g. `Asia/Dhaka`).
3. Run `npm run db:push` once with those env values to create the tables.
