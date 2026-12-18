import { NotebookPen } from "lucide-react";
import type { Metadata } from "next";
import { and, desc, eq, gte, sql } from "drizzle-orm";
import { db } from "@/db";
import { SKILLS, studySessions, type Skill } from "@/db/schema";
import { getCurrentUser } from "@/lib/dal";
import { addDays, formatDate, todayISO } from "@/lib/dates";
import { SKILL_LABELS, formatMinutes } from "@/lib/skills";
import { deleteStudySession } from "@/app/actions/study-log";
import { PageHeader, EmptyState } from "@/components/page-header";
import { SkillChip } from "@/components/skill-chip";
import { SkillFilter } from "@/components/skill-filter";
import { DeleteButton } from "@/components/delete-button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { StudyForm } from "./study-form";

export const metadata: Metadata = { title: "Study Log" };

const HISTORY_LIMIT = 200;

export default async function StudyLogPage({ searchParams }: PageProps<"/log">) {
  const user = await getCurrentUser();
  const today = todayISO();
  const weekStart = addDays(today, -6);
  const { skill: skillParam } = await searchParams;
  const skill = SKILLS.find((s) => s === skillParam);

  const [weekBySkill, entries] = await Promise.all([
    db
      .select({
        skill: studySessions.skill,
        minutes: sql<number>`sum(${studySessions.minutes})`,
      })
      .from(studySessions)
      .where(and(eq(studySessions.userId, user.id), gte(studySessions.date, weekStart)))
      .groupBy(studySessions.skill),
    db
      .select()
      .from(studySessions)
      .where(
        and(
          eq(studySessions.userId, user.id),
          skill ? eq(studySessions.skill, skill) : undefined,
        ),
      )
      .orderBy(desc(studySessions.date), desc(studySessions.id))
      .limit(HISTORY_LIMIT),
  ]);

  const weekTotal = weekBySkill.reduce((a, r) => a + r.minutes, 0);
  const weekMax = Math.max(1, ...weekBySkill.map((r) => r.minutes));
  const weekMap = new Map<Skill, number>(weekBySkill.map((r) => [r.skill, r.minutes]));
  const weekGoal = user.dailyGoalMinutes * 7;

  // Group entries by date
  const days = new Map<string, typeof entries>();
  for (const e of entries) {
    const list = days.get(e.date) ?? [];
    list.push(e);
    days.set(e.date, list);
  }

  return (
    <>
      <PageHeader title="Study Log" description="Log every session — even 15 minutes counts." />

      <div className="grid gap-6 lg:grid-cols-[1fr_18rem]">
        <Card>
          <CardHeader>
            <CardTitle>Add a session</CardTitle>
          </CardHeader>
          <CardContent>
            <StudyForm today={today} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Last 7 days</CardTitle>
            <CardDescription>
              {formatMinutes(weekTotal)} of {formatMinutes(weekGoal)} goal
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <Progress value={Math.min(100, (weekTotal / weekGoal) * 100)} />
            {SKILLS.map((s) => {
              const m = weekMap.get(s) ?? 0;
              return (
                <div key={s} className="flex flex-col gap-1">
                  <div className="flex justify-between text-xs">
                    <span>{SKILL_LABELS[s]}</span>
                    <span className="text-muted-foreground">{m ? formatMinutes(m) : "–"}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-foreground/70"
                      style={{ width: `${(m / weekMax) * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">History</h2>
        <SkillFilter
          basePath="/log"
          active={skill}
          options={SKILLS.map((s) => ({ value: s, label: SKILL_LABELS[s] }))}
        />
      </div>

      {days.size === 0 ? (
        <EmptyState icon={<NotebookPen />} title={skill ? `No ${SKILL_LABELS[skill]} sessions yet` : "No study sessions yet"}>
          {skill ? "Try another skill filter, or log a session above." : "Log your first session above — even 15 minutes counts toward your streak."}
        </EmptyState>
      ) : (
        <div className="flex flex-col gap-4">
          {[...days].map(([date, list]) => (
            <Card key={date} size="sm">
              <CardHeader>
                <CardTitle className="flex justify-between">
                  <span>
                    {date === today ? "Today" : date === addDays(today, -1) ? "Yesterday" : formatDate(date)}
                  </span>
                  <span className="text-muted-foreground">
                    {formatMinutes(list.reduce((a, e) => a + e.minutes, 0))}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="divide-y">
                  {list.map((e) => (
                    <li key={e.id} className="flex items-start gap-3 py-2 first:pt-0 last:pb-0">
                      <div className="flex w-24 shrink-0 flex-col gap-1">
                        <SkillChip skill={e.skill} />
                        <span className="text-xs text-muted-foreground">{formatMinutes(e.minutes)}</span>
                      </div>
                      <div className="min-w-0 flex-1 text-sm">
                        {e.material && <p className="font-medium">{e.material}</p>}
                        {e.notes && <p className="text-muted-foreground">{e.notes}</p>}
                      </div>
                      <DeleteButton
                        action={deleteStudySession.bind(null, e.id)}
                        label="Delete session"
                      />
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
          {entries.length === HISTORY_LIMIT && (
            <p className="text-center text-xs text-muted-foreground">
              Showing the latest {HISTORY_LIMIT} sessions.
            </p>
          )}
        </div>
      )}
    </>
  );
}
