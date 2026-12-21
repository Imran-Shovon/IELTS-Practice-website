# Plan: Basic English (Grammar) section

This new section teaches English grammar from the foundations, starting with tenses. Each lesson has short exercises and IELTS tips that show where the grammar earns marks. Grammar accounts for about 25% of the Writing and Speaking scores ("Grammatical Range and Accuracy"), so this section supports both.

## 1. Where it lives

| Page | What it shows |
|---|---|
| **Sidebar / phone "More" menu** | A new **Grammar** item next to Daily words |
| **/grammar** | All lessons grouped into units, with progress for each |
| **/grammar/[lesson]** | One lesson: explanation, then exercises, then results |
| **/grammar/check** | An optional 30-question placement check that suggests which lessons to do first |
| **Today page** | A small "Next grammar lesson" card |

## 2. What it covers (about 34 lessons in 6 units)

| Unit | Lessons |
|---|---|
| **1. Tenses** (12) | Present simple, continuous, perfect and perfect continuous; the same four for the past; the same four for the future. The last lesson compares tenses that are easy to confuse, such as past simple vs present perfect |
| **2. Sentence building** (6) | Parts of speech; word order; subject–verb agreement; questions and negatives; simple, compound and complex sentences; run-ons and fragments |
| **3. Nouns and articles** (5) | a / an / the / no article; countable and uncountable nouns; quantifiers (much, many, few, little); pronouns; possessives |
| **4. Verb patterns** (6) | Modals; passive voice; conditionals (zero to third, plus mixed); gerund vs infinitive; reported speech; phrasal verbs |
| **5. Describing and connecting** (4) | Comparatives and superlatives; relative clauses (who, which, that); prepositions of time and place; linking words |
| **6. Writing mechanics** (1–2) | Punctuation (commas, apostrophes); capital letters |

## 3. What each lesson looks like

```
┌ Present perfect ─────────────────── Unit 1 · 6 of 12 ┐
│ When to use it      timeline: past ──●──── now       │
│ Form                have/has + past participle       │
│ বাংলায়: অতীতে শুরু হয়ে এখনও প্রাসঙ্গিক কাজ            │
│ Examples (5, with audio)                             │
│ ⚠ Common mistakes for Bangla speakers                │
│   ✗ I have seen him yesterday → ✓ I saw him yesterday │
│ IELTS tip: Task 2 — "Many countries have introduced…" │
├──────────────────────────────────────────────────────┤
│ Practice (12 questions)                    [Start]   │
└──────────────────────────────────────────────────────┘
```

### Explanation
- **Language:** explanations are in English, with a short **Bangla note** (as in Daily words).
- **Common mistakes for Bangla speakers**, each shown with the fix. For example:
  - leaving out articles: "I am student" → "I am a student";
  - subject–verb agreement: "He go" → "He goes";
  - "I am agree" → "I agree";
  - "discuss about" → "discuss".
- **IELTS tips** show where the grammar is used in the test. For example:
  - Task 1 uses the past simple for past data, and "is expected to…" for future figures;
  - Speaking Part 2 tells a story in the past.

### Exercises
Each lesson has 10–15 exercises of five types:

1. Choose the correct form.
2. Fill the gap (type the verb form).
3. Find and correct the mistake.
4. Rewrite the sentence (for example, active → passive).
5. Put the words in order.

- **Marking:** instant. Each answer is explained, and every valid alternative is accepted.
- **Optional AI check:** "Write 3 sentences of your own using this grammar." The AI corrects them using your Claude or Gemini key from Settings. This is the only part that uses AI.

## 4. Progress and review
- **Lesson status:** each lesson shows **not started**, **in progress** or **mastered** (80% or more), plus your best score.
- **Grammar review:** questions you got wrong come back a few days later in a short review, so weak points keep coming back until they stick.
- **Progress page:** gets a new "Grammar" row.

## 5. How it will be built
- **Lesson content:** stored in code files, like the Listening/Reading drills, so lessons can be added without database changes. Every answer is checked automatically before it goes live.
- **Database:** one new table records attempts and answers.
  - **This needs a production database change**, which requires your approval for that one command, as it did for Daily words.
- **Before deploying:** type check, lint, build, and a browser test at phone and desktop sizes.

## 6. Phases

### Phase 1 — done
- The Grammar section, the lesson page and all five exercise types.
- Lessons: **Unit 1 (all 12 tenses)**, plus articles and subject–verb agreement.
- Progress tracking.
- Deploy.

### Phase 2 — done (36 lessons; missed questions return for review after about a day)
- **Units 2–6.**
- **The placement check.**
- **Grammar review.**
- **The AI-checked writing exercise.**
- **The Today card.**
- Deploy.
