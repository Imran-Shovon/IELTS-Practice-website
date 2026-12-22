import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { SESSION_COOKIE, decrypt } from "./session";

/**
 * Checks the session cookie and that its account still exists.
 * No cookie: /login. Account deleted: sign out (clears the stale cookie).
 */
export const verifySessionAllowingPasswordChange = cache(async () => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const session = await decrypt(token);
  if (!session) redirect("/login");
  const user = await db.query.users.findFirst({
    where: eq(users.id, session.userId),
    columns: { id: true, mustChangePassword: true },
  });
  if (!user) redirect("/api/auth/signout");
  return { userId: user.id, mustChangePassword: user.mustChangePassword };
});

/** Verifies the session; accounts that must pick a new password are sent to do that first. */
export const verifySession = cache(async () => {
  const { userId, mustChangePassword } = await verifySessionAllowingPasswordChange();
  if (mustChangePassword) redirect("/change-password");
  return { userId };
});

/** Returns the logged-in user (without password hash or the encrypted AI key). */
export const getCurrentUser = cache(async () => {
  const { userId } = await verifySession();
  const user = await db.query.users.findFirst({
    where: eq(users.id, userId),
    columns: { passwordHash: false, aiKey: false },
  });
  if (!user) redirect("/api/auth/signout");
  return user;
});
