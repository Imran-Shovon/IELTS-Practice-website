import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { eq, sql } from "drizzle-orm";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  CircleCheck,
  ClipboardCheck,
  History,
  type LucideIcon,
} from "lucide-react";
import { db } from "@/db";
import { grammarAttempts } from "@/db/schema";
import { verifySession } from "@/lib/dal";
import { GRAMMAR_LESSONS } from "@/lib/grammar";
import { GRAMMAR_UNITS } from "@/lib/grammar/units";
import { MASTERY } from "@/lib/grammar/grade";
import { grammarReviewState } from "@/lib/grammar/review";
import { withPageSuspense } from "@/components/page-boundary";
import { PageHeader } from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";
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

  const mastered = GRAMMAR_LESSONS.filter(
    (l) => status(l.slug) === "mastered",
  ).length;
  const started = GRAMMAR_LESSONS.filter(
    (l) => status(l.slug) === "started",
  ).length;
  const total = GRAMMAR_LESSONS.length;
  // Next: a lesson in progress first, otherwise the first one not mastered.
  const next =
    GRAMMAR_LESSONS.find((l) => status(l.slug) === "started") ??
    GRAMMAR_LESSONS.find((l) => status(l.slug) !== "mastered");
  const fresh = mastered === 0 && started === 0;
  const units = [...new Set(GRAMMAR_LESSONS.map((l) => l.unit))];
  const comingSoon = Object.entries(GRAMMAR_UNITS).filter(
    ([u]) => !units.includes(Number(u) as never),
  );
  const pct = (n: number, d: number) => (d ? Math.round((n / d) * 100) : 0);

  return (
    <>
      <PageHeader
        title="Grammar"
        description="English grammar from the basics, with Bangla notes, common mistakes and where each point earns marks in IELTS."
      />

      {/* What to do next */}
      <div className="mb-8 grid gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-primary/75 p-6 text-primary-foreground shadow-sm sm:p-7">
          <p className="text-xs font-medium tracking-wide uppercase opacity-80">
            {next
              ? fresh
                ? "Start here"
                : status(next.slug) === "started"
                  ? "Pick up where you left off"
                  : "Up next"
              : "All done"}
          </p>
          {next ? (
            <>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                {next.title}
              </h2>
              <p className="mt-1 max-w-xl text-sm opacity-90">{next.summary}</p>
              <p className="mt-1 text-xs opacity-75">
                Unit {next.unit} · {GRAMMAR_UNITS[next.unit].title}
              </p>
              <Link
                href={`/grammar/${next.slug}`}
                className={cn(
                  buttonVariants({ size: "lg", variant: "secondary" }),
                  "mt-5",
                )}
              >
                {fresh
                  ? "Start lesson"
                  : status(next.slug) === "started"
                    ? "Continue lesson"
                    : "Start lesson"}
                <ArrowRight />
              </Link>
            </>
          ) : (
            <h2 className="mt-2 text-2xl font-semibold">
              You have mastered every lesson.
            </h2>
          )}
          <div className="mt-6 max-w-md">
            <div className="mb-1.5 flex justify-between text-xs opacity-90">
              <span>
                {mastered} of {total} lessons mastered
              </span>
              <span className="tabular-nums">{pct(mastered, total)}%</span>
            </div>
            <div
              className="h-2 overflow-hidden rounded-full bg-white/25"
              role="progressbar"
              aria-label="Lessons mastered"
              aria-valuenow={mastered}
              aria-valuemin={0}
              aria-valuemax={total}
            >
              <div
                className="h-full rounded-full bg-white"
                style={{ width: `${pct(mastered, total)}%` }}
              />
            </div>
          </div>
        </section>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          <ActionTile
            href="/grammar/review"
            icon={History}
            title={
              review.due.length
                ? `Review ${review.due.length} mistake${review.due.length === 1 ? "" : "s"}`
                : "Review mistakes"
            }
            text={
              review.due.length
                ? "Questions you missed, ready to try again."
                : review.waiting
                  ? `${review.waiting} will be ready tomorrow.`
                  : "Missed questions come back here a day later."
            }
            badge={review.due.length || undefined}
          />
          <ActionTile
            href="/grammar/check"
            icon={ClipboardCheck}
            title="Grammar check"
            text="A quick test that shows which lessons you need."
          />
        </div>
      </div>

      {/* Units */}
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h2 className="text-lg font-semibold">All lessons</h2>
        <p className="text-sm text-muted-foreground">
          {started > 0 && `${started} in progress · `}
          {units.length} units
        </p>
      </div>
      <div className="flex flex-col gap-3">
        {units.map((u) => {
          const lessons = GRAMMAR_LESSONS.filter((l) => l.unit === u);
          const done = lessons.filter(
            (l) => status(l.slug) === "mastered",
          ).length;
          const complete = done === lessons.length;
          return (
            <details
              key={u}
              id={`unit-${u}`}
              open={next?.unit === u}
              className="group overflow-hidden rounded-2xl border bg-card"
            >
              <summary className="flex cursor-pointer list-none items-center gap-4 p-4 select-none hover:bg-muted/40 sm:p-5 [&::-webkit-details-marker]:hidden">
                <span
                  className={cn(
                    "grid size-11 shrink-0 place-items-center rounded-xl text-sm font-semibold",
                    complete
                      ? "bg-success/15 text-success"
                      : "bg-primary/10 text-primary",
                  )}
                >
                  {complete ? (
                    <CircleCheck
                      className="size-5"
                      aria-label="Unit complete"
                    />
                  ) : (
                    u
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs text-muted-foreground">
                    Unit {u}
                  </span>
                  <span className="block font-semibold">
                    {GRAMMAR_UNITS[u].title}
                  </span>
                  <span className="hidden text-sm text-muted-foreground sm:block">
                    {GRAMMAR_UNITS[u].blurb}
                  </span>
                </span>
                <span className="hidden w-32 shrink-0 sm:block">
                  <span className="mb-1 flex justify-between text-xs text-muted-foreground">
                    <span>
                      {done}/{lessons.length}
                    </span>
                    <span>{pct(done, lessons.length)}%</span>
                  </span>
                  <span className="block h-1.5 overflow-hidden rounded-full bg-muted">
                    <span
                      className={cn(
                        "block h-full rounded-full",
                        complete ? "bg-success" : "bg-primary",
                      )}
                      style={{ width: `${pct(done, lessons.length)}%` }}
                    />
                  </span>
                </span>
                <span className="text-xs text-muted-foreground tabular-nums sm:hidden">
                  {done}/{lessons.length}
                </span>
                <ChevronDown
                  aria-hidden
                  className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                />
              </summary>
              <ol className="divide-y border-t">
                {lessons.map((l, i) => {
                  const st = status(l.slug);
                  const r = bySlug.get(l.slug);
                  const isNext = next?.slug === l.slug;
                  return (
                    <li key={l.slug}>
                      <Link
                        href={`/grammar/${l.slug}`}
                        className={cn(
                          "flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-muted/50 sm:gap-4 sm:px-5",
                          isNext && "bg-primary/5",
                        )}
                      >
                        <span
                          className={cn(
                            "grid size-8 shrink-0 place-items-center rounded-full border text-xs font-medium tabular-nums",
                            st === "mastered" &&
                              "border-transparent bg-success/15 text-success",
                            st === "started" && "border-primary text-primary",
                            st === "new" && "text-muted-foreground",
                          )}
                        >
                          {st === "mastered" ? (
                            <Check className="size-4" aria-label="Mastered" />
                          ) : (
                            i + 1
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                            <span className="font-medium">{l.title}</span>
                            {isNext && (
                              <span className="rounded-full bg-primary px-2 py-0.5 text-[0.65rem] font-semibold text-primary-foreground">
                                Up next
                              </span>
                            )}
                          </span>
                          <span className="line-clamp-2 text-sm text-muted-foreground">
                            {l.summary}
                          </span>
                        </span>
                        {r && (
                          <span
                            className={cn(
                              "shrink-0 rounded-full px-2.5 py-1 text-xs font-medium tabular-nums",
                              st === "mastered"
                                ? "bg-success/12 text-success"
                                : "bg-primary/10 text-primary",
                            )}
                            title={`Best score ${r.bestScore}/${r.total}`}
                          >
                            {st === "mastered"
                              ? `Mastered · ${r.bestScore}/${r.total}`
                              : `Best ${r.bestScore}/${r.total}`}
                          </span>
                        )}
                        <ChevronRight
                          aria-hidden
                          className="size-4 shrink-0 text-muted-foreground"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </details>
          );
        })}
        {comingSoon.length > 0 && (
          <p className="text-sm text-muted-foreground">
            Coming next:{" "}
            {comingSoon
              .map(([u, info]) => `Unit ${u} · ${info.title}`)
              .join(", ")}
            .
          </p>
        )}
      </div>
    </>
  );
}

function ActionTile({
  href,
  icon: Icon,
  title,
  text,
  badge,
}: {
  href: string;
  icon: LucideIcon;
  title: string;
  text: string;
  badge?: number;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-3 rounded-2xl border bg-card p-4 transition-colors hover:bg-muted/50"
    >
      <span className="relative grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
        <Icon className="size-5" aria-hidden />
        {badge ? (
          <span className="absolute -top-1.5 -right-1.5 grid min-w-5 place-items-center rounded-full bg-destructive px-1 text-[0.65rem] font-semibold text-white">
            {badge}
          </span>
        ) : null}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold">{title}</span>
        <span className="block text-sm text-muted-foreground">{text}</span>
      </span>
      <ArrowRight
        aria-hidden
        className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
      />
    </Link>
  );
}

export default withPageSuspense(GrammarPage);
