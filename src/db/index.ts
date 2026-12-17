import "server-only";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schema";

// Local: file:local.db  |  Production: Turso (libsql://...) + DATABASE_AUTH_TOKEN
export const db = drizzle({
  connection: {
    url: process.env.DATABASE_URL ?? "file:local.db",
    authToken: process.env.DATABASE_AUTH_TOKEN,
  },
  schema,
});
