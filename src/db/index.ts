import "server-only";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schema";

// Local: file:local.db  |  Production: Turso (libsql://…), e.g. from the
// Vercel Marketplace integration, which sets TURSO_DATABASE_URL / TURSO_AUTH_TOKEN.
export const db = drizzle({
  connection: {
    url: process.env.TURSO_DATABASE_URL ?? process.env.DATABASE_URL ?? "file:local.db",
    authToken: process.env.TURSO_AUTH_TOKEN ?? process.env.DATABASE_AUTH_TOKEN,
  },
  schema,
});
