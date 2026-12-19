import { withPageSuspense } from "@/components/page-boundary";
import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { exercises, examSessions } from "@/db/schema";
import { getCurrentUser } from "@/lib/dal";
import { PageHeader } from "@/components/page-header";
import { ExamForm } from "./start-form";
export const metadata = { title: "Full mock exam" };
async function ExamPage() {
  const user = await getCurrentUser();
  const [sets, sessions] = await Promise.all([
    db.select().from(exercises).where(eq(exercises.userId, user.id)),
    db
      .select()
      .from(examSessions)
      .where(eq(examSessions.userId, user.id))
      .orderBy(desc(examSessions.id))
      .limit(15),
  ]);
  return (
    <>
      <PageHeader
        title="Full mock exam"
        description="Listening → Reading → Writing, with a running timer and saved section results."
      />
      <div className="mb-5 rounded-xl border bg-card p-4 text-sm">
        <p>
          This practice mode allows 30 minutes for Listening, 60 for Reading and
          60 for Writing. Both Writing tasks share one timer. Sections advance
          when time expires; you can also finish a section early.
        </p>
        <p className="mt-2 text-muted-foreground">
          Use full material that you have permission to use. Actual Listening
          timing and answer-transfer rules depend on test delivery. Speaking is
          practised separately. Keep any Task 1 source image open beside the
          exam.
        </p>
      </div>
      <ExamForm
        sets={sets
          .filter(
            (s) =>
              s.content.questions.length === 40 &&
              (s.skill === "listening" || s.testType === user.testType),
          )
          .map((s) => ({
            key: `custom-${s.id}`,
            title: s.title,
            skill: s.skill,
          }))}
        testType={user.testType}
      />
      <h2 className="mt-8 mb-3 font-semibold">Your mock sessions</h2>
      <div className="space-y-2">
        {sessions.map((s) => (
          <Link
            key={s.id}
            href={`/exam/${s.id}`}
            className="block rounded-xl border bg-card p-4 text-sm"
          >
            Mock #{s.id} · {s.completed ? "Review results" : "Continue session"}
          </Link>
        ))}
      </div>
    </>
  );
}

export default withPageSuspense(ExamPage);
