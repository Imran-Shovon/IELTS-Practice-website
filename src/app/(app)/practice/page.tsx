import { withPageSuspense } from "@/components/page-boundary";
import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { exercises, exerciseAttempts } from "@/db/schema";
import { getCurrentUser } from "@/lib/dal";
import { STARTER_EXERCISES } from "@/lib/practice";
import { PageHeader } from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
export const metadata = { title: "Listening & Reading" };
async function PracticePage() {
  const user = await getCurrentUser();
  const [custom, attempts] = await Promise.all([
    db.select().from(exercises).where(eq(exercises.userId, user.id)),
    db
      .select()
      .from(exerciseAttempts)
      .where(eq(exerciseAttempts.userId, user.id))
      .orderBy(desc(exerciseAttempts.id))
      .limit(20),
  ]);
  const bank = [
    ...STARTER_EXERCISES.map((e) => ({
      key: e.key,
      title: e.title,
      skill: e.skill,
      minutes: e.minutes,
      total: e.content.questions.length,
    })),
    ...custom.map((e) => ({
      key: `custom-${e.id}`,
      title: e.title,
      skill: e.skill,
      minutes: e.minutes,
      total: e.content.questions.length,
    })),
  ];
  return (
    <>
      <PageHeader
        title="Listening & Reading"
        description="Practise, check the evidence, and turn wrong answers into review cards."
      >
        <Link href="/practice/new" className={buttonVariants()}>
          Add your material
        </Link>
        <Link href="/exam" className={buttonVariants({ variant: "outline" })}>
          Full mock exam
        </Link>
      </PageHeader>
      <p className="mb-5 text-sm text-muted-foreground">
        Start with the original short drills below, or add material you have
        permission to use.{" "}
        <a
          className="text-primary underline"
          target="_blank"
          rel="noreferrer"
          href="https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test"
        >
          Official IELTS sample resources
        </a>
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {bank.map((e) => (
          <Card key={e.key}>
            <CardContent className="space-y-3">
              <h2 className="font-semibold">{e.title}</h2>
              <p className="text-sm text-muted-foreground">
                {e.skill} · {e.total} questions · {e.minutes} min
                {e.total < 40 ? " · short drill" : " · full section"}
              </p>
              <Link
                className={buttonVariants({ variant: "outline" })}
                href={`/practice/${e.key}`}
              >
                Start practice
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
      <h2 className="mt-8 mb-3 text-lg font-semibold">Recent attempts</h2>
      <div className="space-y-2">
        {attempts.length ? (
          attempts.map((a) => (
            <Link
              key={a.id}
              href={`/practice/results/${a.id}`}
              className="flex justify-between gap-3 rounded-xl border bg-card p-4 text-sm"
            >
              <span>{a.title}</span>
              <strong>
                {a.score}/{a.total}
              </strong>
            </Link>
          ))
        ) : (
          <p className="text-sm text-muted-foreground">
            Your saved answer reviews will appear here.
          </p>
        )}
      </div>
    </>
  );
}

export default withPageSuspense(PracticePage);
