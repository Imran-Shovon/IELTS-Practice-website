// Creates the translate_progress table (Bangla → English practice) without touching other tables.
// (drizzle-kit push --force can delete rows: never use it for schema changes.)
// Usage: node scripts/add-translate-progress.mjs [env-file]   (default .env.local)
import { createClient } from "@libsql/client";

process.loadEnvFile(process.argv[2] ?? ".env.local");
const db = createClient({
  url: process.env.TURSO_DATABASE_URL ?? process.env.DATABASE_URL ?? "file:local.db",
  authToken: process.env.TURSO_AUTH_TOKEN ?? process.env.DATABASE_AUTH_TOKEN,
});

const users = async () => Number((await db.execute("select count(*) as n from users")).rows[0].n);
const before = await users();
const exists = (await db.execute("select name from sqlite_master where type='table' and name='translate_progress'")).rows.length > 0;
if (exists) {
  console.log(`translate_progress already exists. Accounts: ${before}. Nothing to do.`);
} else {
  await db.batch(
    [
      "CREATE TABLE `translate_progress` (`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL, `user_id` integer NOT NULL, `item_id` text NOT NULL, `status` text NOT NULL, `updated_at` integer DEFAULT (unixepoch()) NOT NULL, FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade)",
      "CREATE UNIQUE INDEX `translate_progress_user_item_idx` ON `translate_progress` (`user_id`,`item_id`)",
    ],
    "write",
  );
  const after = await users();
  console.log(`Created translate_progress. Accounts before: ${before}, after: ${after}.`);
  if (after !== before) process.exitCode = 1;
}
db.close();
