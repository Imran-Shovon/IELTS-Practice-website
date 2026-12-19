import { withPageSuspense } from "@/components/page-boundary";
import type { Metadata } from "next";
import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { Check, Undo2, TriangleAlert } from "lucide-react";
import { db } from "@/db";
import { SKILLS, mistakes } from "@/db/schema";
import { getCurrentUser } from "@/lib/dal";
import { formatDate, todayISO } from "@/lib/dates";
import { SKILL_LABELS } from "@/lib/skills";
import { deleteMistake, toggleMistakeFixed } from "@/app/actions/mistakes";
import { PageHeader, EmptyState } from "@/components/page-header";
import { SkillChip } from "@/components/skill-chip";
import { SkillFilter } from "@/components/skill-filter";
import { DeleteButton } from "@/components/delete-button";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { MistakeForm } from "./mistake-form";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Mistakes" };

async function MistakesPage({ searchParams }: PageProps<"/mistakes">) {
  const user = await getCurrentUser();
  const sp = await searchParams;
  const skill = SKILLS.find((s) => s === sp.skill);
  const showFixed = sp.show === "all";

  const all = await db
    .select()
    .from(mistakes)
    .where(eq(mistakes.userId, user.id))
    .orderBy(desc(mistakes.date), desc(mistakes.id));

  // Top problem areas: open mistakes grouped by skill + question type
  const counts = new Map<
    string,
    { skill: (typeof all)[number]["skill"]; type: string; n: number }
  >();
  for (const m of all) {
    if (m.fixed) continue;
    const key = `${m.skill}|${m.questionType}`;
    const c = counts.get(key) ?? { skill: m.skill, type: m.questionType, n: 0 };
    c.n++;
    counts.set(key, c);
  }
  const top = [...counts.values()].sort((a, b) => b.n - a.n).slice(0, 5);
  const topMax = top[0]?.n ?? 1;

  const list = all.filter(
    (m) => (!skill || m.skill === skill) && (showFixed || !m.fixed),
  );
  const openCount = all.filter((m) => !m.fixed).length;

  const showHref = (all: boolean) => {
    const p = new URLSearchParams();
    if (skill) p.set("skill", skill);
    if (all) p.set("show", "all");
    const s = p.toString();
    return s ? `/mistakes?${s}` : "/mistakes";
  };

  return (
    <>
      <PageHeader
        title="Mistakes"
        description="Every wrong answer is a lesson. Log the pattern, fix it, mark it fixed."
      >
        <Link href="/mistakes/review" className={buttonVariants()}>
          Review due mistakes
        </Link>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
        <Card>
          <CardHeader>
            <CardTitle>Log a mistake</CardTitle>
          </CardHeader>
          <CardContent>
            <MistakeForm today={todayISO()} />
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardTitle>Top problem areas</CardTitle>
            <CardDescription>
              {openCount} open mistake{openCount === 1 ? "" : "s"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {top.length === 0 ? (
              <p className="text-sm text-muted-foreground">Nothing open. 🎯</p>
            ) : (
              <ul className="flex flex-col gap-2.5">
                {top.map((t) => (
                  <li
                    key={`${t.skill}|${t.type}`}
                    className="flex flex-col gap-1"
                  >
                    <div className="flex justify-between gap-2 text-xs">
                      <span>
                        <span className="text-muted-foreground">
                          {SKILL_LABELS[t.skill]} ·{" "}
                        </span>
                        {t.type}
                      </span>
                      <span className="font-medium">{t.n}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-foreground/70"
                        style={{ width: `${(t.n / topMax) * 100}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold">Log</h2>
          <Link
            href={showHref(!showFixed)}
            className="text-xs text-muted-foreground underline underline-offset-4"
          >
            {showFixed ? "Hide fixed" : "Show fixed"}
          </Link>
        </div>
        <SkillFilter
          basePath="/mistakes"
          active={skill}
          options={SKILLS.map((s) => ({ value: s, label: SKILL_LABELS[s] }))}
        />
      </div>

      {list.length === 0 ? (
        <EmptyState
          icon={<TriangleAlert />}
          title={all.length ? "Nothing in this view" : "No mistakes logged yet"}
        >
          {all.length
            ? "Change the filter to see the rest."
            : "After each practice test, log the questions you got wrong. Patterns show up fast."}
        </EmptyState>
      ) : (
        <Card size="sm">
          <CardContent>
            <ul className="divide-y">
              {list.map((m) => (
                <li
                  key={m.id}
                  className={cn(
                    "flex items-start gap-3 py-2.5",
                    m.fixed && "opacity-60",
                  )}
                >
                  <div className="flex w-28 shrink-0 flex-col gap-1">
                    <SkillChip skill={m.skill} />
                    <span className="text-xs text-muted-foreground">
                      {formatDate(m.date)}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1 text-sm">
                    <p className="font-medium">{m.questionType}</p>
                    <p
                      className={cn(
                        "text-muted-foreground",
                        m.fixed && "line-through",
                      )}
                    >
                      {m.description}
                    </p>
                  </div>
                  <form action={toggleMistakeFixed.bind(null, m.id)}>
                    <Button
                      type="submit"
                      variant="ghost"
                      size="sm"
                      title={m.fixed ? "Mark as open" : "Mark as fixed"}
                    >
                      {m.fixed ? <Undo2 /> : <Check />}
                      {m.fixed ? "Reopen" : "Fixed"}
                    </Button>
                  </form>
                  <DeleteButton
                    action={deleteMistake.bind(null, m.id)}
                    label="Delete mistake"
                  />
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </>
  );
}

export default withPageSuspense(MistakesPage);
