/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS test harness. */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
const { createClient } = require("@libsql/client");
const Module = require("node:module");
const path = require("node:path");
const { getTableColumns, getTableName } = require("drizzle-orm");
// Exercise the actual TypeScript domain functions without adding a test runtime.
require.extensions[".ts"] = (module, filename) => {
  module._compile(
    ts.transpileModule(fs.readFileSync(filename, "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
      },
    }).outputText,
    filename,
  );
};
const {
  gradeAnswers,
  STARTER_EXERCISES,
  publicExercise,
} = require("../src/lib/practice.ts");
const { readinessBySkill } = require("../src/lib/readiness.ts");
const { buildStudyPlan } = require("../src/lib/study-plan.ts");
const { weightedWritingBand } = require("../src/lib/exam.ts");
const { mistakeReviewInterval } = require("../src/lib/srs.ts");
const { validImageData } = require("../src/lib/uploads.ts");
const schema = require("../src/db/schema.ts");
const { EXAM_MATERIALS, EXAM_MATERIAL_BY_KEY } = require("../src/lib/exam-materials.ts");
const { MOCK_EXAMS, MOCK_EXAM_MATERIALS, MOCK_EXAM_MATERIAL_BY_KEY, getMockExam, mockExamId } = require("../src/lib/mock-exams.ts");

test("40 numbered mocks have stable, distinct 40-question sections and fixed Writing and Speaking tasks", () => {
  assert.deepEqual(MOCK_EXAMS.map((m) => m.id), Array.from({ length: 40 }, (_, i) => i + 1));
  assert.equal(MOCK_EXAM_MATERIALS.length, 120);
  assert.equal(MOCK_EXAM_MATERIAL_BY_KEY.size, 120);
  for (const type of ["academic", "general"]) {
    const listeningSets = new Set();
    const readingSets = new Set();
    const writingSets = new Set();
    for (const { id } of MOCK_EXAMS) {
      const mock = getMockExam(id, type);
      assert.equal(mockExamId(mock.listeningKey), id);
      assert.deepEqual(getMockExam(id, type), mock);
      assert.ok(mock.task1Prompt.length >= 10 && mock.task2Prompt.length >= 10 && mock.cueCard.length >= 10);
      writingSets.add(mock.task1Prompt + mock.task2Prompt);
      for (const key of [mock.listeningKey, mock.readingKey]) {
        const exercise = MOCK_EXAM_MATERIAL_BY_KEY.get(key);
        assert.ok(exercise, key);
        assert.equal(exercise.content.questions.length, 40, key);
        const answers = exercise.content.questions.map((q) => q.answers[0]);
        assert.equal(gradeAnswers(exercise.content, answers).filter((q) => q.correct).length, 40);
        assert.equal(gradeAnswers(exercise.content, []).filter((q) => q.correct).length, 0);
        assert.ok(publicExercise(exercise).content.questions.every((q) => !("answers" in q) && !("explanation" in q)));
        if (exercise.skill === "listening") listeningSets.add(exercise.content.transcript);
        else {
          assert.equal(exercise.testType, type);
          readingSets.add(exercise.content.passage);
        }
      }
    }
    assert.equal(listeningSets.size, 40);
    assert.equal(readingSets.size, 40);
    assert.equal(writingSets.size, 40);
  }
  for (const id of [0, 41, -1, 1.5, NaN, Infinity]) assert.equal(getMockExam(id, "academic"), null);
  for (const key of ["custom-1", "mock-41-listening", "mock-0-listening", "mock-1-reading-academic"])
    assert.equal(mockExamId(key), null);
});

test("built-in exams offer complete, gradeable Listening and both Reading test types", () => {
  assert.equal(EXAM_MATERIAL_BY_KEY.size, EXAM_MATERIALS.length);
  for (const type of ["academic", "general"]) {
    assert.ok(EXAM_MATERIALS.some((e) => e.skill === "reading" && e.testType === type));
  }
  assert.ok(EXAM_MATERIALS.filter((e) => e.skill === "listening").length >= 3);
  for (const exercise of EXAM_MATERIALS) {
    assert.equal(exercise.content.questions.length, 40, exercise.key);
    const correct = exercise.content.questions.map((q) => {
      assert.ok(q.question && q.explanation && q.answers.length);
      return q.answers[0];
    });
    assert.equal(gradeAnswers(exercise.content, correct).filter((q) => q.correct).length, 40);
    assert.equal(gradeAnswers(exercise.content, []).filter((q) => q.correct).length, 0);
    for (const question of publicExercise(exercise).content.questions) {
      assert.equal("answers" in question, false);
      assert.equal("explanation" in question, false);
    }
    assert.equal("transcript" in publicExercise(exercise).content, false);
    if (exercise.skill === "listening") {
      assert.ok(exercise.content.transcript.includes("Narrator: Part 4."));
      assert.match(exercise.content.passage, /Questions 31–40/);
      assert.ok(exercise.content.questions[30].question.startsWith("Part 4:"));
    } else {
      assert.match(exercise.content.passage, /Questions 27–40/);
      assert.ok(exercise.content.questions[26].question.startsWith("Part 3:"));
    }
  }
  // Building full exams must not change the shorter source drills.
  const { readingP3 } = require("../src/lib/drills/reading-p3.ts");
  assert.ok(readingP3.every((e) => e.content.questions.length === 13));
});

test("answer grading accepts explicit alternatives and normalizes case/spacing without fuzzy credit", () => {
  const exercise = STARTER_EXERCISES.find((e) => e.key === "library-visit");
  const results = gradeAnswers(exercise.content, [
    " EIGHT ",
    "7:00",
    "Photography",
    " tuesday ",
    "twleve",
  ]);
  assert.deepEqual(
    results.map((r) => r.correct),
    [true, true, true, true, false],
  );
  assert.equal(results[4].answer, "twleve");
  assert.equal(
    gradeAnswers(exercise.content, []).filter((r) => r.correct).length,
    0,
  );
  assert.ok(!("answers" in publicExercise(exercise).content.questions[0]));
});
test("readiness ignores partial AI, stale scores, future scores, and different Reading test types", () => {
  const base = {
    skill: "reading",
    scope: "full",
    assessment: "practice",
    testType: "academic",
    source: "Book",
  };
  const results = [
    { ...base, date: "2026-12-19", band: 6 },
    { ...base, date: "2026-12-18", band: 7 },
    { ...base, date: "2026-12-17", band: 8 },
    { ...base, date: "2026-12-16", band: 9 },
    { ...base, date: "2026-12-19", band: 9, scope: "exercise" },
    { ...base, date: "2026-12-19", band: 9, assessment: "ai_partial" },
    { ...base, date: "2026-12-19", band: 9, testType: "general" },
    {
      ...base,
      date: "2026-12-19",
      band: 9,
      source: "Writing practice #4 (AI-graded)",
    },
    { ...base, date: "2026-10-01", band: 9 },
    { ...base, date: "2026-12-20", band: 9 },
  ];
  const reading = readinessBySkill(results, "2026-12-19", "academic").find(
    (s) => s.skill === "reading",
  );
  assert.equal(reading.band, 7);
  assert.equal(reading.count, 3);
  assert.equal(reading.date, "2026-12-19");
  assert.equal(
    readinessBySkill(results, "2027-03-01", "academic")[1].band,
    null,
  );
});
test("weekly plan respects every daily time budget and rest day", () => {
  const budgets = [10, 25, 0, 150, 45, 720, 60];
  const plan = buildStudyPlan(
    "2026-12-19",
    budgets,
    "reading",
    "Matching headings",
    true,
  );
  for (let i = 0; i < 7; i++) {
    const date = new Date(Date.UTC(2026, 11, 19 + i))
      .toISOString()
      .slice(0, 10);
    assert.equal(
      plan.filter((t) => t.date === date).reduce((n, t) => n + t.minutes, 0),
      budgets[i],
    );
  }
  assert.ok(plan.every((t) => t.minutes > 0 && t.href.startsWith("/")));
  assert.ok(plan.some((t) => t.title.includes("Matching headings")));
});
test("Writing weighting and mistake spacing handle boundary cases", () => {
  assert.equal(weightedWritingBand(6, 7.5), 7);
  assert.equal(weightedWritingBand(9, 9), 9);
  let interval = 0;
  const progression = [];
  for (let i = 0; i < 5; i++) {
    interval = mistakeReviewInterval(interval, true);
    progression.push(interval);
  }
  assert.deepEqual(progression, [1, 3, 7, 15, 30]);
  assert.equal(mistakeReviewInterval(30, false), 1);
});
test("Writing upload validation rejects executable images and oversized data", () => {
  assert.equal(validImageData("data:image/png;base64,aGVsbG8="), true);
  assert.equal(validImageData("data:image/svg+xml;base64,aGVsbG8="), false);
  assert.equal(validImageData("https://example.com/chart.png"), false);
  assert.equal(
    validImageData("data:image/png;base64," + "a".repeat(950000)),
    false,
  );
});

test("both AI providers receive uploaded visuals and the correct General Training task context", async () => {
  const feedback = {
    overallBand: 6,
    criteria: {
      taskResponse: { band: 6, comment: "Check the task." },
      coherenceCohesion: { band: 6, comment: "Check linking." },
      lexicalResource: { band: 6, comment: "Check vocabulary." },
      grammaticalRange: { band: 6, comment: "Check grammar." },
    },
    summary: "Practice feedback",
    strengths: [],
    improvements: [],
    corrections: [],
    vocabularyUpgrades: [],
  };
  const captured = {};
  class FakeAnthropic {
    constructor() {
      this.beta = {
        messages: {
          parse: async (request) => {
            captured.anthropic = request;
            return { stop_reason: "end_turn", parsed_output: feedback };
          },
        },
      };
    }
  }
  class FakeGemini {
    constructor() {
      this.models = {
        generateContent: async (request) => {
          captured.gemini = request;
          return {
            candidates: [{ finishReason: "STOP" }],
            text: JSON.stringify(feedback),
          };
        },
      };
    }
  }
  const filename = path.resolve(__dirname, "../src/lib/ai.ts");
  const aiModule = new Module(filename, module);
  aiModule.paths = Module._nodeModulePaths(path.dirname(filename));
  aiModule.require = (specifier) =>
    specifier === "server-only"
      ? {}
      : specifier === "@anthropic-ai/sdk"
        ? FakeAnthropic
        : specifier === "@google/genai"
          ? { GoogleGenAI: FakeGemini, ApiError: class extends Error {} }
          : require(specifier);
  aiModule._compile(
    ts.transpileModule(fs.readFileSync(filename, "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
        esModuleInterop: true,
      },
    }).outputText,
    filename,
  );
  const image = "data:image/png;base64,aGVsbG8=";
  const input = {
    taskType: "task1",
    testType: "general",
    prompt: "Write a letter to your friend.",
    essay: "Dear friend, here is my advice.",
    wordCount: 7,
    minutes: 20,
    targetBand: 7,
    image,
  };
  for (const provider of ["anthropic", "gemini"])
    await aiModule.exports.evaluateWriting(
      { provider, apiKey: "mock", source: "settings" },
      input,
    );
  assert.equal(
    captured.anthropic.messages[0].content[0].source.data,
    "aGVsbG8=",
  );
  assert.match(
    captured.anthropic.messages[0].content[1].text,
    /General Training Writing Task 1/,
  );
  assert.equal(captured.gemini.contents[1].inlineData.mimeType, "image/png");
  assert.match(captured.gemini.config.systemInstruction, /letter/);
});
test("database upgrade is additive, preserves records, classifies legacy AI results, and can run twice", async () => {
  const { upgradePreparation } =
    await import("../scripts/upgrade-preparation.mjs");
  const client = createClient({ url: "file::memory:" });
  try {
    await client.batch(
      [
        "CREATE TABLE users(id integer PRIMARY KEY)",
        "CREATE TABLE practice_tests(id integer PRIMARY KEY, user_id integer, source text, band real)",
        "CREATE TABLE writing_entries(id integer PRIMARY KEY, essay text)",
        "CREATE TABLE speaking_entries(id integer PRIMARY KEY, transcript text)",
        "CREATE TABLE mistakes(id integer PRIMARY KEY, description text)",
        "INSERT INTO users VALUES(1)",
        "INSERT INTO practice_tests VALUES(1,1,'Writing practice #1 (Task 2, AI-graded)',7)",
        "INSERT INTO practice_tests VALUES(2,1,'Cambridge test',6.5)",
        "INSERT INTO writing_entries VALUES(1,'Keep this essay')",
      ],
      "write",
    );
    await upgradePreparation(client);
    await upgradePreparation(client);
    for (const table of [
      schema.exercises,
      schema.exerciseAttempts,
      schema.planTasks,
      schema.examSessions,
    ]) {
      const actual = (
        await client.execute(`PRAGMA table_info(${getTableName(table)})`)
      ).rows
        .map((column) => column.name)
        .sort();
      assert.deepEqual(
        actual,
        Object.values(getTableColumns(table))
          .map((column) => column.name)
          .sort(),
      );
    }
    assert.equal(
      (await client.execute("SELECT essay FROM writing_entries WHERE id=1"))
        .rows[0].essay,
      "Keep this essay",
    );
    const rows = (
      await client.execute(
        "SELECT scope,assessment FROM practice_tests ORDER BY id",
      )
    ).rows;
    assert.equal(rows[0].scope, "exercise");
    assert.equal(rows[0].assessment, "ai_partial");
    assert.equal(rows[1].scope, "full");
    await client.execute(
      "INSERT INTO plan_tasks(user_id,date,title,skill,minutes,href) VALUES(1,'2026-12-19','Review','reading',20,'/practice')",
    );
    assert.equal(
      (await client.execute("SELECT count(*) AS n FROM plan_tasks")).rows[0].n,
      1,
    );
  } finally {
    client.close();
  }
});
