import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { SESSION_COOKIE, decrypt } from "./session";

/** Verifies the session cookie; redirects to /login if missing or invalid. */
export const verifySession = cache(async () => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const session = await decrypt(token);
  if (!session) redirect("/login");
  return session;
});

/** Returns the logged-in user (without password hash or the encrypted AI key). */
export const getCurrentUser = cache(async () => {
  const { userId } = await verifySession();
  const user = await db.query.users.findFirst({
    where: eq(users.id, userId),
    columns: { passwordHash: false, aiKey: false },
  });
  if (!user) redirect("/login");
  return user;
});
