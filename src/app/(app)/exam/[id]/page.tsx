import { withPageSuspense } from "@/components/page-boundary";
import Link from "next/link";
import { and, eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { examSessions, exerciseAttempts, writingEntries } from "@/db/schema";
import { getCurrentUser } from "@/lib/dal";
import { getExercise } from "@/lib/exercises";
import { publicExercise } from "@/lib/practice";
import { weightedWritingBand } from "@/lib/exam";
import { PageHeader } from "@/components/page-header";
import { ClientOnly } from "@/components/client-only";
import { ExamRunner } from "./runner";
import { mockExamId } from "@/lib/mock-exams";
import { SectionMenu } from "./section-menu";
async function ExamSessionPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ overview?: string }>;
}) {
  const user = await getCurrentUser();
  const id = Number((await params).id);
  const exam = await db.query.examSessions.findFirst({
    where: and(eq(examSessions.id, id), eq(examSessions.userId, user.id)),
  });
  if (!exam) notFound();
  const catalogId = mockExamId(exam.listeningKey);
  const { overview } = await searchParams;
  if (catalogId && (exam.stage === -1 || overview === "1"))
    return <SectionMenu exam={exam} mockId={catalogId} />;
  if (exam.completed) {
    const [listening, reading, task1, task2] = await Promise.all([
      db.query.exerciseAttempts.findFirst({
        where: and(
          eq(exerciseAttempts.id, exam.listeningAttemptId ?? 0),
          eq(exerciseAttempts.userId, user.id),
        ),
      }),
      db.query.exerciseAttempts.findFirst({
        where: and(
          eq(exerciseAttempts.id, exam.readingAttemptId ?? 0),
          eq(exerciseAttempts.userId, user.id),
        ),
      }),
      db.query.writingEntries.findFirst({
        where: and(
          eq(writingEntries.id, exam.task1EntryId ?? 0),
          eq(writingEntries.userId, user.id),
        ),
      }),
      db.query.writingEntries.findFirst({
        where: and(
          eq(writingEntries.id, exam.task2EntryId ?? 0),
          eq(writingEntries.userId, user.id),
        ),
      }),
    ]);
    return (
      <>
        <PageHeader
          title={`Mock #${id}: results`}
          back={{ href: "/exam", label: "All mock sessions" }}
          description="Review each section and request Writing feedback on each essay."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {[listening, reading].map(
            (a, i) =>
              a && (
                <Link
                  key={a.id}
                  href={`/practice/results/${a.id}`}
                  className="rounded-xl border bg-card p-5"
                >
                  <h2 className="font-semibold">
                    {i === 0 ? "Listening" : "Reading"}
                  </h2>
                  <p className="mt-2 text-2xl">{a.score}/40</p>
                  <p className="mt-2 text-sm text-primary">Review answers →</p>
                </Link>
              ),
          )}
          {[task1, task2].map(
            (w, i) =>
              w && (
                <Link
                  key={w.id}
                  href={`/writing/${w.id}`}
                  className="rounded-xl border bg-card p-5"
                >
                  <h2 className="font-semibold">Writing Task {i + 1}</h2>
                  <p className="mt-2">
                    {w.wordCount} words ·{" "}
                    {w.aiBand == null
                      ? "Feedback pending"
                      : `AI estimate ${w.aiBand.toFixed(1)}`}
                  </p>
                  <p className="mt-2 text-sm text-primary">
                    Read essay and feedback →
                  </p>
                </Link>
              ),
          )}
        </div>
        <p className="mt-5 rounded-xl bg-accent p-4">
          {task1?.aiBand != null && task2?.aiBand != null
            ? `Weighted Writing estimate: ${weightedWritingBand(task1.aiBand, task2.aiBand).toFixed(1)} (Task 2 counts twice). AI guidance, not an official result.`
            : "Your weighted Writing estimate appears here once both essays have feedback."}
        </p>
        <Link
          href="/speaking/mock"
          className="mt-5 inline-block text-primary underline"
        >
          Practise the Speaking section separately
        </Link>
      </>
    );
  }
  const exercise =
    exam.stage < 2
      ? await getExercise(
          exam.stage === 0 ? exam.listeningKey : exam.readingKey,
          user.id,
        )
      : null;
  if (exam.stage < 2 && !exercise) notFound();
  return (
    <>
      <PageHeader
        title={catalogId ? `Mock Test ${catalogId}: ${exam.stage === 0 ? "Listening" : exam.stage === 1 ? "Reading" : "Writing"}` : `Mock #${id}`}
        back={catalogId ? { href: `/exam/${id}?overview=1`, label: "Choose sections" } : undefined}
        description="Your timer continues across reloads. Answers are saved in this browser until each section is submitted."
      />
      <ClientOnly>
        <ExamRunner
          key={exam.stage}
          id={id}
          userId={user.id}
          stage={exam.stage}
          phaseStartedAt={exam.phaseStartedAt.getTime()}
          exercise={exercise ? publicExercise(exercise) : null}
          task1Prompt={exam.task1Prompt}
          task2Prompt={exam.task2Prompt}
          selectableSections={Boolean(catalogId)}
        />
      </ClientOnly>
    </>
  );
}

export default withPageSuspense(ExamSessionPage);
