import { defineConfig } from "drizzle-kit";

// DRIZZLE_ENV_FILE lets you target production, e.g. a file from `vercel env pull`.
process.loadEnvFile?.(process.env.DRIZZLE_ENV_FILE ?? ".env.local");

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "turso",
  dbCredentials: {
    url: process.env.TURSO_DATABASE_URL ?? process.env.DATABASE_URL ?? "file:local.db",
    authToken: process.env.TURSO_AUTH_TOKEN ?? process.env.DATABASE_AUTH_TOKEN,
  },
});
