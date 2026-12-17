import type { Metadata } from "next";
import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { Mic, Play } from "lucide-react";
import { db } from "@/db";
import { mockTests, speakingEntries } from "@/db/schema";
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
  const mocks = await db
    .select({
      id: mockTests.id,
      date: mockTests.date,
      status: mockTests.status,
      cueCard: mockTests.cueCard,
      speakingSeconds: mockTests.speakingSeconds,
      aiBand: mockTests.aiBand,
    })
    .from(mockTests)
    .where(eq(mockTests.userId, user.id))
    .orderBy(desc(mockTests.id));

  const graded = entries.filter((e) => e.aiBand != null).slice(0, 5);
  const avg = graded.length ? graded.reduce((a, e) => a + e.aiBand!, 0) / graded.length : null;
  const totalSec = entries.reduce((a, e) => a + (e.durationSeconds ?? 0), 0);

  return (
    <>
      <PageHeader title="Speaking" description="Part 1, 2 and 3 practice with recording, transcript and feedback.">
        <div className="flex flex-wrap gap-2">
          <Link href="/speaking/mock" className={buttonVariants({ variant: "outline" })}>
            <Play />
            Mock test with AI examiner
          </Link>
          <Link href="/speaking/new" className={buttonVariants()}>
            <Mic />
            New practice
          </Link>
        </div>
      </PageHeader>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Stat label="Answers recorded" value={String(entries.length)} />
        <Stat label="Total speaking time" value={formatClock(totalSec)} />
        <Stat label="Avg band · last 5" value={formatBand(avg)} />
      </div>

      {mocks.length > 0 && (
        <section className="mb-6">
          <h2 className="mb-2 text-sm font-medium">Mock tests</h2>
          <Card size="sm">
            <CardContent>
              <ul className="divide-y">
                {mocks.map((m) => (
                  <li key={m.id}>
                    <Link href={`/speaking/mock/${m.id}`} className="flex items-center gap-4 rounded-lg px-1 py-3 hover:bg-muted/50">
                      <span
                        className={cn(
                          "w-10 text-center text-lg font-semibold",
                          m.aiBand != null && m.aiBand < user.targetBand && "text-destructive",
                        )}
                      >
                        {formatBand(m.aiBand)}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">Full test · {m.cueCard.split("\n")[0]}</p>
                        <p className="text-xs text-muted-foreground">
                          {formatDate(m.date)} · {formatClock(m.speakingSeconds)} speaking
                          {m.status === "in_progress" ? " · unfinished" : ""}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <h2 className="mt-6 mb-2 text-sm font-medium">Single answers</h2>
        </section>
      )}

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
