/* eslint-disable @typescript-eslint/no-require-imports -- Next CLI uses a CommonJS entry point. */
// Local browser-test server: AI calls are disabled for the test process.
process.loadEnvFile(".env.local");
const target =
  process.env.TURSO_DATABASE_URL || process.env.DATABASE_URL || "file:local.db";
if (!target.startsWith("file:"))
  throw Error("Browser tests require a local database.");
for (const key of [
  "ANTHROPIC_API_KEY",
  "ANTHROPIC_AUTH_TOKEN",
  "GEMINI_API_KEY",
  "GOOGLE_API_KEY",
])
  process.env[key] = "";
process.env.AI_ENABLED = "false";
const mode = process.argv.includes("--dev") ? "dev" : "start";
if (mode === "dev") process.env.PREPARATION_TEST_SERVER = "true";
process.argv = [
  process.execPath,
  require.resolve("next/dist/bin/next"),
  mode,
  "--port",
  "3101",
  "--hostname",
  "127.0.0.1",
];
require("next/dist/bin/next");
