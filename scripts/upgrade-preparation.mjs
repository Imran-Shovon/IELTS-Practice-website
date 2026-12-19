import { readFile } from "node:fs/promises";
import { createClient } from "@libsql/client";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

// Default intentionally upgrades only the workspace database. --configured opts
// into the database selected by DRIZZLE_ENV_FILE / .env.local for deployment.
export async function upgradePreparation(client) {
  const sql = await readFile(
    new URL("../migrations/20261219_preparation.sql", import.meta.url),
    "utf8",
  );
  const tx = await client.transaction("write");
  try {
    for (const statement of sql
      .split("--> statement-breakpoint")
      .map((s) => s.trim())
      .filter(Boolean)) {
      const alter = statement.match(/^ALTER TABLE (\w+) ADD COLUMN (\w+)/);
      if (alter) {
        const columns = await tx.execute(`PRAGMA table_info(${alter[1]})`);
        if (!columns.rows.length)
          throw new Error(
            `Missing base table ${alter[1]}. Run npm run db:push on a fresh database first.`,
          );
        if (columns.rows.some((row) => row.name === alter[2])) continue;
      }
      await tx.execute(statement);
    }
    await tx.commit();
  } catch (error) {
    await tx.rollback();
    throw error;
  }
}
if (
  process.argv[1] &&
  fileURLToPath(import.meta.url) === resolve(process.argv[1])
) {
  if (process.argv.includes("--configured"))
    process.loadEnvFile(process.env.DRIZZLE_ENV_FILE || ".env.local");
  const client = createClient({
    url: process.argv.includes("--configured")
      ? process.env.TURSO_DATABASE_URL ||
        process.env.DATABASE_URL ||
        "file:local.db"
      : "file:local.db",
    authToken: process.argv.includes("--configured")
      ? process.env.TURSO_AUTH_TOKEN || process.env.DATABASE_AUTH_TOKEN
      : undefined,
  });
  try {
    await upgradePreparation(client);
    console.log(
      "Preparation schema upgraded. Existing study records preserved.",
    );
  } finally {
    client.close();
  }
}
