"use server";

import { revalidatePath } from "next/cache";
import { eq, is } from "drizzle-orm";
import { SQLiteTable, type SQLiteColumn } from "drizzle-orm/sqlite-core";
import { z } from "zod";
import { db } from "@/db";
import * as schema from "@/db/schema";
import { users } from "@/db/schema";
import { currentSuperAdmin, SUPERADMIN_EMAIL } from "@/lib/admin";
import { hashPassword } from "@/lib/password";
import { MAX_PASSWORD, passwordProblems } from "@/lib/password-rules";

/** Every table that holds per-user data (it has a userId column). */
const USER_TABLES = (Object.values(schema) as unknown[]).filter(
  (t): t is SQLiteTable & { userId: SQLiteColumn } => is(t, SQLiteTable) && "userId" in (t as object),
);

export type CreateAccountState =
  | {
      error?: string;
      fieldErrors?: Record<string, string[] | undefined>;
      created?: { name: string; email: string };
    }
  | undefined;

const CreateSchema = z.object({
  name: z.string().trim().min(1, "Enter the full name").max(100, "At most 100 characters"),
  email: z.email("Enter a valid email").trim().toLowerCase().max(200),
  password: z.string().max(MAX_PASSWORD, `At most ${MAX_PASSWORD} characters`),
});

/** Super admin only: creates an account that must change its password on first login. */
export async function createAccount(_state: CreateAccountState, formData: FormData): Promise<CreateAccountState> {
  if (!(await currentSuperAdmin())) return { error: "Only the super admin can create accounts." };

  const parsed = CreateSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { fieldErrors: z.flattenError(parsed.error).fieldErrors };
  const { name, email, password } = parsed.data;

  const problems = passwordProblems(password);
  if (problems.length) return { fieldErrors: { password: problems.map((p) => `Missing: ${p.toLowerCase()}`) } };

  const existing = await db.query.users.findFirst({ where: eq(users.email, email), columns: { id: true } });
  if (existing || email === SUPERADMIN_EMAIL) return { fieldErrors: { email: ["An account with this email already exists."] } };

  await db.insert(users).values({
    name,
    email,
    passwordHash: await hashPassword(password),
    mustChangePassword: true,
  });
  revalidatePath("/admin");
  return { created: { name, email } };
}

/** Super admin only: deletes an account and all of its data (never the super admin's own). */
export async function deleteAccount(id: number): Promise<{ error: string } | { ok: true }> {
  const admin = await currentSuperAdmin();
  if (!admin) return { error: "Only the super admin can delete accounts." };
  if (!Number.isInteger(id)) return { error: "Unknown account." };
  if (id === admin.id) return { error: "You can't delete your own account." };

  const target = await db.query.users.findFirst({ where: eq(users.id, id), columns: { email: true } });
  if (!target) return { error: "That account no longer exists." };
  if (target.email === SUPERADMIN_EMAIL) return { error: "The super admin account can't be deleted." };

  // Delete the data explicitly too: SQLite only cascades when foreign keys are switched on.
  const [first, ...rest] = USER_TABLES.map((t) => db.delete(t).where(eq(t.userId, id)));
  await db.batch([first, ...rest, db.delete(users).where(eq(users.id, id))]);
  revalidatePath("/admin");
  return { ok: true };
}
