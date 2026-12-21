import { withPageSuspense } from "@/components/page-boundary";
import Link from "next/link";
import { and, desc, eq, gte, lte, max, sql } from "drizzle-orm";
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Flame,
  Headphones,
  Mic,
  NotebookPen,
  PenLine,
  BookOpenText,
  Sparkles,
  SpellCheck,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import { db } from "@/db";
import {
  mistakes,
  mockTests,
  planTasks,
  practiceTests,
  studySessions,
  vocabulary,
} from "@/db/schema";
import { readinessBySkill } from "@/lib/readiness";
import { getCurrentUser } from "@/lib/dal";
import { dailyWordsToday } from "@/lib/daily-words";
import { grammarReviewState } from "@/lib/grammar/review";
import {
  addDays,
  currentHour,
  currentStreak,
  daysBetween,
  formatDate,
  todayISO,
  weekdayShort,
} from "@/lib/dates";
import { formatBand, overallBand } from "@/lib/band";
import { SKILL_COLORS, SKILL_LABELS, formatMinutes } from "@/lib/skills";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const TEST_SKILLS = ["listening", "reading", "writing", "speaking"] as const;
type TestSkill = (typeof TEST_SKILLS)[number];

const SKILL_ICON: Record<TestSkill, LucideIcon> = {
  listening: Headphones,
  reading: BookOpenText,
  writing: PenLine,
  speaking: Mic,
};
const SKILL_HOME: Record<TestSkill, string> = {
  listening: "/practice",
  reading: "/practice",
  writing: "/writing",
  speaking: "/speaking",
};

type Task = {
  icon: LucideIcon;
  color?: string;
  title: string;
  detail: string;
  href: string;
  cta: string;
};

async function TodayPage() {
  const user = await getCurrentUser();
  const today = todayISO();
  const weekStart = addDays(today, -6);

  const [
    dayRows,
    studyDates,
    latestTests,
    dueRow,
    openMistakesRow,
    lastMockRow,
  ] = await Promise.all([
    db
      .select({
        date: studySessions.date,
        minutes: sql<number>`sum(${studySessions.minutes})`,
      })
      .from(studySessions)
      .where(
        and(
          eq(studySessions.userId, user.id),
          gte(studySessions.date, weekStart),
        ),
      )
      .groupBy(studySessions.date),
    db
      .selectDistinct({ date: studySessions.date })
      .from(studySessions)
      .where(eq(studySessions.userId, user.id)),
    db
      .select()
      .from(practiceTests)
      .where(eq(practiceTests.userId, user.id))
      .orderBy(desc(practiceTests.date), desc(practiceTests.id)),
    db
      .select({ n: sql<number>`count(*)` })
      .from(vocabulary)
      .where(
        and(
          eq(vocabulary.userId, user.id),
          lte(vocabulary.nextReviewAt, today),
        ),
      ),
    db
      .select({ n: sql<number>`count(*)` })
      .from(mistakes)
      .where(and(eq(mistakes.userId, user.id), eq(mistakes.fixed, false))),
    db
      .select({ date: max(mockTests.date) })
      .from(mockTests)
      .where(
        and(eq(mockTests.userId, user.id), eq(mockTests.status, "completed")),
      ),
  ]);

  const minutesByDay = new Map(dayRows.map((r) => [r.date, Number(r.minutes)]));
  const week = Array.from({ length: 7 }, (_, i) => {
    const date = addDays(weekStart, i);
    return { date, minutes: minutesByDay.get(date) ?? 0 };
  });
  const todayMinutes = minutesByDay.get(today) ?? 0;
  const weekMinutes = week.reduce((a, d) => a + d.minutes, 0);
  const streak = currentStreak(
    studyDates.map((d) => d.date),
    today,
  );
  const daysLeft = user.examDate ? daysBetween(today, user.examDate) : null;
  const dueWords = Number(dueRow[0]?.n ?? 0);
  const openMistakes = Number(openMistakesRow[0]?.n ?? 0);
  const lastMock = lastMockRow[0]?.date ?? null;
  const goal = user.dailyGoalMinutes;

  const readiness = readinessBySkill(latestTests, today, user.testType);
  const latest = Object.fromEntries(
    readiness.map((s) => [s.skill, s.band]),
  ) as Record<TestSkill, number | null>;
  const todaysPlan = await db
    .select()
    .from(planTasks)
    .where(and(eq(planTasks.userId, user.id), eq(planTasks.date, today)));
  const known = TEST_SKILLS.map((s) => latest[s]).filter(
    (b): b is number => b != null,
  );
  const overall = known.length === 4 ? overallBand(known) : null;

  const [daily, grammar] = await Promise.all([
    dailyWordsToday(user.id),
    grammarReviewState(user.id),
  ]);
  const tasks = planToday({
    hasExamDate: !!user.examDate,
    dueWords,
    dailyWords: { ...daily, size: user.dailyNewWords },
    latest,
    target: user.targetBand,
    lastMock,
    today,
    openMistakes,
    minutesLeft: Math.max(0, goal - todayMinutes),
    grammar: { due: grammar.due.length, next: grammar.next },
  });

  const hour = currentHour();
  const greeting =
    hour < 5
      ? "Burning the midnight oil"
      : hour < 12
        ? "Good morning"
        : hour < 17
          ? "Good afternoon"
          : "Good evening";
  const firstName = user.name.split(" ")[0];
  const isNew = studyDates.length === 0 && latestTests.length === 0;

  return (
    <div className="flex flex-col gap-6">
      {/* Hero */}
      <section className="grid gap-5 lg:grid-cols-3">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--hero-from)] to-[var(--hero-to)] p-6 text-white shadow-lg shadow-primary/20 dark:shadow-none md:p-8 lg:col-span-2">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -right-16 size-72 rounded-full bg-white/10 blur-2xl"
          />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-2">
              <p className="text-sm font-medium opacity-80">
                {formatDate(today)}
              </p>
              <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                {greeting}, {firstName}
              </h1>
              <p className="max-w-md text-sm opacity-85 md:text-[0.95rem]">
                {daysLeft == null
                  ? "Set your exam date so your plan can count down to it."
                  : daysLeft > 0
                    ? `${daysLeft} days until your exam on ${formatDate(user.examDate!)}. ${todayMinutes >= goal ? "Today's goal is done — great work." : "Small, steady sessions add up."}`
                    : daysLeft === 0
                      ? "It's exam day. You've prepared for this — good luck!"
                      : "Your exam date has passed. Update it in Settings if you're re-sitting."}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Link
                  href="/log"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-white px-3.5 text-sm font-medium text-[oklch(0.35_0.15_282)] shadow-sm transition-colors hover:bg-white/90"
                >
                  <NotebookPen className="size-4" />
                  Log study
                </Link>
                <Link
                  href="/speaking/mock"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-white/15 px-3.5 text-sm font-medium ring-1 ring-white/25 transition-colors hover:bg-white/25"
                >
                  <Mic className="size-4" />
                  Mock speaking test
                </Link>
              </div>
            </div>
            <GoalRing minutes={todayMinutes} goal={goal} />
          </div>
        </div>

        <Card className="justify-between">
          <CardHeader>
            <CardDescription>Recent full-test estimate</CardDescription>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-semibold tracking-tight tabular-nums">
                {formatBand(overall)}
              </span>
              <span className="text-sm text-muted-foreground">
                / target {formatBand(user.targetBand)}
              </span>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <ul className="grid grid-cols-4 gap-2">
              {TEST_SKILLS.map((sk) => (
                <li
                  key={sk}
                  className="rounded-xl bg-muted/70 px-2 py-2 text-center"
                >
                  <span
                    className="block text-[0.7rem] font-medium text-muted-foreground"
                    title={SKILL_LABELS[sk]}
                  >
                    {SKILL_LABELS[sk][0]}
                  </span>
                  <span
                    className={cn(
                      "block text-sm font-semibold tabular-nums",
                      latest[sk] != null &&
                        latest[sk]! < user.targetBand &&
                        "text-destructive",
                    )}
                  >
                    {formatBand(latest[sk])}
                  </span>
                </li>
              ))}
            </ul>
            <BandScale value={overall} target={user.targetBand} />
            <p className="text-xs text-muted-foreground">
              Average of up to 3 full sections per skill in the last 30 days.
              Short exercises and transcript-only AI scores are excluded.
            </p>
            <p className="text-xs text-muted-foreground">
              {readiness
                .map(
                  (s) =>
                    `${SKILL_LABELS[s.skill]}: ${s.count} result${s.count === 1 ? "" : "s"}${s.date ? `, latest ${formatDate(s.date)}` : ""}`,
                )
                .join(" · ")}
            </p>
            <p className="text-sm text-muted-foreground">
              {overall == null
                ? `Log a practice test in ${4 - known.length === 4 ? "all four skills" : `the remaining ${4 - known.length} skill${4 - known.length === 1 ? "" : "s"}`} to see your estimate.`
                : overall >= user.targetBand
                  ? "You're at your target. Keep it steady under exam conditions."
                  : `${(user.targetBand - overall).toFixed(1)} to go. Focus on your weakest skill below.`}
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Quick stats */}
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-card p-5">
        <div>
          <h2 className="font-semibold">Your study plan</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {todaysPlan.length
              ? `${todaysPlan.filter((t) => t.done).length}/${todaysPlan.length} tasks complete today. Next: ${todaysPlan.find((t) => !t.done)?.title ?? "All planned tasks complete"}`
              : "Set your available time and plan the next seven days."}
          </p>
        </div>
        <Link href="/plan" className={buttonVariants({ variant: "outline" })}>
          Open weekly plan
        </Link>
      </section>
      <section
        className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4"
        aria-label="Key numbers"
      >
        <MiniStat
          icon={Flame}
          label="Streak"
          value={`${streak} day${streak === 1 ? "" : "s"}`}
          accent={streak > 0}
        />
        <MiniStat
          icon={CalendarClock}
          label="Last 7 days"
          value={formatMinutes(weekMinutes)}
        />
        <MiniStat
          icon={BookOpen}
          label="Words due"
          value={String(dueWords)}
          href={dueWords ? "/vocabulary/review" : "/vocabulary"}
        />
        <MiniStat
          icon={TriangleAlert}
          label="Open mistakes"
          value={String(openMistakes)}
          href="/mistakes"
        />
      </section>

      <section className="grid gap-5 lg:grid-cols-3">
        {/* Up next */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="size-4 text-primary" /> Up next
            </CardTitle>
            <CardDescription>
              Picked from your scores, reviews and today&apos;s goal.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {tasks.length === 0 ? (
              <div className="flex items-center gap-3 rounded-xl bg-success/10 px-4 py-4 text-sm">
                <CheckCircle2 className="size-5 text-success" />
                You&apos;re all caught up for today. Rest well — consistency
                beats cramming.
              </div>
            ) : (
              <ol className="flex flex-col gap-2">
                {tasks.map((t, i) => (
                  <li key={t.title}>
                    <Link
                      href={t.href}
                      className={cn(
                        "group flex items-center gap-4 rounded-xl border px-4 py-3 transition-all hover:border-primary/40 hover:bg-accent/40",
                        i === 0 && "border-primary/30 bg-accent/40",
                      )}
                    >
                      <span
                        className="grid size-10 shrink-0 place-items-center rounded-xl bg-muted"
                        style={
                          t.color
                            ? {
                                backgroundColor: `color-mix(in oklch, ${t.color} 16%, transparent)`,
                                color: t.color,
                              }
                            : undefined
                        }
                      >
                        <t.icon className="size-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium">
                          {t.title}
                        </span>
                        <span className="block text-xs text-muted-foreground">
                          {t.detail}
                        </span>
                      </span>
                      <span className="hidden items-center gap-1 text-sm font-medium text-primary sm:flex">
                        {t.cta}
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                      <ArrowRight className="size-4 text-primary sm:hidden" />
                    </Link>
                  </li>
                ))}
              </ol>
            )}
          </CardContent>
        </Card>

        {/* This week */}
        <Card>
          <CardHeader>
            <CardTitle>This week</CardTitle>
            <CardDescription>
              {formatMinutes(weekMinutes)} of {formatMinutes(goal * 7)} goal
            </CardDescription>
          </CardHeader>
          <CardContent>
            <WeekBars days={week} goal={goal} today={today} />
          </CardContent>
        </Card>
      </section>

      {/* Skills */}
      <section aria-labelledby="skills-heading">
        <div className="mb-3 flex items-end justify-between">
          <h2
            id="skills-heading"
            className="text-lg font-semibold tracking-tight"
          >
            Your skills
          </h2>
          <Link
            href="/progress"
            className="text-sm font-medium text-primary hover:underline"
          >
            See progress
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
          {TEST_SKILLS.map((s) => (
            <SkillCard
              key={s}
              skill={s}
              band={latest[s]}
              target={user.targetBand}
            />
          ))}
        </div>
      </section>

      {isNew && (
        <Card>
          <CardHeader>
            <CardTitle>Set up in three steps</CardTitle>
            <CardDescription>
              About five minutes, then the plan above adapts to you.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ol className="grid gap-3 md:grid-cols-3">
              {[
                {
                  n: 1,
                  title: "Set your exam date & goal",
                  href: "/settings",
                  cta: "Open settings",
                },
                {
                  n: 2,
                  title: "Log a diagnostic test",
                  href: "/tests",
                  cta: "Log a test",
                },
                {
                  n: 3,
                  title: "Log every session, even 15 min",
                  href: "/log",
                  cta: "Log study",
                },
              ].map((s) => (
                <li
                  key={s.n}
                  className="flex flex-col gap-3 rounded-xl bg-muted/60 p-4"
                >
                  <span className="grid size-7 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                    {s.n}
                  </span>
                  <p className="text-sm font-medium">{s.title}</p>
                  <Link
                    href={s.href}
                    className={buttonVariants({
                      variant: "outline",
                      size: "sm",
                      className: "w-fit",
                    })}
                  >
                    {s.cta}
                  </Link>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

/** Ranked suggestions for today, from what the data says needs attention most. */
function planToday(d: {
  hasExamDate: boolean;
  dueWords: number;
  dailyWords: { started: boolean; answered: number; total: number; quiz: unknown; size: number };
  latest: Record<TestSkill, number | null>;
  target: number;
  lastMock: string | null;
  today: string;
  openMistakes: number;
  minutesLeft: number;
  grammar: { due: number; next: { slug: string; title: string; started: boolean } | null };
}): Task[] {
  const tasks: Task[] = [];
  if (!d.hasExamDate) {
    tasks.push({
      icon: CalendarClock,
      title: "Set your exam date",
      detail: "Unlocks the countdown and pacing",
      href: "/settings",
      cta: "Set date",
    });
  }
  const dw = d.dailyWords;
  if (!dw.started || dw.answered < dw.total || !dw.quiz) {
    const n = dw.started ? dw.total : dw.size;
    const left = dw.started ? dw.total - dw.answered : n;
    tasks.push({
      icon: Sparkles,
      color: SKILL_COLORS.vocabulary,
      title: left > 0 ? `Learn today's ${n} new words` : "Take today's word quiz",
      detail: left > 0
        ? `${dw.answered > 0 ? `${left} left · ` : ""}About ${Math.ceil(n * 0.6)} min · academic words with examples`
        : "2 min · locks in today's words",
      href: "/vocabulary/daily",
      cta: dw.answered > 0 ? "Continue" : "Start",
    });
  }
  if (d.dueWords > 0) {
    tasks.push({
      icon: BookOpen,
      color: SKILL_COLORS.vocabulary,
      title: `Review ${d.dueWords} vocabulary word${d.dueWords === 1 ? "" : "s"}`,
      detail: `About ${Math.max(2, Math.ceil(d.dueWords * 0.3))} min · keeps them in long-term memory`,
      href: "/vocabulary/review",
      cta: "Review",
    });
  }

  const missing = TEST_SKILLS.find((s) => d.latest[s] == null);
  const weakest = [...TEST_SKILLS]
    .filter((s) => d.latest[s] != null && d.latest[s]! < d.target)
    .sort((a, b) => d.latest[a]! - d.latest[b]!)[0];
  const focus = missing ?? weakest;
  if (focus) {
    const band = d.latest[focus];
    const why =
      band == null
        ? `No ${SKILL_LABELS[focus].toLowerCase()} score yet`
        : `Your weakest skill · ${band.toFixed(1)} → ${d.target.toFixed(1)}`;
    const byskill: Record<
      TestSkill,
      Omit<Task, "detail" | "icon" | "color">
    > = {
      listening: {
        title: "Do a Listening practice test",
        href: "/practice",
        cta: "Practise",
      },
      reading: {
        title: "Do a Reading practice test",
        href: "/practice",
        cta: "Practise",
      },
      writing: {
        title: "Write a Task 2 essay (40 min)",
        href: "/writing/new",
        cta: "Start",
      },
      speaking: {
        title: "Take a mock speaking test",
        href: "/speaking/mock",
        cta: "Start",
      },
    };
    tasks.push({
      ...byskill[focus],
      icon: SKILL_ICON[focus],
      color: SKILL_COLORS[focus],
      detail: why,
    });
  }

  if (d.grammar.due > 0) {
    tasks.push({
      icon: SpellCheck,
      title: `Review ${d.grammar.due} grammar mistake${d.grammar.due === 1 ? "" : "s"}`,
      detail: `About ${Math.max(2, Math.ceil(Math.min(d.grammar.due, 15) * 0.5))} min · questions you missed before`,
      href: "/grammar/review",
      cta: "Review",
    });
  } else if (d.grammar.next) {
    tasks.push({
      icon: SpellCheck,
      title: `Grammar: ${d.grammar.next.title}`,
      detail: "About 15 min · short lesson and 12 practice questions",
      href: `/grammar/${d.grammar.next.slug}`,
      cta: d.grammar.next.started ? "Continue" : "Start",
    });
  }

  const mockStale = !d.lastMock || daysBetween(d.lastMock, d.today) >= 7;
  if (mockStale && focus !== "speaking") {
    tasks.push({
      icon: Mic,
      color: SKILL_COLORS.speaking,
      title: "Take a full mock speaking test",
      detail: d.lastMock
        ? `Last one ${daysBetween(d.lastMock, d.today)} days ago · ~15 min`
        : "~15 min with the AI examiner",
      href: "/speaking/mock",
      cta: "Start",
    });
  }
  if (d.openMistakes > 0) {
    tasks.push({
      icon: TriangleAlert,
      title: `Revisit ${d.openMistakes} open mistake${d.openMistakes === 1 ? "" : "s"}`,
      detail: "Fixing patterns is the fastest band gain",
      href: "/mistakes/review",
      cta: "Open",
    });
  }
  if (d.minutesLeft > 0) {
    tasks.push({
      icon: ClipboardCheck,
      title: "Log today's study",
      detail: `${formatMinutes(d.minutesLeft)} left to reach today's goal`,
      href: "/log",
      cta: "Log",
    });
  }
  return tasks.slice(0, 4);
}

function GoalRing({ minutes, goal }: { minutes: number; goal: number }) {
  const pct = Math.min(1, goal ? minutes / goal : 0);
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <div
      className="relative grid size-36 shrink-0 place-items-center self-center"
      role="img"
      aria-label={`${minutes} of ${goal} minutes studied today`}
    >
      <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90">
        <circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.2"
          strokeWidth="10"
        />
        <circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke="white"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
        />
      </svg>
      <div className="text-center leading-tight">
        <p className="text-2xl font-semibold tabular-nums">{minutes}</p>
        <p className="text-xs opacity-80">of {goal} min</p>
        <p className="mt-0.5 text-[0.7rem] font-medium opacity-80">today</p>
      </div>
    </div>
  );
}

/** 0–9 scale with a marker for the current band and a tick for the target. */
function BandScale({
  value,
  target,
}: {
  value: number | null;
  target: number;
}) {
  return (
    <div className="relative h-2.5 rounded-full bg-muted">
      {value != null && (
        <div
          className={cn(
            "absolute inset-y-0 left-0 rounded-full",
            value >= target ? "bg-success" : "bg-primary",
          )}
          style={{ width: `${(value / 9) * 100}%` }}
        />
      )}
      <div
        className="absolute -top-1 -bottom-1 w-0.5 rounded-full bg-foreground"
        style={{ left: `calc(${(target / 9) * 100}% - 1px)` }}
        title={`Target ${target.toFixed(1)}`}
      />
    </div>
  );
}

function MiniStat({
  icon: Icon,
  label,
  value,
  href,
  accent,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
  accent?: boolean;
}) {
  const body = (
    <>
      <span
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-xl bg-muted text-muted-foreground",
          accent && "bg-warning/15 text-warning",
        )}
      >
        <Icon className="size-[1.1rem]" />
      </span>
      <span className="min-w-0">
        <span className="block text-xs text-muted-foreground">{label}</span>
        <span className="block truncate text-lg font-semibold tracking-tight tabular-nums">
          {value}
        </span>
      </span>
    </>
  );
  const cls =
    "flex items-center gap-3 rounded-2xl border bg-card p-3.5 shadow-xs md:p-4";
  return href ? (
    <Link
      href={href}
      className={cn(cls, "transition-colors hover:border-primary/40")}
    >
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

function WeekBars({
  days,
  goal,
  today,
}: {
  days: { date: string; minutes: number }[];
  goal: number;
  today: string;
}) {
  const top = Math.max(goal, ...days.map((d) => d.minutes)) || 1;
  return (
    <div className="flex flex-col gap-2">
      <div className="relative flex h-36 items-end gap-2">
        <div
          aria-hidden
          className="absolute inset-x-0 border-t border-dashed border-muted-foreground/40"
          style={{ bottom: `${(goal / top) * 100}%` }}
        />
        {days.map((d) => (
          <div
            key={d.date}
            className="group relative flex h-full flex-1 items-end"
            title={`${weekdayShort(d.date)}: ${d.minutes} min`}
          >
            <div
              className={cn(
                "w-full rounded-md transition-colors",
                d.minutes >= goal
                  ? "bg-primary"
                  : d.minutes > 0
                    ? "bg-primary/45 dark:bg-primary/65"
                    : "bg-muted",
              )}
              style={{
                height: d.minutes
                  ? `${Math.max(6, (d.minutes / top) * 100)}%`
                  : "6px",
              }}
            />
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        {days.map((d) => (
          <span
            key={d.date}
            className={cn(
              "flex-1 text-center text-[0.7rem] text-muted-foreground",
              d.date === today && "font-semibold text-foreground",
            )}
          >
            {weekdayShort(d.date).slice(0, 2)}
          </span>
        ))}
      </div>
      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <span className="inline-block w-4 border-t border-dashed border-muted-foreground/60" />{" "}
        daily goal
      </p>
    </div>
  );
}

function SkillCard({
  skill,
  band,
  target,
}: {
  skill: TestSkill;
  band: number | null;
  target: number;
}) {
  const Icon = SKILL_ICON[skill];
  const gap = band == null ? null : band - target;
  return (
    <Link
      href={SKILL_HOME[skill]}
      className="group flex flex-col gap-3 rounded-2xl border bg-card p-3.5 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md md:gap-4 md:p-4"
    >
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2.5 text-sm font-medium">
          <span
            className="grid size-8 place-items-center rounded-lg"
            style={{
              backgroundColor: `color-mix(in oklch, ${SKILL_COLORS[skill]} 16%, transparent)`,
              color: SKILL_COLORS[skill],
            }}
          >
            <Icon className="size-4" />
          </span>
          <span className="hidden sm:inline">{SKILL_LABELS[skill]}</span>
          <span className="sm:hidden">{SKILL_LABELS[skill].slice(0, 5)}</span>
        </span>
        {gap != null && (
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium tabular-nums",
              gap >= 0
                ? "bg-success/12 text-success"
                : "bg-destructive/10 text-destructive",
            )}
          >
            {gap >= 0 ? "On target" : `${gap.toFixed(1)}`}
          </span>
        )}
      </div>
      <div className="flex items-baseline gap-1.5">
        <span className="text-3xl font-semibold tracking-tight tabular-nums">
          {formatBand(band)}
        </span>
        <span className="hidden text-xs text-muted-foreground sm:inline">
          {band == null ? "no score yet" : "latest band"}
        </span>
      </div>
      <BandScale value={band} target={target} />
      <span className="flex items-center gap-1 text-xs font-medium text-primary opacity-80 group-hover:opacity-100">
        {band == null ? "Add a score" : "Practise"}{" "}
        <ArrowRight className="size-3.5" />
      </span>
    </Link>
  );
}

export default withPageSuspense(TodayPage);
