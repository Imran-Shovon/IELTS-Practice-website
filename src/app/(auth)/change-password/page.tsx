import type { Metadata } from "next";
import { connection } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { verifySessionAllowingPasswordChange } from "@/lib/dal";
import { withPageSuspense } from "@/components/page-boundary";
import { ChangePasswordForm } from "./change-password-form";

export const metadata: Metadata = { title: "Change password" };

async function ChangePasswordPage() {
  await connection();
  const { userId, mustChangePassword } = await verifySessionAllowingPasswordChange();
  const user = await db.query.users.findFirst({ where: eq(users.id, userId), columns: { name: true } });
  return <ChangePasswordForm forced={mustChangePassword} name={user?.name.split(" ")[0] ?? ""} />;
}

export default withPageSuspense(ChangePasswordPage);
