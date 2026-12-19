import type { Metadata } from "next";
import Link from "next/link";
import { and, desc, asc, eq, sql } from "drizzle-orm";
import { Layers, Sparkles } from "lucide-react";
import { db } from "@/db";
import { dailyWords, vocabulary } from "@/db/schema";
import { getCurrentUser } from "@/lib/dal";
import { formatDate, todayISO } from "@/lib/dates";
import { LEARNED_INTERVAL } from "@/lib/srs";
import { WORD_BY_KEY, TOPIC_LABELS } from "@/lib/word-bank";
import { PageHeader, EmptyState, StatTile } from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = { title: "My learning list" };

export default async function LearningListPage({ searchParams }: PageProps<"/vocabulary/learning">) {
  const user = await getCurrentUser();
  const today = todayISO();
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim().toLowerCase() : "";

  const rows = await db
    .select({
      key: dailyWords.wordKey,
      date: dailyWords.date,
      nextReviewAt: vocabulary.nextReviewAt,
      intervalDays: vocabulary.intervalDays,
    })
    .from(dailyWords)
    .leftJoin(
      vocabulary,
      and(eq(vocabulary.userId, dailyWords.userId), sql`lower(${vocabulary.word}) = ${dailyWords.wordKey}`),
    )
    .where(and(eq(dailyWords.userId, user.id), eq(dailyWords.status, "learning")))
    .orderBy(desc(dailyWords.date), asc(dailyWords.position));

  const all = rows.flatMap((r) => {
    const w = WORD_BY_KEY.get(r.key);
    return w ? [{ ...r, w }] : [];
  });
  const due = all.filter((r) => r.nextReviewAt && r.nextReviewAt <= today).length;
  const learned = all.filter((r) => (r.intervalDays ?? 0) >= LEARNED_INTERVAL).length;
  const shown = q
    ? all.filter((r) => r.key.includes(q) || r.w.meaning.toLowerCase().includes(q) || r.w.bn?.includes(q))
    : all;

  const byDate = new Map<string, typeof shown>();
  for (const r of shown) byDate.set(r.date, [...(byDate.get(r.date) ?? []), r]);

  return (
    <>
      <PageHeader
        back={{ href: "/vocabulary/daily", label: "Daily words" }}
        title="My learning list"
        description="Every word you chose to learn from Daily words. They come back in your reviews until you know them well."
      >
        <Link
          href="/vocabulary/review"
          className={buttonVariants({ variant: due ? "default" : "outline" })}
          aria-disabled={!due}
        >
          <Layers />
          {due ? `Review ${due} due` : "Nothing due"}
        </Link>
      </PageHeader>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatTile label="Words learning" value={all.length} />
        <StatTile label="Due for review" value={due} tone={due ? "bad" : "default"} />
        <StatTile label={`Well known (interval ≥ ${LEARNED_INTERVAL} days)`} value={learned} tone={learned ? "good" : "default"} />
      </div>

      {all.length === 0 ? (
        <EmptyState
          icon={<Sparkles />}
          title="Nothing here yet"
          action={
            <Link href="/vocabulary/daily" className={buttonVariants()}>
              Open today&apos;s words
            </Link>
          }
        >
          When you press “Learn it” on a daily word, it is saved here.
        </EmptyState>
      ) : (
        <>
          <form className="mb-4 flex gap-2" action="/vocabulary/learning">
            <input
              name="q"
              defaultValue={q}
              placeholder="Search English or বাংলা…"
              aria-label="Search your learning list"
              className="h-9 w-full max-w-xs rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-ring"
            />
          </form>
          {shown.length === 0 && <p className="text-sm text-muted-foreground">No words match “{q}”.</p>}
          <div className="flex flex-col gap-6">
            {[...byDate].map(([date, items]) => (
              <section key={date}>
                <h2 className="mb-2 text-sm font-medium text-muted-foreground">
                  {date === today ? "Today" : formatDate(date)} · {items.length} word{items.length === 1 ? "" : "s"}
                </h2>
                <Card size="sm">
                  <CardContent>
                    <ul className="divide-y">
                      {items.map(({ key, w, nextReviewAt }) => (
                        <li key={key} className="flex items-start gap-3 py-3">
                          <div className="min-w-0 flex-1 text-sm">
                            <p>
                              <span className="font-semibold">{w.word}</span>
                              <span className="ml-2 text-xs text-muted-foreground italic">{w.pos}</span>
                              <span className="ml-2 text-xs text-muted-foreground">{TOPIC_LABELS[w.topic]}</span>
                            </p>
                            {w.bn && (
                              <p lang="bn" className="text-[0.95rem]">
                                {w.bn}
                              </p>
                            )}
                            <p className="text-muted-foreground">{w.meaning}</p>
                            <p className="mt-0.5 text-xs text-muted-foreground italic">“{w.example}”</p>
                          </div>
                          <span className="shrink-0 text-right text-xs text-muted-foreground">
                            {!nextReviewAt ? (
                              "Removed from deck"
                            ) : nextReviewAt <= today ? (
                              <span className="font-medium text-foreground">Due</span>
                            ) : (
                              <>Next: {formatDate(nextReviewAt)}</>
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </section>
            ))}
          </div>
        </>
      )}
    </>
  );
}
