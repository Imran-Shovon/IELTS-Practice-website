import type { Metadata } from "next";
import Link from "next/link";
import { and, asc, desc, eq, like, or } from "drizzle-orm";
import { Layers } from "lucide-react";
import { db } from "@/db";
import { vocabulary } from "@/db/schema";
import { getCurrentUser } from "@/lib/dal";
import { formatDate, todayISO } from "@/lib/dates";
import { LEARNED_INTERVAL } from "@/lib/srs";
import { deleteWord } from "@/app/actions/vocabulary";
import { PageHeader } from "@/components/page-header";
import { DeleteButton } from "@/components/delete-button";
import { SkillFilter } from "@/components/skill-filter";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { WordForm } from "./word-form";

export const metadata: Metadata = { title: "Vocabulary" };

export default async function VocabularyPage({ searchParams }: PageProps<"/vocabulary">) {
  const user = await getCurrentUser();
  const today = todayISO();
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim() : "";
  const topic = typeof sp.topic === "string" ? sp.topic : undefined;

  const all = await db
    .select()
    .from(vocabulary)
    .where(eq(vocabulary.userId, user.id))
    .orderBy(desc(vocabulary.id));

  const due = all.filter((w) => w.nextReviewAt <= today).length;
  const learned = all.filter((w) => w.intervalDays >= LEARNED_INTERVAL).length;
  const topics = [...new Set(all.map((w) => w.topic).filter((t): t is string => !!t))].sort();

  const words = await db
    .select()
    .from(vocabulary)
    .where(
      and(
        eq(vocabulary.userId, user.id),
        topic ? eq(vocabulary.topic, topic) : undefined,
        q ? or(like(vocabulary.word, `%${q}%`), like(vocabulary.meaning, `%${q}%`)) : undefined,
      ),
    )
    .orderBy(asc(vocabulary.word))
    .limit(500);

  return (
    <>
      <PageHeader title="Vocabulary" description="Collect words from your practice and review them with spaced repetition.">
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
        <Stat label="Words saved" value={all.length} />
        <Stat label="Due today" value={due} highlight={due > 0} />
        <Stat label={`Learned (interval ≥ ${LEARNED_INTERVAL} days)`} value={learned} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Add a word</CardTitle>
        </CardHeader>
        <CardContent>
          <WordForm topics={topics} />
        </CardContent>
      </Card>

      <div className="mt-8 mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Your words</h2>
        <form className="flex gap-2" action="/vocabulary">
          {topic && <input type="hidden" name="topic" value={topic} />}
          <input
            name="q"
            defaultValue={q}
            placeholder="Search…"
            className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring"
          />
        </form>
      </div>
      {topics.length > 0 && (
        <div className="mb-3">
          <SkillFilter basePath="/vocabulary" param="topic" active={topic} options={topics.map((t) => ({ value: t, label: t }))} />
        </div>
      )}

      {words.length === 0 ? (
        <p className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
          {all.length ? "No words match." : "No words yet. Add 15–20 useful words a day from your reading and listening."}
        </p>
      ) : (
        <Card size="sm">
          <CardContent>
            <ul className="divide-y">
              {words.map((w) => (
                <li key={w.id} className="flex items-start gap-3 py-2.5">
                  <div className="min-w-0 flex-1 text-sm">
                    <p>
                      <span className="font-semibold">{w.word}</span>
                      {w.topic && <span className="ml-2 text-xs text-muted-foreground">#{w.topic}</span>}
                    </p>
                    <p className="text-muted-foreground">{w.meaning}</p>
                    {w.example && <p className="text-xs text-muted-foreground italic">“{w.example}”</p>}
                  </div>
                  <span className="shrink-0 text-right text-xs text-muted-foreground">
                    {w.nextReviewAt <= today ? (
                      <span className="font-medium text-foreground">Due</span>
                    ) : (
                      <>Next: {formatDate(w.nextReviewAt)}</>
                    )}
                    {w.intervalDays >= LEARNED_INTERVAL && <span className="block text-emerald-700">Learned</span>}
                  </span>
                  <DeleteButton action={deleteWord.bind(null, w.id)} label={`Delete "${w.word}"`} />
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </>
  );
}

function Stat({ label, value, highlight }: { label: string; value: number; highlight?: boolean }) {
  return (
    <Card size="sm">
      <CardContent>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className={cn("text-2xl font-semibold", highlight && "text-amber-600")}>{value}</p>
      </CardContent>
    </Card>
  );
}
