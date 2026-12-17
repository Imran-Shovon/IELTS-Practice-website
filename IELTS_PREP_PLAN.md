# IELTS Preparation Tracker — Project & Study Plan

> Goal: Take the IELTS exam in **2–3 months** and use a personal website to plan, practice and track every part of the preparation.
>
> ⚠️ Rule: building the site must not eat study time. Ship a usable MVP in **~1 week**, then add features while studying.

---

## 1. Features

### Must-have (MVP — Week 1)
| Feature | Details |
|---|---|
| **Dashboard** | Exam countdown, today's tasks, study streak, latest band per skill |
| **Daily Study Log** | Date, skill (Listening / Reading / Writing / Speaking / Vocabulary), minutes, material used, notes |
| **Practice Test Tracker** | Enter raw scores (e.g. 31/40) → auto-convert to band score |
| **Progress Charts** | Band trend per skill over time, weekly study minutes, weakest skill highlight |

### Add while studying (Weeks 2–4)
| Feature | Details |
|---|---|
| **Writing Practice** | Task 1 & Task 2 editor, timer (20 / 40 min), word counter, AI band estimate on Task Response, Coherence & Cohesion, Lexical Resource, Grammar |
| **Speaking Practice** | Random Part 1 / 2 / 3 questions, 1-min prep + 2-min cue card timer, in-browser recording, transcript + AI feedback (fluency, vocabulary, grammar) |
| **Vocabulary Flashcards** | Save words with meaning + example sentence, spaced repetition review (Anki-style) |
| **Mistake Log** | Track repeated errors by question type (e.g. True/False/Not Given, map labelling, matching headings) |
| **Mock Speaking Test** | An AI examiner asks Part 1–2–3 questions out loud, listens to your answers, then grades the whole transcript |

### Later (nice-to-have)
- Weekly progress report
- Essay history with before/after comparison
- Mobile-friendly PWA (install on phone)

---

## 2. Tech Stack

| Layer | Choice |
|---|---|
| Framework | **Next.js (App Router) + TypeScript** |
| UI | **Tailwind CSS + shadcn/ui** |
| Charts | **Recharts** |
| Database | **SQLite / libSQL** — local file now, **Turso** (free tier) when deployed |
| ORM | **Drizzle** |
| Auth | Email + password, signed session cookie (**jose**) |
| AI Feedback | **Claude API** via **Vercel AI SDK** |
| Audio | Browser `MediaRecorder` + speech-to-text API |
| Hosting | **Vercel** (free tier) |

---

## 3. Database Schema (draft)

```text
users            id, name, email, exam_date, target_band, test_type (academic | general)

study_sessions   id, user_id, date, skill, minutes, material, notes

practice_tests   id, user_id, date, skill, raw_score, total, band, source (e.g. Cambridge 18 Test 2)

writing_entries  id, user_id, date, task_type (task1 | task2), prompt, essay, word_count,
                 time_taken, ai_band, ai_feedback (json)

speaking_entries id, user_id, date, part (1 | 2 | 3), question, audio_url, transcript,
                 ai_band, ai_feedback (json)

vocabulary       id, user_id, word, meaning, example, topic,
                 ease, interval_days, next_review_at

mistakes         id, user_id, date, skill, question_type, description, fixed (bool)
```

---

## 4. Pages

```text
/                  Dashboard
/log               Daily study log (add + list)
/tests             Practice test scores + band conversion
/writing           Writing practice + history
/writing/[id]      Single essay with AI feedback
/speaking          Speaking practice + history
/vocabulary        Word list + flashcard review
/mistakes          Mistake log
/progress          Charts & reports
/settings          Exam date, target band, test type
```

---

## 5. Build Plan

| Phase | Time | Deliverable | Status |
|---|---|---|---|
| 1 | Day 1–2 | Next.js setup, DB schema, auth, settings, dashboard shell (deploy pending) | ✅ |
| 2 | Day 3–5 | Study log + practice test tracker + band conversion | ✅ |
| 3 | Day 6–7 | Progress page: band trend, weekly study chart, study calendar | ✅ |
| 4 | Week 2 | Writing editor + timer + AI feedback | ✅ |
| 5 | Week 3 | Vocabulary flashcards (spaced repetition) | ✅ |
| 6 | Week 4 | Speaking recorder + live transcript + AI feedback | ✅ |
| 7 | Later | Mistake log with top problem areas | ✅ |
| 8 | Extra | Mock speaking test with an AI examiner (voice in, voice out, full transcript graded) | ✅ |

---

## 6. Study Plan (~10–12 weeks)

| Weeks | Phase | Focus |
|---|---|---|
| 1–2 | **Diagnostic** | Take one full mock test. Learn the exam format and every question type |
| 3–6 | **Skill Building** | Focus on the weakest skill. Write daily, speak daily, learn 15–20 new words a day |
| 7–9 | **Timed Practice** | 2–3 full tests per week. Review every mistake in the Mistake Log |
| 10–12 | **Exam Mode** | Full mocks under real exam conditions, revise weak areas, rest before exam day |

### Daily routine (2–3 hours)
| Block | Time | Activity |
|---|---|---|
| 1 | 30–40 min | Listening or Reading practice (alternate days) |
| 2 | 40 min | Writing (Task 1 or Task 2) → get feedback |
| 3 | 20–30 min | Speaking practice (record yourself) |
| 4 | 20 min | Vocabulary review + new words |
| 5 | 10 min | Log everything on the website |

### Recommended materials
- Cambridge IELTS Books (official past papers)
- IELTS official sample tests (ielts.org / British Council / IDP)
- Band descriptors for Writing & Speaking (official, public)

---

## 7. Band Conversion (Listening / Academic Reading, approx.)

| Raw /40 | Band |
|---|---|
| 39–40 | 9.0 |
| 37–38 | 8.5 |
| 35–36 | 8.0 |
| 32–34 | 7.5 |
| 30–31 | 7.0 |
| 26–29 | 6.5 |
| 23–25 | 6.0 |
| 18–22 | 5.5 |
| 16–17 | 5.0 |

> Listening and Academic Reading use similar tables; General Training Reading uses a stricter one. Overall band = average of 4 skills, rounded to the nearest 0.5.

---

## 8. Open Questions

- [x] Academic or General Training? → **Academic**
- [x] Target band? → **7.0**
- [ ] Current level (estimated)?
- [ ] Exam date?
- [ ] Use AI feedback (needs API key, a few $/month)?
- [ ] Single user only, or friends too?
