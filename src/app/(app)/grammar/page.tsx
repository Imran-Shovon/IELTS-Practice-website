import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { eq, sql } from "drizzle-orm";
import { ArrowRight, CircleCheck, CircleDashed, CircleDot, ClipboardCheck, History } from "lucide-react";
import { db } from "@/db";
import { grammarAttempts } from "@/db/schema";
import { verifySession } from "@/lib/dal";
import { GRAMMAR_LESSONS } from "@/lib/grammar";
import { GRAMMAR_UNITS } from "@/lib/grammar/units";
import { MASTERY } from "@/lib/grammar/grade";
import { grammarReviewState } from "@/lib/grammar/review";
import { withPageSuspense } from "@/components/page-boundary";
import { PageHeader, StatTile } from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Grammar" };

async function GrammarPage() {
  await connection();
  const { userId } = await verifySession();
  const rows = await db
    .select({
      slug: grammarAttempts.lessonSlug,
      best: sql<number>`max(cast(${grammarAttempts.score} as real) / ${grammarAttempts.total})`,
      bestScore: sql<number>`max(${grammarAttempts.score})`,
      total: sql<number>`max(${grammarAttempts.total})`,
    })
    .from(grammarAttempts)
    .where(eq(grammarAttempts.userId, userId))
    .groupBy(grammarAttempts.lessonSlug);
  const bySlug = new Map(rows.map((r) => [r.slug, r]));
  const review = await grammarReviewState(userId);
  const status = (slug: string) => {
    const r = bySlug.get(slug);
    return !r ? "new" : r.best >= MASTERY ? "mastered" : "started";
  };

  const mastered = GRAMMAR_LESSONS.filter((l) => status(l.slug) === "mastered").length;
  const started = GRAMMAR_LESSONS.filter((l) => status(l.slug) === "started").length;
  const next = GRAMMAR_LESSONS.find((l) => status(l.slug) !== "mastered");
  const units = [...new Set(GRAMMAR_LESSONS.map((l) => l.unit))];
  const comingSoon = Object.entries(GRAMMAR_UNITS).filter(([u]) => !units.includes(Number(u) as never));

  return (
    <>
      <PageHeader
        title="Grammar"
        description="English grammar from the basics, with Bangla notes, the mistakes Bangla speakers often make, and where each point earns marks in IELTS."
      >
        {next && (
          <Link href={`/grammar/${next.slug}`} className={buttonVariants()}>
            {status(next.slug) === "new" && mastered === 0 && started === 0 ? "Start" : "Continue"}: {next.title}
            <ArrowRight />
          </Link>
        )}
      </PageHeader>

      <div className="mb-6 grid grid-cols-3 gap-3">
        <StatTile label="Mastered" value={`${mastered} / ${GRAMMAR_LESSONS.length}`} tone={mastered ? "good" : "default"} />
        <StatTile label="In progress" value={started} />
        <StatTile label="Not started" value={GRAMMAR_LESSONS.length - mastered - started} />
      </div>

      <div className="mb-6 grid gap-3 sm:grid-cols-2">
        <Link
          href="/grammar/review"
          className="flex items-center gap-3 rounded-xl border bg-card p-4 transition-colors hover:bg-muted/60"
        >
          <History aria-hidden className={cn("size-5 shrink-0", review.due.length ? "text-primary" : "text-muted-foreground")} />
          <span className="min-w-0 flex-1">
            <span className="block font-medium">
              {review.due.length
                ? `Review ${review.due.length} past mistake${review.due.length === 1 ? "" : "s"}`
                : "Review past mistakes"}
            </span>
            <span className="block text-sm text-muted-foreground">
              {review.due.length
                ? "Questions you missed come back a day later."
                : review.waiting
                  ? `${review.waiting} will be ready tomorrow.`
                  : "Nothing due. Missed questions come back here."}
            </span>
          </span>
          <ArrowRight aria-hidden className="size-4 shrink-0 text-muted-foreground" />
        </Link>
        <Link
          href="/grammar/check"
          className="flex items-center gap-3 rounded-xl border bg-card p-4 transition-colors hover:bg-muted/60"
        >
          <ClipboardCheck aria-hidden className="size-5 shrink-0 text-primary" />
          <span className="min-w-0 flex-1">
            <span className="block font-medium">Grammar check</span>
            <span className="block text-sm text-muted-foreground">
              One question per lesson shows which lessons to study first.
            </span>
          </span>
          <ArrowRight aria-hidden className="size-4 shrink-0 text-muted-foreground" />
        </Link>
      </div>

      <div className="flex flex-col gap-4">
        {units.map((u) => (
          <Card key={u}>
            <CardHeader>
              <CardTitle>
                Unit {u} · {GRAMMAR_UNITS[u].title}
              </CardTitle>
              <CardDescription>{GRAMMAR_UNITS[u].blurb}</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <ol className="divide-y">
                {GRAMMAR_LESSONS.filter((l) => l.unit === u).map((l) => {
                  const s = status(l.slug);
                  const r = bySlug.get(l.slug);
                  const Icon = s === "mastered" ? CircleCheck : s === "started" ? CircleDot : CircleDashed;
                  return (
                    <li key={l.slug}>
                      <Link
                        href={`/grammar/${l.slug}`}
                        className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-muted/60 sm:px-6"
                      >
                        <Icon
                          aria-hidden
                          className={cn(
                            "size-5 shrink-0",
                            s === "mastered" ? "text-success" : s === "started" ? "text-primary" : "text-muted-foreground",
                          )}
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block font-medium">{l.title}</span>
                          <span className="block truncate text-sm text-muted-foreground">{l.summary}</span>
                        </span>
                        <span className="shrink-0 text-right text-xs text-muted-foreground">
                          {s === "mastered" ? "Mastered" : s === "started" ? "In progress" : "Not started"}
                          {r && (
                            <span className="block tabular-nums">
                              Best {r.bestScore}/{r.total}
                            </span>
                          )}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </CardContent>
          </Card>
        ))}
        {comingSoon.length > 0 && (
          <p className="text-sm text-muted-foreground">
            Coming next: {comingSoon.map(([u, info]) => `Unit ${u} · ${info.title}`).join(", ")}.
          </p>
        )}
      </div>
    </>
  );
}

export default withPageSuspense(GrammarPage);
