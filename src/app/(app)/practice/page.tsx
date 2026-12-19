import { withPageSuspense } from "@/components/page-boundary";
import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { CheckCircle2, Headphones, BookOpenText } from "lucide-react";
import { db } from "@/db";
import { exercises, exerciseAttempts } from "@/db/schema";
import { getCurrentUser } from "@/lib/dal";
import { getAiConfig } from "@/lib/ai-config";
import { DRILL_BANK } from "@/lib/drills";
import { PageHeader } from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { DrillButtons } from "./drill-buttons";

export const metadata = { title: "Listening & Reading" };

type Item = { key: string; title: string; skill: "reading" | "listening"; minutes: number; total: number };

async function PracticePage() {
  const user = await getCurrentUser();
  const [custom, attempts, aiCfg] = await Promise.all([
    db.select().from(exercises).where(eq(exercises.userId, user.id)).orderBy(desc(exercises.id)),
    db
      .select()
      .from(exerciseAttempts)
      .where(eq(exerciseAttempts.userId, user.id))
      .orderBy(desc(exerciseAttempts.id)),
    getAiConfig(user.id),
  ]);

  const best = new Map<string, { score: number; total: number }>();
  for (const a of attempts) {
    const b = best.get(a.exerciseKey);
    if (!b || a.score > b.score) best.set(a.exerciseKey, { score: a.score, total: a.total });
  }

  const builtIn: Item[] = DRILL_BANK.map((e) => ({
    key: e.key,
    title: e.title,
    skill: e.skill,
    minutes: e.minutes,
    total: e.content.questions.length,
  }));
  const mine: Item[] = custom.map((e) => ({
    key: `custom-${e.id}`,
    title: e.title,
    skill: e.skill,
    minutes: e.minutes,
    total: e.content.questions.length,
  }));

  const sections = [
    { skill: "listening" as const, label: "Listening", icon: Headphones },
    { skill: "reading" as const, label: "Reading", icon: BookOpenText },
  ];

  return (
    <>
      <PageHeader
        title="Listening & Reading"
        description="Short original drills on a new topic each time. Check the evidence, then turn wrong answers into review cards."
      >
        <Link href="/practice/new" className={buttonVariants({ variant: "outline" })}>
          Add your material
        </Link>
        <Link href="/exam" className={buttonVariants({ variant: "outline" })}>
          Full mock exam
        </Link>
      </PageHeader>

      <div className="flex flex-col gap-10">
        {sections.map(({ skill, label, icon: Icon }) => {
          const list = builtIn.filter((e) => e.skill === skill);
          const done = list.filter((e) => best.has(e.key)).length;
          return (
            <section key={skill}>
              <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="flex items-center gap-2 text-lg font-semibold">
                    <Icon className="size-5 text-primary" /> {label}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {done} of {list.length} built-in sets done
                    {done === list.length ? " — use AI for unlimited new topics" : ""}
                  </p>
                </div>
                <DrillButtons skill={skill} aiOn={!!aiCfg} allDone={done === list.length} />
              </div>
              {[
                {
                  title: skill === "listening" ? "Full sections · about 5 minutes of audio" : "Full passages · 20 minutes, 13 questions",
                  items: list.filter((e) => e.total >= 10),
                },
                { title: list.some((e) => e.total >= 10) ? "Short drills" : "", items: list.filter((e) => e.total < 10) },
              ]
                .filter((g) => g.items.length)
                .map((g) => (
                  <div key={g.title} className="mb-5 last:mb-0">
                    {g.title && <h3 className="mb-2 text-sm font-medium text-muted-foreground">{g.title}</h3>}
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {g.items.map((e) => (
                        <DrillCard key={e.key} item={e} best={best.get(e.key)} />
                      ))}
                    </div>
                  </div>
                ))}
            </section>
          );
        })}

        {mine.length > 0 && (
          <section>
            <h2 className="mb-1 text-lg font-semibold">Your sets</h2>
            <p className="mb-4 text-sm text-muted-foreground">AI-generated sets and material you added.</p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {mine.map((e) => (
                <DrillCard key={e.key} item={e} best={best.get(e.key)} showSkill />
              ))}
            </div>
          </section>
        )}

        <section>
          <h2 className="mb-3 text-lg font-semibold">Recent attempts</h2>
          <div className="space-y-2">
            {attempts.length ? (
              attempts.slice(0, 20).map((a) => (
                <Link
                  key={a.id}
                  href={`/practice/results/${a.id}`}
                  className="flex justify-between gap-3 rounded-xl border bg-card p-4 text-sm hover:bg-accent"
                >
                  <span>{a.title}</span>
                  <strong className="tabular-nums">
                    {a.score}/{a.total}
                  </strong>
                </Link>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">Your saved answer reviews will appear here.</p>
            )}
          </div>
          <p className="mt-6 text-xs text-muted-foreground">
            These drills are original practice material, not official IELTS tests.{" "}
            <a
              className="text-primary underline"
              target="_blank"
              rel="noreferrer"
              href="https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test"
            >
              Official IELTS sample resources
            </a>
          </p>
        </section>
      </div>
    </>
  );
}

function DrillCard({
  item,
  best,
  showSkill,
}: {
  item: Item;
  best?: { score: number; total: number };
  showSkill?: boolean;
}) {
  return (
    <Link
      href={`/practice/${item.key}`}
      className={cn(
        "flex flex-col gap-1.5 rounded-2xl border bg-card p-4 shadow-xs transition-colors hover:bg-accent",
        best && "bg-card/60",
      )}
    >
      <span className="font-medium">{item.title.replace(/^(AI )?(Reading|Listening):\s*/, "")}</span>
      <span className="text-xs text-muted-foreground">
        {showSkill ? `${item.skill} · ` : ""}
        {item.total} questions · {item.minutes} min
        {item.total >= 10 && (
          <span className="ml-2 rounded-full bg-accent px-2 py-0.5 font-medium text-primary">
            {item.skill === "listening" ? "Full section" : "Full passage"}
          </span>
        )}
      </span>
      {best ? (
        <span className="flex items-center gap-1 text-xs font-medium text-success">
          <CheckCircle2 className="size-3.5" /> Done · best {best.score}/{best.total}
        </span>
      ) : (
        <span className="text-xs text-primary">New</span>
      )}
    </Link>
  );
}

export default withPageSuspense(PracticePage);
