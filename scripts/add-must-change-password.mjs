// Adds users.must_change_password without touching any rows.
// (drizzle-kit push --force would run "delete from users" first: never use it for this.)
// Usage: node scripts/add-must-change-password.mjs [env-file]   (default .env.local)
import { createClient } from "@libsql/client";

process.loadEnvFile(process.argv[2] ?? ".env.local");
const db = createClient({
  url: process.env.TURSO_DATABASE_URL ?? process.env.DATABASE_URL ?? "file:local.db",
  authToken: process.env.TURSO_AUTH_TOKEN ?? process.env.DATABASE_AUTH_TOKEN,
});

const count = async () => Number((await db.execute("select count(*) as n from users")).rows[0].n);
const before = await count();
const cols = (await db.execute("pragma table_info(users)")).rows.map((r) => r.name);
if (cols.includes("must_change_password")) {
  console.log(`Column already exists. Accounts: ${before}. Nothing to do.`);
} else {
  await db.execute("ALTER TABLE users ADD COLUMN must_change_password integer DEFAULT false NOT NULL");
  const after = await count();
  console.log(`Added must_change_password. Accounts before: ${before}, after: ${after}.`);
  if (after !== before) process.exitCode = 1;
}
db.close();
