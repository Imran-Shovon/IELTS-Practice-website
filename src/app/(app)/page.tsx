import Link from "next/link";
import { and, desc, eq, gte, lte, sql } from "drizzle-orm";
import { BookOpen, CalendarClock, ClipboardCheck, Clock, Flame, Mic, NotebookPen, PenLine, Target } from "lucide-react";
import { db } from "@/db";
import { practiceTests, studySessions, vocabulary } from "@/db/schema";
import { getCurrentUser } from "@/lib/dal";
import { addDays, currentStreak, daysBetween, formatDate, todayISO } from "@/lib/dates";
import { formatBand, overallBand } from "@/lib/band";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { buttonVariants } from "@/components/ui/button";

const TEST_SKILLS = ["listening", "reading", "writing", "speaking"] as const;

export default async function DashboardPage() {
  const user = await getCurrentUser();
  const today = todayISO();

  const [todayRow, studyDates, weekRow, latestTests, dueRow] = await Promise.all([
    db
      .select({ minutes: sql<number>`coalesce(sum(${studySessions.minutes}), 0)` })
      .from(studySessions)
      .where(and(eq(studySessions.userId, user.id), eq(studySessions.date, today))),
    db
      .selectDistinct({ date: studySessions.date })
      .from(studySessions)
      .where(eq(studySessions.userId, user.id)),
    db
      .select({ minutes: sql<number>`coalesce(sum(${studySessions.minutes}), 0)` })
      .from(studySessions)
      .where(
        and(eq(studySessions.userId, user.id), gte(studySessions.date, addDays(today, -6))),
      ),
    db
      .select({ skill: practiceTests.skill, band: practiceTests.band })
      .from(practiceTests)
      .where(eq(practiceTests.userId, user.id))
      .orderBy(desc(practiceTests.date), desc(practiceTests.id)),
    db
      .select({ n: sql<number>`count(*)` })
      .from(vocabulary)
      .where(and(eq(vocabulary.userId, user.id), lte(vocabulary.nextReviewAt, today))),
  ]);
  const dueWords = dueRow[0]?.n ?? 0;

  const todayMinutes = todayRow[0]?.minutes ?? 0;
  const weekMinutes = weekRow[0]?.minutes ?? 0;
  const streak = currentStreak(studyDates.map((d) => d.date), today);
  const daysLeft = user.examDate ? daysBetween(today, user.examDate) : null;
  const goalPct = Math.min(100, Math.round((todayMinutes / user.dailyGoalMinutes) * 100));

  const latestBand = Object.fromEntries(
    TEST_SKILLS.map((s) => [s, latestTests.find((t) => t.skill === s)?.band ?? null]),
  ) as Record<(typeof TEST_SKILLS)[number], number | null>;
  const known = Object.values(latestBand).filter((b): b is number => b != null);
  const overall = known.length === 4 ? overallBand(known) : null;

  return (
    <>
      <PageHeader
        title={`Hi, ${user.name.split(" ")[0]}`}
        description={`IELTS ${user.testType === "academic" ? "Academic" : "General Training"} · Target band ${formatBand(user.targetBand)}`}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={<CalendarClock />}
          label="Exam countdown"
          value={
            daysLeft == null ? "Not set" : daysLeft >= 0 ? `${daysLeft} days` : "Exam passed"
          }
          hint={
            user.examDate ? (
              formatDate(user.examDate)
            ) : (
              <Link href="/settings" className="underline underline-offset-4">
                Set your exam date
              </Link>
            )
          }
        />
        <StatCard
          icon={<Clock />}
          label="Today"
          value={`${todayMinutes} / ${user.dailyGoalMinutes} min`}
          hint={<Progress value={goalPct} className="mt-1" />}
        />
        <StatCard
          icon={<Flame />}
          label="Study streak"
          value={`${streak} ${streak === 1 ? "day" : "days"}`}
          hint={`${Math.round(weekMinutes / 6) / 10} h in the last 7 days`}
        />
        <StatCard
          icon={<Target />}
          label="Estimated overall"
          value={formatBand(overall)}
          hint={
            overall == null
              ? "Log a test for all 4 skills"
              : overall >= user.targetBand
                ? "On target 🎯"
                : `${(user.targetBand - overall).toFixed(1)} below target`
          }
        />
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <Link href="/log" className={buttonVariants({ variant: "outline" })}><NotebookPen />Log study</Link>
        <Link href="/tests" className={buttonVariants({ variant: "outline" })}><ClipboardCheck />Log a test</Link>
        <Link href="/writing/new" className={buttonVariants({ variant: "outline" })}><PenLine />Write an essay</Link>
        <Link href="/speaking/new" className={buttonVariants({ variant: "outline" })}><Mic />Practise speaking</Link>
        <Link href="/vocabulary/review" className={buttonVariants({ variant: dueWords ? "default" : "outline" })}>
          <BookOpen />
          {dueWords ? `Review ${dueWords} word${dueWords === 1 ? "" : "s"}` : "Vocabulary"}
        </Link>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Latest band per skill</CardTitle>
          <CardDescription>From your most recent practice test in each skill.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-4">
          {TEST_SKILLS.map((skill) => {
            const band = latestBand[skill];
            const pct = band == null ? 0 : (band / 9) * 100;
            return (
              <div key={skill} className="flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm capitalize">{skill}</span>
                  <span
                    className={
                      band != null && band < user.targetBand
                        ? "font-semibold text-destructive"
                        : "font-semibold"
                    }
                  >
                    {formatBand(band)}
                  </span>
                </div>
                <Progress value={pct} />
              </div>
            );
          })}
        </CardContent>
      </Card>

      {studyDates.length === 0 && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Get started</CardTitle>
            <CardDescription>Three steps to set up your preparation.</CardDescription>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal space-y-2 pl-5 text-sm">
              <li>
                Set your exam date and daily goal in{" "}
                <Link href="/settings" className="underline underline-offset-4">
                  Settings
                </Link>
                .
              </li>
              <li>Take one full diagnostic mock test and log the scores.</li>
              <li>Log every study session — even 15 minutes counts.</li>
            </ol>
            <Link href="/settings" className={buttonVariants({ className: "mt-4" })}>
              Open settings
            </Link>
          </CardContent>
        </Card>
      )}
    </>
  );
}

function StatCard({
  icon,
  label,
  value,
  hint,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  hint?: React.ReactNode;
}) {
  return (
    <Card size="sm">
      <CardContent className="flex flex-col gap-1">
        <div className="flex items-center gap-2 text-xs text-muted-foreground [&_svg]:size-3.5">
          {icon}
          {label}
        </div>
        <p className="text-xl font-semibold">{value}</p>
        {hint && <div className="text-xs text-muted-foreground">{hint}</div>}
      </CardContent>
    </Card>
  );
}
