import Link from "next/link";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { examSessions, writingEntries } from "@/db/schema";
import { EXAM_PHASES, weightedWritingBand } from "@/lib/exam";
import { PageHeader } from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";
import { SectionForm } from "../start-form";

export async function SectionMenu({ exam, mockId }: {
  exam: typeof examSessions.$inferSelect; mockId: number;
}) {
  const finished = [exam.listeningAttemptId, exam.readingAttemptId, exam.task1EntryId];
  const done = finished.filter(Boolean).length;
  const [task1, task2] = await Promise.all([exam.task1EntryId, exam.task2EntryId].map((id) =>
    id ? db.query.writingEntries.findFirst({
      where: and(eq(writingEntries.id, id), eq(writingEntries.userId, exam.userId)),
    }) : Promise.resolve(null),
  ));
  return (
    <>
      <PageHeader title={`Mock Test ${mockId}`}
        back={{ href: "/exam", label: "All 40 mock tests" }}
        description="Choose the section you want to take. You can complete sections in any order." />
      <div className="mb-6 rounded-xl border bg-card p-4 text-sm">
        <p>{exam.testType === "academic" ? "Academic" : "General Training"} · Attempt #{exam.id}</p>
        <p className="mt-1 text-muted-foreground">{done}/3 Listening, Reading and Writing sections completed. Speaking is saved separately.</p>
        {exam.stage >= 0 && <p className="mt-2">Your {EXAM_PHASES[exam.stage].title} timer is running. Resume and submit it before starting another section.</p>}
        {exam.completed && <p className="mt-2 font-medium">Listening, Reading and Writing completed. Review your results below.</p>}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {EXAM_PHASES.map((section, stage) => {
          const submitted = Boolean(finished[stage]);
          const active = exam.stage === stage;
          return (
            <section key={section.title} className="min-w-0 rounded-xl border bg-card p-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-semibold">{section.title}</h2>
                <span className="text-xs text-muted-foreground">{submitted ? "Completed" : active ? "In progress" : "Not started"}</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{section.seconds / 60} minutes · {stage === 2 ? "Task 1 and Task 2" : "40 questions"}</p>
              {submitted ? (
                stage < 2 ? <Link className={buttonVariants({ variant: "outline", className: "mt-4 w-full" })}
                  href={`/practice/results/${finished[stage]}`}>Review {section.title}</Link> :
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Link className="text-sm text-primary underline" href={`/writing/${exam.task1EntryId}`}>Review Writing Task 1</Link>
                    <Link className="text-sm text-primary underline" href={`/writing/${exam.task2EntryId}`}>Review Writing Task 2</Link>
                  </div>
              ) : active ? (
                <Link href={`/exam/${exam.id}`} className={buttonVariants({ className: "mt-4 w-full" })}>Resume {section.title}</Link>
              ) : <SectionForm id={exam.id} stage={stage} title={section.title} disabled={exam.stage >= 0} />}
            </section>
          );
        })}
        <section className="min-w-0 rounded-xl border bg-card p-5">
          <h2 className="text-lg font-semibold">Speaking</h2>
          <p className="mt-2 text-sm text-muted-foreground">11–14 minutes · Interview, cue card and discussion</p>
          <Link href={`/speaking/mock?mock=${mockId}`} className={buttonVariants({ variant: "outline", className: "mt-4 w-full" })}>Start Speaking</Link>
          <p className="mt-3 text-xs text-muted-foreground">Uses this mock test&apos;s cue card. Your transcript and feedback appear in Speaking.</p>
        </section>
      </div>
      {task1 && task2 && <p className="mt-5 rounded-xl bg-accent p-4 text-sm">
        {task1.aiBand != null && task2.aiBand != null
          ? `Weighted Writing estimate: ${weightedWritingBand(task1.aiBand, task2.aiBand).toFixed(1)} (Task 2 counts twice). AI guidance, not an official result.`
          : "Your weighted Writing estimate appears once both essays have feedback."}
      </p>}
    </>
  );
}
