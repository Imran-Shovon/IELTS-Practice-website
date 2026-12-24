"use server";

import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { users } from "@/db/schema";
import { SUPERADMIN_EMAIL } from "@/lib/admin";
import { verifySessionAllowingPasswordChange } from "@/lib/dal";
import { hashPassword, verifyPassword } from "@/lib/password";
import { MAX_PASSWORD, passwordProblems } from "@/lib/password-rules";
import { createSession, deleteSession } from "@/lib/session";
import { SIGNUP_ENABLED } from "@/lib/features";

export type AuthState =
  | { error?: string; fieldErrors?: Record<string, string[] | undefined>; ok?: boolean }
  | undefined;

const SignupSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name"),
  email: z.email("Please enter a valid email").trim().toLowerCase(),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(MAX_PASSWORD, `Password must be at most ${MAX_PASSWORD} characters`),
});

const LoginSchema = z.object({
  email: z.email("Please enter a valid email").trim().toLowerCase(),
  password: z.string().min(1, "Please enter your password"),
});

export async function signup(
  _state: AuthState,
  formData: FormData,
): Promise<AuthState> {
  if (!SIGNUP_ENABLED) {
    return { error: "Sign-up is closed. Ask the admin to create an account for you." };
  }
  const parsed = SignupSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors };
  }
  const { name, email, password } = parsed.data;

  const existing = await db.query.users.findFirst({
    where: eq(users.email, email),
    columns: { id: true },
  });
  // The super admin address can never be claimed through public sign-up.
  if (existing || email === SUPERADMIN_EMAIL) return { error: "An account with this email already exists." };

  const [user] = await db
    .insert(users)
    .values({ name, email, passwordHash: await hashPassword(password) })
    .returning({ id: users.id });

  await createSession(user.id);
  redirect("/settings?welcome=1");
}

export async function login(
  _state: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const parsed = LoginSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors };
  }
  const { email, password } = parsed.data;

  const user = await db.query.users.findFirst({
    where: eq(users.email, email),
    columns: { id: true, passwordHash: true, mustChangePassword: true },
  });
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return { error: "Incorrect email or password." };
  }

  await createSession(user.id);
  redirect(user.mustChangePassword ? "/change-password" : "/");
}

export async function logout() {
  await deleteSession();
  redirect("/login");
}

const ChangePasswordSchema = z.object({
  current: z.string().max(MAX_PASSWORD).optional(),
  password: z.string().max(MAX_PASSWORD, `At most ${MAX_PASSWORD} characters`),
  confirm: z.string().max(MAX_PASSWORD),
});

/**
 * Sets a new strong password. Accounts created by the super admin come here
 * on first login (no current password needed: they just logged in with it).
 * Everyone else must give their current password.
 */
export async function changePassword(_state: AuthState, formData: FormData): Promise<AuthState> {
  const { userId, mustChangePassword } = await verifySessionAllowingPasswordChange();
  const parsed = ChangePasswordSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { fieldErrors: z.flattenError(parsed.error).fieldErrors };
  const { current = "", password, confirm } = parsed.data;

  const user = await db.query.users.findFirst({
    where: eq(users.id, userId),
    columns: { passwordHash: true },
  });
  if (!user) redirect("/api/auth/signout");
  if (!mustChangePassword && !(await verifyPassword(current, user.passwordHash)))
    return { fieldErrors: { current: ["Your current password is not correct."] } };

  const problems = passwordProblems(password);
  if (problems.length) return { fieldErrors: { password: problems.map((p) => `Missing: ${p.toLowerCase()}`) } };
  if (password !== confirm) return { fieldErrors: { confirm: ["The two passwords do not match."] } };
  if (await verifyPassword(password, user.passwordHash))
    return { fieldErrors: { password: ["Choose a password different from your old one."] } };

  await db
    .update(users)
    .set({ passwordHash: await hashPassword(password), mustChangePassword: false })
    .where(eq(users.id, userId));
  await createSession(userId);
  // From the dialog: stay on the page and show a success message.
  if (!mustChangePassword && formData.get("inline") === "1") return { ok: true };
  redirect("/");
}
