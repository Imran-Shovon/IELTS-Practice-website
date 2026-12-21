import { withPageSuspense } from "@/components/page-boundary";
import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { examSessions } from "@/db/schema";
import { getCurrentUser } from "@/lib/dal";
import { MOCK_EXAMS, mockExamId } from "@/lib/mock-exams";
import { PageHeader } from "@/components/page-header";
import { ExamForm } from "./start-form";

export const metadata = { title: "40 mock tests" };

async function ExamPage() {
  const user = await getCurrentUser();
  const sessions = await db.select().from(examSessions)
    .where(eq(examSessions.userId, user.id)).orderBy(desc(examSessions.id)).limit(15);
  return (
    <>
      <PageHeader title="Mock tests"
        description="Choose any of the 40 mock tests, then choose the section you want to take." />
      <div className="mb-6 rounded-xl border bg-card p-4 text-sm text-muted-foreground">
        <p>{user.testType === "academic" ? "Academic" : "General Training"} · 40 tests · Listening, Reading, Writing and Speaking</p>
        <p className="mt-2">Each test has fixed questions. Take sections in any order, with a separate timer and saved results for each section.</p>
      </div>
      {sessions.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-3 font-semibold">Your recent attempts</h2>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {sessions.map((s) => (
              <Link key={s.id} href={`/exam/${s.id}`}
                className="min-w-48 rounded-xl border bg-card p-4 text-sm hover:border-primary">
                <p className="font-medium">{mockExamId(s.listeningKey) ? `Mock Test ${mockExamId(s.listeningKey)}` : `Mock #${s.id}`}</p>
                <p className="mt-1 text-muted-foreground">Attempt #{s.id} · {s.completed ? "Review results" : "Continue"}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {MOCK_EXAMS.map((mock) => (
          <article key={mock.id} className="min-w-0 rounded-xl border bg-card p-5">
            <p className="mb-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">{user.testType === "academic" ? "Academic" : "General Training"}</p>
            <h2 className="text-lg font-semibold">{mock.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">Listening · Reading · Writing · Speaking</p>
            <p className="mt-2 text-xs text-muted-foreground">40 Listening questions · 40 Reading questions · 2 Writing tasks</p>
            <ExamForm mockId={mock.id} />
          </article>
        ))}
      </div>
      <p className="mt-6 text-xs text-muted-foreground">Original practice material with synthetic Listening audio. Some passages and questions recur across tests. Speaking results are saved in the Speaking section.</p>
    </>
  );
}

export default withPageSuspense(ExamPage);
