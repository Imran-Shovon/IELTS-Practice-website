/* eslint-disable @typescript-eslint/no-require-imports -- Node browser test harness. */
// Run against scripts/serve-preparation-test.cjs with a local database.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
const { createClient } = require("@libsql/client");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
require.extensions[".ts"] = (module, filename) => module._compile(
  ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText, filename,
);
const { MOCK_EXAM_MATERIAL_BY_KEY, getMockExam } = require("../src/lib/mock-exams.ts");
process.loadEnvFile(".env.local");
const url = process.env.TURSO_DATABASE_URL || process.env.DATABASE_URL || "file:local.db";
if (!url.startsWith("file:")) throw Error("Browser tests require a local database.");
const db = createClient({ url });
const origin = process.env.TEST_ORIGIN || "http://127.0.0.1:3101";
const userIds = [];
let browser;
let page;
const loadExam = async (id) => (await db.execute({ sql: "SELECT * FROM exam_sessions WHERE id=?", args: [id] })).rows[0];

(async () => {
  try {
    browser = await chromium.launch({ channel: "msedge", headless: true });
    const { SignJWT } = await import("jose");
    for (const testType of ["academic", "general"]) {
      const result = await db.execute({
        sql: "INSERT INTO users(name,email,password_hash,test_type) VALUES(?,?,?,?) RETURNING id",
        args: ["Exam browser test", `exam-${Date.now()}-${testType}@example.invalid`, "disabled", testType],
      });
      const userId = Number(result.rows[0].id);
      userIds.push(userId);
      const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
      // Speaking should use typed answers and should not call browser speech services.
      await context.addInitScript(() => {
        window.SpeechRecognition = undefined;
        window.webkitSpeechRecognition = undefined;
        window.speechSynthesis.speak = (utterance) => setTimeout(() => utterance.onend?.(), 0);
      });
      const token = await new SignJWT({ userId }).setProtectedHeader({ alg: "HS256" })
        .setExpirationTime("1h").sign(new TextEncoder().encode(process.env.SESSION_SECRET));
      await context.addCookies([{ name: "session", value: token, url: origin, httpOnly: true }]);
      page = await context.newPage();
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(`${origin}/exam`);
      await page.getByRole("button", { name: "Start Mock Test 40", exact: true }).waitFor();
      assert.equal(await page.getByRole("button", { name: /^Start Mock Test \d+$/ }).count(), 40);
      assert.equal(await page.locator("select").count(), 0);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await page.getByRole("button", { name: "Start Mock Test 40", exact: true }).click();
      await page.waitForURL(/\/exam\/\d+$/);
      const examId = Number(page.url().split("/").at(-1));
      const mock = getMockExam(40, testType);
      await page.getByRole("heading", { name: "Mock Test 40", exact: true }).waitFor();
      for (const section of ["Listening", "Reading", "Writing"]) {
        assert.equal(await page.getByRole("button", { name: `Start ${section}`, exact: true }).isEnabled(), true);
      }
      assert.equal(await page.getByRole("link", { name: "Start Speaking", exact: true }).getAttribute("href"), "/speaking/mock?mock=40");
      let exam = await loadExam(examId);
      assert.equal(exam.stage, -1);
      assert.equal(exam.listening_key, mock.listeningKey);
      assert.equal(exam.reading_key, mock.readingKey);
      assert.equal(exam.task1_prompt, mock.task1Prompt);
      assert.equal(exam.task2_prompt, mock.task2Prompt);

      // Taking Writing first must not mark the other sections completed.
      await page.getByRole("button", { name: "Start Writing", exact: true }).click();
      await page.getByLabel("Task 1 essay", { exact: true }).waitFor();
      exam = await loadExam(examId);
      const started = exam.phase_started_at;
      assert.equal(exam.stage, 2);
      await page.getByRole("link", { name: "Choose sections", exact: true }).click();
      await page.getByRole("link", { name: "Resume Writing", exact: true }).waitFor();
      assert.equal(await page.getByRole("button", { name: "Start Reading", exact: true }).isDisabled(), true);
      await page.getByRole("link", { name: "Resume Writing", exact: true }).click();
      await page.getByLabel("Task 1 essay", { exact: true }).fill("My Task 1 response.");
      await page.getByLabel("Task 2 essay", { exact: true }).fill("My Task 2 response.");
      await page.reload();
      assert.equal(await page.getByLabel("Task 1 essay", { exact: true }).inputValue(), "My Task 1 response.");
      assert.equal((await loadExam(examId)).phase_started_at, started);
      await page.getByRole("button", { name: "Finish section", exact: true }).click();
      await page.getByRole("button", { name: "Submit section", exact: true }).click();
      await page.getByRole("link", { name: "Review Writing Task 1", exact: true }).waitFor();
      exam = await loadExam(examId);
      assert.equal(exam.stage, -1);
      assert.equal(exam.completed, 0);
      assert.equal(exam.listening_attempt_id, null);
      assert.equal(exam.reading_attempt_id, null);

      for (const [title, key] of [["Reading", mock.readingKey], ["Listening", mock.listeningKey]]) {
        await page.getByRole("button", { name: `Start ${title}`, exact: true }).click();
        const inputs = page.locator('input[maxlength="500"]');
        await inputs.first().waitFor();
        assert.equal(await inputs.count(), 40);
        const material = MOCK_EXAM_MATERIAL_BY_KEY.get(key);
        for (let i = 0; i < 40; i++) await inputs.nth(i).fill(material.content.questions[i].answers[0]);
        await page.reload();
        assert.equal(await inputs.first().inputValue(), material.content.questions[0].answers[0]);
        await page.getByRole("button", { name: "Finish section", exact: true }).click();
        await page.getByRole("button", { name: "Submit section", exact: true }).click();
        await page.getByRole("link", { name: `Review ${title}`, exact: true }).waitFor();
      }
      exam = await loadExam(examId);
      assert.equal(exam.completed, 1);
      assert.equal(exam.stage, -1);
      const scores = (await db.execute({
        sql: "SELECT score,total,test_type FROM exercise_attempts WHERE id IN (?,?)",
        args: [exam.listening_attempt_id, exam.reading_attempt_id],
      })).rows;
      assert.equal(scores.length, 2);
      assert.ok(scores.every((s) => s.score === 40 && s.total === 40 && s.test_type === testType));
      await page.reload();
      await page.getByRole("link", { name: "Review Listening", exact: true }).waitFor();
      assert.equal(await page.getByRole("button", { name: /^Start (Listening|Reading|Writing)$/ }).count(), 0);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));

      await page.getByRole("link", { name: "Start Speaking", exact: true }).click();
      await page.getByRole("heading", { name: "Mock Test 40: Speaking", exact: true }).waitFor();
      await page.getByRole("button", { name: "Start mock test", exact: true }).click();
      await page.getByText("Can you tell me your full name, please?", { exact: false }).waitFor();
      const speaking = (await db.execute({ sql: "SELECT cue_card FROM mock_tests WHERE user_id=? ORDER BY id DESC LIMIT 1", args: [userId] })).rows[0];
      assert.equal(speaking.cue_card, mock.cueCard);
      await page.goto(`${origin}/exam`);
      await page.getByRole("button", { name: "Start Mock Test 1", exact: true }).click();
      await page.waitForURL(/\/exam\/\d+$/);
      await page.getByRole("heading", { name: "Mock Test 1", exact: true }).waitFor();
      assert.notEqual(Number(page.url().split("/").at(-1)), examId);
      assert.deepEqual(errors, []);
      console.log(`PASS ${testType}: 40 tests, select Mock 40/1, Writing first, resume, section results, 40/40 grading, fixed Speaking cue, mobile layout`);
      await context.close();
    }
  } catch (error) {
    if (page && !page.isClosed()) console.error("Failure page:", page.url(), (await page.locator("main").innerText()).slice(-1800));
    throw error;
  } finally {
    if (browser) await browser.close();
    for (const id of userIds) {
      for (const table of ["exam_sessions", "exercise_attempts", "practice_tests", "writing_entries", "study_sessions", "mock_tests"])
        await db.execute({ sql: `DELETE FROM ${table} WHERE user_id=?`, args: [id] });
      await db.execute({ sql: "DELETE FROM users WHERE id=?", args: [id] });
    }
    db.close();
  }
})().catch((error) => { console.error(error); process.exitCode = 1; });
