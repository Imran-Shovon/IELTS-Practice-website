import type { Metadata } from "next";
import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { PenLine } from "lucide-react";
import { db } from "@/db";
import { writingEntries } from "@/db/schema";
import { getCurrentUser } from "@/lib/dal";
import { formatDate } from "@/lib/dates";
import { formatBand } from "@/lib/band";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = { title: "Writing" };

export default async function WritingPage() {
  const user = await getCurrentUser();
  const entries = await db
    .select({
      id: writingEntries.id,
      date: writingEntries.date,
      taskType: writingEntries.taskType,
      prompt: writingEntries.prompt,
      wordCount: writingEntries.wordCount,
      timeTakenSeconds: writingEntries.timeTakenSeconds,
      aiBand: writingEntries.aiBand,
    })
    .from(writingEntries)
    .where(eq(writingEntries.userId, user.id))
    .orderBy(desc(writingEntries.id));

  const graded = (t: "task1" | "task2") =>
    entries.filter((e) => e.taskType === t && e.aiBand != null).slice(0, 3);
  const avg = (list: { aiBand: number | null }[]) =>
    list.length ? list.reduce((a, e) => a + e.aiBand!, 0) / list.length : null;

  return (
    <>
      <PageHeader title="Writing" description="Timed Task 1 and Task 2 practice with examiner-style feedback.">
        <Link href="/writing/new" className={buttonVariants()}>
          <PenLine />
          New practice
        </Link>
      </PageHeader>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Stat label="Essays written" value={String(entries.length)} />
        <Stat label="Task 1 · avg of last 3" value={formatBand(avg(graded("task1")))} />
        <Stat label="Task 2 · avg of last 3" value={formatBand(avg(graded("task2")))} />
      </div>

      {entries.length === 0 ? (
        <p className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
          No essays yet. Aim for one Task 2 every day and a Task 1 every other day.
        </p>
      ) : (
        <Card size="sm">
          <CardContent>
            <ul className="divide-y">
              {entries.map((e) => (
                <li key={e.id}>
                  <Link
                    href={`/writing/${e.id}`}
                    className="flex items-center gap-4 rounded-lg px-1 py-3 hover:bg-muted/50"
                  >
                    <span
                      className={cn(
                        "w-10 text-center text-lg font-semibold",
                        e.aiBand != null && e.aiBand < user.targetBand && "text-destructive",
                      )}
                    >
                      {formatBand(e.aiBand)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{e.prompt.split("\n")[0]}</p>
                      <p className="text-xs text-muted-foreground">
                        {e.taskType === "task1" ? "Task 1" : "Task 2"} · {formatDate(e.date)} · {e.wordCount} words
                        {e.timeTakenSeconds ? ` · ${Math.round(e.timeTakenSeconds / 60)} min` : ""}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <Card size="sm">
      <CardContent>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-2xl font-semibold">{value}</p>
      </CardContent>
    </Card>
  );
}
