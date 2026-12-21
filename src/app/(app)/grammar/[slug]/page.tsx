import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { and, desc, eq } from "drizzle-orm";
import { Lightbulb, TriangleAlert } from "lucide-react";
import { db } from "@/db";
import { grammarAttempts } from "@/db/schema";
import { verifySession } from "@/lib/dal";
import { GRAMMAR_LESSONS, LESSON_BY_SLUG, publicExercise } from "@/lib/grammar";
import { GRAMMAR_UNITS } from "@/lib/grammar/units";
import { MASTERY } from "@/lib/grammar/grade";
import { withPageSuspense } from "@/components/page-boundary";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GrammarPractice, SpeakButton } from "./grammar-practice";
import { GrammarWriting } from "./grammar-writing";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lesson = LESSON_BY_SLUG.get((await params).slug);
  return { title: lesson ? `${lesson.title} · Grammar` : "Grammar" };
}

async function GrammarLessonPage({ params }: Props) {
  await connection();
  const { userId } = await verifySession();
  const { slug } = await params;
  const lesson = LESSON_BY_SLUG.get(slug);
  if (!lesson) notFound();

  const position = GRAMMAR_LESSONS.indexOf(lesson);
  const next = GRAMMAR_LESSONS[position + 1];
  const inUnit = GRAMMAR_LESSONS.filter((l) => l.unit === lesson.unit);
  const attempts = await db
    .select({ score: grammarAttempts.score, total: grammarAttempts.total })
    .from(grammarAttempts)
    .where(and(eq(grammarAttempts.userId, userId), eq(grammarAttempts.lessonSlug, slug)))
    .orderBy(desc(grammarAttempts.score));
  const best = attempts[0];

  return (
    <>
      <PageHeader
        back={{ href: "/grammar", label: "Grammar" }}
        title={lesson.title}
        description={lesson.summary}
      >
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <Badge variant="secondary">
            Unit {lesson.unit} · {GRAMMAR_UNITS[lesson.unit].title} · {inUnit.indexOf(lesson) + 1} of {inUnit.length}
          </Badge>
          {best && (
            <Badge variant={best.score / best.total >= MASTERY ? "default" : "outline"}>
              Best {best.score}/{best.total}
            </Badge>
          )}
        </div>
      </PageHeader>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>When to use it</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <ul className="list-disc space-y-1.5 pl-5">
              {lesson.uses.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
            {lesson.timeline && (
              <figure className="rounded-lg bg-muted p-3">
                <pre className="overflow-x-auto font-mono text-sm">{lesson.timeline.picture}</pre>
                <figcaption className="mt-1 text-xs text-muted-foreground">{lesson.timeline.caption}</figcaption>
              </figure>
            )}
            <p lang="bn" className="rounded-lg border-l-4 border-primary/50 bg-accent/50 p-3">
              <span className="font-medium">বাংলায়: </span>
              {lesson.bn}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Form</CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full min-w-[20rem] text-sm">
              <tbody>
                {lesson.form.map((f) => (
                  <tr key={f.label} className="border-b last:border-0 align-top">
                    <th scope="row" className="py-2 pr-3 text-left font-medium whitespace-nowrap">
                      {f.label}
                    </th>
                    <td className="py-2">
                      <p className="font-mono text-[0.8rem]">{f.pattern}</p>
                      <p className="text-muted-foreground">{f.example}</p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {lesson.signals && lesson.signals.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <span className="text-xs text-muted-foreground">Signal words:</span>
                {lesson.signals.map((s) => (
                  <Badge key={s} variant="outline">
                    {s}
                  </Badge>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Examples</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col gap-1">
              {lesson.examples.map((e) => (
                <li key={e} className="flex items-center justify-between gap-2">
                  <span>{e}</span>
                  <SpeakButton text={e} />
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TriangleAlert className="size-4 text-warning" /> Common mistakes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col gap-3">
              {lesson.mistakes.map((m) => (
                <li key={m.wrong} className="text-sm">
                  <p>
                    <span className="text-destructive line-through decoration-1">{m.wrong}</span>
                    {" → "}
                    <span className="font-medium text-success">{m.right}</span>
                  </p>
                  <p className="text-muted-foreground">{m.why}</p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="mt-4 flex gap-3 rounded-xl border bg-accent/40 p-4 text-sm">
        <Lightbulb className="mt-0.5 size-4 shrink-0 text-primary" />
        <p>
          <span className="font-medium">IELTS tip: </span>
          {lesson.ieltsTip}
        </p>
      </div>

      <section className="mt-6" aria-label="Practice">
        <GrammarPractice
          slug={lesson.slug}
          exercises={lesson.exercises.map(publicExercise)}
          nextLesson={next ? { slug: next.slug, title: next.title } : undefined}
        />
      </section>

      <section className="mt-6" aria-label="Write your own sentences">
        <GrammarWriting slug={lesson.slug} title={lesson.title} />
      </section>
    </>
  );
}

export default withPageSuspense(GrammarLessonPage);
