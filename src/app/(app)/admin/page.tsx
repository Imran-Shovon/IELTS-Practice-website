import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { studySessions, users } from "@/db/schema";
import { currentSuperAdmin, isSuperAdmin } from "@/lib/admin";
import { addDays, formatDate, todayISO } from "@/lib/dates";
import { formatMinutes } from "@/lib/skills";
import { withPageSuspense } from "@/components/page-boundary";
import { PageHeader, StatTile } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CreateAccountForm, DeleteAccountButton } from "./admin-forms";

export const metadata: Metadata = { title: "Accounts" };

/** Super admin only: every account, with create and delete. Others get a 404. */
async function AdminPage() {
  await connection();
  const admin = await currentSuperAdmin();
  if (!admin) notFound();

  const rows = await db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      testType: users.testType,
      mustChangePassword: users.mustChangePassword,
      createdAt: users.createdAt,
      minutes: sql<number>`coalesce(sum(${studySessions.minutes}), 0)`,
      lastStudy: sql<string | null>`max(${studySessions.date})`,
    })
    .from(users)
    .leftJoin(studySessions, eq(studySessions.userId, users.id))
    .groupBy(users.id)
    .orderBy(desc(users.createdAt), desc(users.id));

  const waiting = rows.filter((r) => r.mustChangePassword).length;
  const weekAgo = addDays(todayISO(), -7);
  const newThisWeek = rows.filter((r) => r.createdAt.toISOString().slice(0, 10) >= weekAgo).length;

  return (
    <>
      <PageHeader
        title="Accounts"
        description="Super admin: every account in the system. Create accounts for students, or delete one with all its data."
      />

      <div className="mb-6 grid grid-cols-3 gap-3">
        <StatTile label="Accounts" value={rows.length} />
        <StatTile label="New this week" value={newThisWeek} />
        <StatTile label="Not logged in yet" value={waiting} hint="Must set their own password" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_22rem] xl:items-start">
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>All accounts</CardTitle>
            <CardDescription>Newest first.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <ul className="divide-y" aria-label="Accounts">
              {rows.map((r) => {
                const self = r.id === admin.id;
                return (
                  <li key={r.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:px-6">
                    <span
                      aria-hidden
                      className="grid size-9 shrink-0 place-items-center rounded-full bg-accent text-sm font-semibold text-primary"
                    >
                      {r.name.trim().charAt(0).toUpperCase() || "?"}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="flex flex-wrap items-center gap-2 font-medium">
                        <span className="truncate">{r.name}</span>
                        {isSuperAdmin(r.email) && <Badge>Super admin</Badge>}
                        {self && !isSuperAdmin(r.email) && <Badge variant="secondary">You</Badge>}
                        {r.mustChangePassword && <Badge variant="outline">Not logged in yet</Badge>}
                      </p>
                      <p className="truncate text-sm text-muted-foreground">{r.email}</p>
                      <p className="text-xs text-muted-foreground">
                        Joined {formatDate(r.createdAt.toISOString().slice(0, 10))} ·{" "}
                        {r.testType === "general" ? "General Training" : "Academic"} ·{" "}
                        {r.lastStudy
                          ? `last studied ${formatDate(r.lastStudy)}, ${formatMinutes(Number(r.minutes))} in total`
                          : "no study logged yet"}
                      </p>
                    </div>
                    {!self && !isSuperAdmin(r.email) && <DeleteAccountButton id={r.id} name={r.name} email={r.email} />}
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Create an account</CardTitle>
            <CardDescription>
              Give the student their email and this temporary password. On first login they must choose their own.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <CreateAccountForm />
          </CardContent>
        </Card>
      </div>
    </>
  );
}

export default withPageSuspense(AdminPage);
