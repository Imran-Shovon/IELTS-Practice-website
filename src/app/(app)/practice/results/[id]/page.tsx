import { withPageSuspense } from "@/components/page-boundary";
import Link from "next/link";
import { and, eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { exerciseAttempts } from "@/db/schema";
import { getCurrentUser } from "@/lib/dal";
import { rawToBand } from "@/lib/band";
import { SaveAttemptMistake } from "@/components/feedback-tools";
import { PageHeader } from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";
async function AttemptPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  const attempt = await db.query.exerciseAttempts.findFirst({
    where: and(
      eq(exerciseAttempts.id, Number((await params).id)),
      eq(exerciseAttempts.userId, user.id),
    ),
  });
  if (!attempt) notFound();
  return (
    <>
      <PageHeader
        title={`${attempt.title}: ${attempt.score}/${attempt.total}`}
        description={
          attempt.total === 40
            ? `Approximate band ${rawToBand(attempt.skill, attempt.score, attempt.testType).toFixed(1)}. Conversion varies between test versions.`
            : "Short drill results do not count toward your readiness band."
        }
        back={{ href: "/practice", label: "Practice" }}
      >
        <Link
          href={`/practice/${attempt.exerciseKey}`}
          className={buttonVariants({ variant: "outline" })}
        >
          Try again
        </Link>
      </PageHeader>
      <div className="space-y-4">
        {attempt.results.map((r, i) => (
          <section key={i} className="space-y-2 rounded-xl border bg-card p-5">
            <p className="font-medium whitespace-pre-line">
              {i + 1}. {r.question}
            </p>
            <p className={r.correct ? "text-success" : "text-destructive"}>
              {r.correct ? "Correct" : "Needs review"} · Your answer:{" "}
              {r.answer || "(blank)"}
            </p>
            <p>Accepted: {r.answers.join(" / ")}</p>
            <p className="text-sm text-muted-foreground">{r.explanation}</p>
            {!r.correct && (
              <SaveAttemptMistake attemptId={attempt.id} index={i} />
            )}
          </section>
        ))}
      </div>
    </>
  );
}

export default withPageSuspense(AttemptPage);
