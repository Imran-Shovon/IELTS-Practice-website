/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS browser test harness. */
// Run against scripts/serve-preparation-test.cjs. PLAYWRIGHT_MODULE can point
// to a cached Playwright installation without adding a runtime dependency.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { createClient } = require("@libsql/client");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
process.loadEnvFile(".env.local");
const url =
  process.env.TURSO_DATABASE_URL || process.env.DATABASE_URL || "file:local.db";
if (!url.startsWith("file:"))
  throw Error("Browser tests require a local database.");
const db = createClient({ url });
const origin = "http://127.0.0.1:3101";
const essay =
  "Public transport is important because it connects people with education and employment. A reliable service can reduce traffic and make daily journeys more affordable. Cities should invest in regular services while protecting access for people who live outside the centre.";
const userIds = [];
let browser;
let page;
async function rows(sql, args = []) {
  return (await db.execute({ sql, args })).rows;
}
async function signIn(context, userId) {
  const { SignJWT } = await import("jose");
  const token = await new SignJWT({ userId })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("1h")
    .sign(new TextEncoder().encode(process.env.SESSION_SECRET));
  await context.addCookies([
    { name: "session", value: token, url: origin, httpOnly: true },
  ]);
}
async function createUser(suffix) {
  const result = await db.execute({
    sql: "INSERT INTO users(name,email,password_hash,daily_goal_minutes) VALUES(?,?,?,?) RETURNING id",
    args: [
      "Preparation browser test",
      `preparation-test-${Date.now()}-${suffix}@example.invalid`,
      "test-account-disabled",
      30,
    ],
  });
  const id = Number(result.rows[0].id);
  userIds.push(id);
  return id;
}
(async () => {
  try {
    await db.execute("PRAGMA foreign_keys=ON");
    const userId = await createUser("owner");
    browser = await chromium.launch({
      channel: "msedge",
      headless: true,
      args: [
        "--use-fake-device-for-media-stream",
        "--use-fake-ui-for-media-stream",
      ],
    });
    const context = await browser.newContext({
      permissions: ["microphone"],
      viewport: { width: 1280, height: 900 },
    });
    // Do not contact an external speech recognition service in tests.
    await context.addInitScript(() => {
      window.SpeechRecognition = undefined;
      window.webkitSpeechRecognition = undefined;
    });
    await signIn(context, userId);
    page = await context.newPage();
    page.setDefaultTimeout(15000);
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (
        message.type() === "error" &&
        /uncached data|outside.*Suspense/.test(message.text())
      )
        errors.push(message.text());
    });

    await page.goto(`${origin}/practice/urban-trees`);
    await page.getByRole("button", { name: "Start timed practice" }).click();
    const readingAnswers = ["true", "false", "false", "b", "existing"];
    for (let i = 0; i < readingAnswers.length; i++)
      await page.locator(`#q-${i}`).fill(readingAnswers[i]);
    await page.reload();
    assert.equal(await page.locator("#q-0").inputValue(), "true");
    await page.getByRole("button", { name: "Finish and review" }).click();
    await page.waitForURL(/\/practice\/results\/\d+/);
    await page.getByRole("heading", { name: /4\/5/ }).waitFor();
    await page.getByRole("button", { name: "Save to mistake review" }).click();
    await page.getByText("Saved for review", { exact: true }).waitFor();
    await page.goto(`${origin}/mistakes/review`);
    await page
      .getByLabel("Your retry")
      .fill("Not Given. The study did not measure electricity bills.");
    await page.getByRole("button", { name: "Reveal correction" }).click();
    await page.getByRole("button", { name: "I got it right" }).click();
    await page.getByText("Review complete", { exact: true }).waitFor();
    const reviewed = await rows(
      "SELECT review_count,interval_days,last_retry FROM mistakes WHERE user_id=?",
      [userId],
    );
    assert.equal(reviewed[0].review_count, 1);
    assert.equal(reviewed[0].interval_days, 1);
    console.log(
      "PASS timed practice, reload recovery, answer review, scheduled mistake retry",
    );

    await page.goto(`${origin}/practice/new`);
    await page
      .getByLabel("Title", { exact: true })
      .fill("Custom reading browser test");
    await page
      .getByLabel("Passage or Listening instructions")
      .fill("The museum opens at nine and closes at five.");
    await page
      .getByLabel("Questions and answer key")
      .fill(
        "The museum opens at ___. | nine / 9 | The passage says nine. | Completion",
      );
    await page.getByRole("button", { name: "Save material" }).click();
    await page.waitForURL(/\/practice\/custom-\d+/);
    console.log("PASS importing custom practice material");

    await page.goto(`${origin}/writing/new`);
    await page
      .getByRole("button", { name: "Task 1 (20 min)", exact: true })
      .click();
    await page.getByLabel("Visual type").selectOption("internet-table");
    await page
      .getByText("Households with internet access (%)", { exact: true })
      .waitFor();
    await page.getByLabel("Visual type").selectOption("town-map");
    await page.getByText("Town centre · 2025", { exact: false }).waitFor();
    await page.locator('textarea[name="essay"]').fill(essay);
    await page.getByRole("button", { name: "Save essay", exact: true }).click();
    await page.waitForURL(/\/writing\/\d+$/);
    const originalId = Number(page.url().split("/").at(-1));
    await page.getByRole("link", { name: "Rewrite this essay" }).click();
    await page
      .locator('textarea[name="essay"]')
      .fill(
        essay + " These changes should be evaluated against clear evidence.",
      );
    await page.getByRole("button", { name: "Save essay", exact: true }).click();
    await page.waitForURL(/\/writing\/\d+$/);
    await page
      .getByText("Compare with your previous attempt", { exact: true })
      .waitFor();
    const revision = await rows(
      "SELECT revision_of FROM writing_entries WHERE user_id=? ORDER BY id DESC LIMIT 1",
      [userId],
    );
    assert.equal(revision[0].revision_of, originalId);
    console.log(
      "PASS Task 1 visuals, essay saving, rewrite lineage and comparison",
    );
    const feedback = {
      overallBand: 6,
      criteria: {
        grammaticalRange: { band: 6, comment: "Check subject–verb agreement." },
      },
      summary: "Practise the correction.",
      strengths: [],
      improvements: [],
      corrections: [
        {
          original: "He go to work",
          corrected: "He goes to work",
          explanation: "Use third-person singular agreement.",
        },
      ],
      vocabularyUpgrades: [
        { instead: "good transport", use: "reliable services" },
      ],
    };
    await db.execute({
      sql: "UPDATE writing_entries SET ai_band=6,ai_feedback=? WHERE id=? AND user_id=?",
      args: [JSON.stringify(feedback), originalId, userId],
    });
    await page.goto(`${origin}/writing/${originalId}`);
    await page
      .getByRole("button", { name: "Save as mistake", exact: true })
      .click();
    await page.getByText("Saved to mistake review", { exact: true }).waitFor();
    await page
      .getByRole("button", { name: "Add to vocabulary", exact: true })
      .click();
    await page
      .getByLabel("Meaning of reliable services", { exact: true })
      .fill("Services that consistently arrive and operate as expected.");
    await page
      .getByRole("button", { name: "Save phrase", exact: true })
      .click();
    await page.getByText("Added to vocabulary", { exact: true }).waitFor();
    assert.equal(
      Number(
        (
          await rows(
            "SELECT count(*) AS n FROM vocabulary WHERE user_id=? AND word='reliable services'",
            [userId],
          )
        )[0].n,
      ),
      1,
    );
    console.log("PASS feedback correction and vocabulary shortcuts");

    await page.goto(`${origin}/speaking/new`);
    await page
      .getByRole("button", { name: "Start speaking", exact: true })
      .click();
    await page.getByText("Recording", { exact: true }).waitFor();
    await page.waitForTimeout(1200);
    await page.getByRole("button", { name: "Stop", exact: true }).click();
    await page.locator("audio").waitFor();
    await page.getByLabel("Transcript", { exact: true }).fill(essay);
    await page
      .getByRole("button", { name: "Save answer", exact: true })
      .click();
    await page.waitForURL(/\/speaking\/\d+$/);
    const speakingId = Number(page.url().split("/").at(-1));
    const recording = await context.request.get(
      `${origin}/api/recordings/${speakingId}`,
    );
    assert.equal(recording.status(), 200);
    assert.ok((await recording.body()).length > 0);
    await page.getByRole("link", { name: "Retry this question" }).click();
    await page
      .getByLabel("Transcript", { exact: true })
      .fill(essay + " I would also make the service easier to understand.");
    await page
      .getByRole("button", { name: "Save answer", exact: true })
      .click();
    await page.waitForURL(/\/speaking\/\d+$/);
    await page
      .getByText("Compare with your previous attempt", { exact: true })
      .waitFor();
    const other = await browser.newContext();
    await signIn(other, await createUser("other"));
    assert.equal(
      (
        await other.request.get(`${origin}/api/recordings/${speakingId}`)
      ).status(),
      404,
    );
    await other.close();
    console.log(
      "PASS saved recording, speaking retry comparison, recording ownership checks",
    );

    await page.goto(`${origin}/plan`);
    for (let i = 0; i < 7; i++)
      await page.locator(`input[name="day${i}"]`).fill(i === 0 ? "30" : "0");
    await page.getByRole("button", { name: "Generate next 7 days" }).click();
    await page
      .getByText("Your plan is ready below.", { exact: true })
      .waitFor();
    assert.equal(
      Number(
        (
          await rows(
            "SELECT SUM(minutes) AS n FROM plan_tasks WHERE user_id=?",
            [userId],
          )
        )[0].n,
      ),
      30,
    );
    const firstTask = page
      .locator("form")
      .filter({ has: page.locator('input[name="done"]') })
      .first();
    await firstTask.locator('input[name="done"]').check();
    await firstTask.getByRole("button", { name: "Save", exact: true }).click();
    await page.getByRole("button", { name: "Generate next 7 days" }).click();
    assert.equal(
      Number(
        (
          await rows(
            "SELECT SUM(minutes) AS n FROM plan_tasks WHERE user_id=?",
            [userId],
          )
        )[0].n,
      ),
      30,
    );
    console.log("PASS daily plan budgets, completion and regeneration");

    const setKeys = [];
    for (const skill of ["listening", "reading"]) {
      const content = {
        passage: "Browser test material. Answer the practice questions below.",
        questions: Array.from({ length: 40 }, (_, i) => ({
          question: `Write the number ${i + 1}.`,
          answers: [String(i + 1)],
          explanation: "The instruction gives the required number.",
          type: "Completion",
        })),
      };
      const result = await db.execute({
        sql: "INSERT INTO exercises(user_id,title,skill,test_type,minutes,content) VALUES(?,?,?,'academic',30,?) RETURNING id",
        args: [userId, `Browser full ${skill}`, skill, JSON.stringify(content)],
      });
      setKeys.push(`custom-${result.rows[0].id}`);
    }
    // Preserve coverage for sessions created before the numbered catalog.
    const legacyExam = await db.execute({
      sql: "INSERT INTO exam_sessions(user_id,test_type,listening_key,reading_key,task1_prompt,task2_prompt) VALUES(?,'academic',?,?,?,?) RETURNING id",
      args: [userId, ...setKeys, "Summarise the information in this table.", "Discuss the advantages of public transport."],
    });
    const examId = Number(legacyExam.rows[0].id);
    await page.goto(`${origin}/exam/${examId}`);
    for (let i = 0; i < 40; i++)
      await page
        .locator('input[maxlength="500"]')
        .nth(i)
        .fill(String(i + 1));
    await page.reload();
    assert.equal(
      await page.locator('input[maxlength="500"]').first().inputValue(),
      "1",
    );
    await page
      .getByRole("button", { name: "Finish section", exact: true })
      .click();
    await page
      .getByRole("button", { name: "Submit and continue", exact: true })
      .click();
    await page.getByText("2/3 · Reading", { exact: true }).waitFor();
    await db.execute({
      sql: "UPDATE exam_sessions SET phase_started_at=unixepoch()-3601 WHERE id=? AND user_id=?",
      args: [examId, userId],
    });
    await page.reload();
    await page.getByText("3/3 · Writing", { exact: true }).waitFor();
    await page.getByLabel("Task 1 essay", { exact: true }).fill(essay);
    await page.getByLabel("Task 2 essay", { exact: true }).fill(essay);
    await page
      .getByRole("button", { name: "Finish section", exact: true })
      .click();
    await page
      .getByRole("button", { name: "Submit and continue", exact: true })
      .click();
    await page
      .getByRole("heading", { name: `Mock #${examId}: results`, exact: true })
      .waitFor();
    const exam = (
      await rows("SELECT * FROM exam_sessions WHERE id=?", [examId])
    )[0];
    assert.equal(exam.completed, 1);
    const scores = await rows(
      "SELECT score FROM exercise_attempts WHERE id IN (?,?) ORDER BY id",
      [exam.listening_attempt_id, exam.reading_attempt_id],
    );
    assert.deepEqual(
      scores.map((r) => r.score),
      [40, 0],
    );
    await db.execute({
      sql: "UPDATE writing_entries SET ai_band=CASE WHEN id=? THEN 6 ELSE 7.5 END WHERE user_id=? AND id IN (?,?)",
      args: [
        exam.task1_entry_id,
        userId,
        exam.task1_entry_id,
        exam.task2_entry_id,
      ],
    });
    await page.reload();
    await page.getByText(/Weighted Writing estimate: 7.0/).waitFor();
    console.log(
      "PASS full mock, section reload, timed advance, combined results and Writing weighting",
    );

    await db.execute({
      sql: "UPDATE users SET test_type='general' WHERE id=?",
      args: [userId],
    });
    await page.goto(`${origin}/writing/new`);
    await page
      .getByRole("button", { name: "Task 1 (20 min)", exact: true })
      .click();
    await page
      .getByText(/Write a letter/)
      .first()
      .waitFor();
    console.log("PASS General Training letter prompts");
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${origin}/practice`);
    await page.getByRole("radio", { name: "Dark", exact: true }).last().click();
    await page.waitForTimeout(250);
    assert.equal(
      await page
        .locator("html")
        .evaluate((el) => el.classList.contains("dark")),
      true,
    );
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    );
    fs.mkdirSync(".next/preparation-test", { recursive: true });
    await page.screenshot({
      path: ".next/preparation-test/mobile-dark.png",
      fullPage: true,
    });
    await page
      .getByRole("radio", { name: "Light", exact: true })
      .last()
      .click();
    await page.waitForTimeout(250);
    await page.screenshot({
      path: ".next/preparation-test/mobile-light.png",
      fullPage: true,
    });
    assert.deepEqual(errors, []);
    console.log("PASS mobile layout and both themes; no browser exceptions");
  } catch (error) {
    if (page && !page.isClosed()) {
      console.error(
        "Failure page:",
        page.url(),
        (await page.locator("#main").innerText()).slice(-2500),
      );
      console.error(
        "Invalid fields:",
        await page
          .locator("input:invalid,textarea:invalid,select:invalid")
          .evaluateAll((elements) =>
            elements.map((el) => ({
              name: el.name,
              reason: el.validationMessage,
            })),
          ),
      );
    }
    throw error;
  } finally {
    if (browser) await browser.close();
    for (const id of userIds) {
      for (const table of [
        "exam_sessions",
        "exercise_attempts",
        "exercises",
        "plan_tasks",
        "mistakes",
        "vocabulary",
        "practice_tests",
        "writing_entries",
        "speaking_entries",
        "study_sessions",
        "mock_tests",
      ])
        await db.execute({
          sql: `DELETE FROM ${table} WHERE user_id=?`,
          args: [id],
        });
      await db.execute({ sql: "DELETE FROM users WHERE id=?", args: [id] });
    }
    db.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
