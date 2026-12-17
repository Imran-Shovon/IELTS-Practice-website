import type { Metadata } from "next";
import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { Mic } from "lucide-react";
import { db } from "@/db";
import { speakingEntries } from "@/db/schema";
import { getCurrentUser } from "@/lib/dal";
import { formatClock, formatDate } from "@/lib/dates";
import { formatBand } from "@/lib/band";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = { title: "Speaking" };

export default async function SpeakingPage() {
  const user = await getCurrentUser();
  const entries = await db
    .select({
      id: speakingEntries.id,
      date: speakingEntries.date,
      part: speakingEntries.part,
      question: speakingEntries.question,
      durationSeconds: speakingEntries.durationSeconds,
      aiBand: speakingEntries.aiBand,
    })
    .from(speakingEntries)
    .where(eq(speakingEntries.userId, user.id))
    .orderBy(desc(speakingEntries.id));

  const graded = entries.filter((e) => e.aiBand != null).slice(0, 5);
  const avg = graded.length ? graded.reduce((a, e) => a + e.aiBand!, 0) / graded.length : null;
  const totalSec = entries.reduce((a, e) => a + (e.durationSeconds ?? 0), 0);

  return (
    <>
      <PageHeader title="Speaking" description="Part 1, 2 and 3 practice with recording, transcript and feedback.">
        <Link href="/speaking/new" className={buttonVariants()}>
          <Mic />
          New practice
        </Link>
      </PageHeader>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Stat label="Answers recorded" value={String(entries.length)} />
        <Stat label="Total speaking time" value={formatClock(totalSec)} />
        <Stat label="Avg band · last 5" value={formatBand(avg)} />
      </div>

      {entries.length === 0 ? (
        <p className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
          No answers yet. Do 5–10 minutes of speaking practice every day — it adds up fast.
        </p>
      ) : (
        <Card size="sm">
          <CardContent>
            <ul className="divide-y">
              {entries.map((e) => (
                <li key={e.id}>
                  <Link href={`/speaking/${e.id}`} className="flex items-center gap-4 rounded-lg px-1 py-3 hover:bg-muted/50">
                    <span
                      className={cn(
                        "w-10 text-center text-lg font-semibold",
                        e.aiBand != null && e.aiBand < user.targetBand && "text-destructive",
                      )}
                    >
                      {formatBand(e.aiBand)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{e.question.split("\n")[0]}</p>
                      <p className="text-xs text-muted-foreground">
                        Part {e.part} · {formatDate(e.date)}
                        {e.durationSeconds ? ` · ${formatClock(e.durationSeconds)}` : ""}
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
