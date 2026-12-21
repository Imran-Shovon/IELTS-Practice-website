import { withPageSuspense } from "@/components/page-boundary";
import { ArrowRight, ChartLine } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import { and, asc, eq, gte } from "drizzle-orm";
import { db } from "@/db";
import { practiceTests, studySessions, type Skill } from "@/db/schema";
import { getCurrentUser } from "@/lib/dal";
import { addDays, daysBetween, formatDate, todayISO } from "@/lib/dates";
import { formatBand } from "@/lib/band";
import { SKILL_COLORS, SKILL_LABELS, formatMinutes } from "@/lib/skills";
import { cn } from "@/lib/utils";
import {
  PageHeader,
  EmptyState,
  StatTile as Stat,
} from "@/components/page-header";
import { SkillChip } from "@/components/skill-chip";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  BandTrendChart,
  WeeklyMinutesChart,
  type BandPoint,
  type WeekPoint,
} from "./charts";
import { eligibleResult } from "@/lib/readiness";
import { grammarReviewState } from "@/lib/grammar/review";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Progress" };

const WEEKS = 12;
const TEST_SKILLS = ["listening", "reading", "writing", "speaking"] as const;
const STUDY_SKILLS = [
  "listening",
  "reading",
  "writing",
  "speaking",
  "vocabulary",
] as const;

const shortDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    timeZone: "UTC",
    day: "numeric",
    month: "short",
  });

/** Monday of the week containing `iso`. */
function weekStart(iso: string) {
  const dow = new Date(`${iso}T00:00:00Z`).getUTCDay(); // 0 = Sun
  return addDays(iso, -((dow + 6) % 7));
}

async function ProgressPage() {
  const user = await getCurrentUser();
  const today = todayISO();
  const firstWeek = addDays(weekStart(today), -7 * (WEEKS - 1));

  const [grammar, tests, sessions] = await Promise.all([
    grammarReviewState(user.id),
    db
      .select()
      .from(practiceTests)
      .where(eq(practiceTests.userId, user.id))
      .orderBy(asc(practiceTests.date), asc(practiceTests.id)),
    db
      .select({
        date: studySessions.date,
        skill: studySessions.skill,
        minutes: studySessions.minutes,
      })
      .from(studySessions)
      .where(
        and(
          eq(studySessions.userId, user.id),
          gte(studySessions.date, firstWeek),
        ),
      ),
  ]);

  // ----- Band trend: average band per skill per test date
  const byDate = new Map<string, Partial<Record<Skill, number[]>>>();
  for (const t of tests.filter((t) => eligibleResult(t, user.testType))) {
    const row = byDate.get(t.date) ?? {};
    (row[t.skill] ??= []).push(t.band);
    byDate.set(t.date, row);
  }
  const bandData: BandPoint[] = [...byDate].map(([date, row]) => {
    const point: BandPoint = { date, label: shortDate(date) };
    for (const s of TEST_SKILLS) {
      const list = row[s];
      if (list)
        point[s] =
          Math.round((list.reduce((a, b) => a + b, 0) / list.length) * 2) / 2;
    }
    return point;
  });

  const skillStats = TEST_SKILLS.map((s) => {
    const list = tests.filter(
      (t) => t.skill === s && eligibleResult(t, user.testType),
    );
    return {
      skill: s,
      count: list.length,
      first: list[0]?.band ?? null,
      latest: list.at(-1)?.band ?? null,
      best: list.length ? Math.max(...list.map((t) => t.band)) : null,
    };
  });
  const withLatest = skillStats.filter((s) => s.latest != null);
  const weakest = withLatest.length
    ? withLatest.reduce((a, b) => (b.latest! < a.latest! ? b : a))
    : null;

  // ----- Weekly minutes, stacked by skill
  const weeks: WeekPoint[] = Array.from({ length: WEEKS }, (_, i) => {
    const week = addDays(firstWeek, i * 7);
    return {
      week,
      label: shortDate(week),
      listening: 0,
      reading: 0,
      writing: 0,
      speaking: 0,
      vocabulary: 0,
    };
  });
  const dayMinutes = new Map<string, number>();
  for (const s of sessions) {
    const idx = Math.floor(daysBetween(firstWeek, s.date) / 7);
    if (idx >= 0 && idx < WEEKS) weeks[idx][s.skill] += s.minutes;
    dayMinutes.set(s.date, (dayMinutes.get(s.date) ?? 0) + s.minutes);
  }

  // ----- Summary numbers
  const totalMinutes = sessions.reduce((a, s) => a + s.minutes, 0);
  const last14 = sessions
    .filter((s) => s.date > addDays(today, -14))
    .reduce((a, s) => a + s.minutes, 0);
  const daysStudied = [...dayMinutes.keys()].length;
  const daysLeft = user.examDate ? daysBetween(today, user.examDate) : null;

  return (
    <>
      <PageHeader
        title="Progress"
        description={`Your last ${WEEKS} weeks at a glance.`}
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat
          label={`Study time (${WEEKS} weeks)`}
          value={formatMinutes(totalMinutes)}
        />
        <Stat
          label="Daily average · last 14 days"
          value={formatMinutes(Math.round(last14 / 14))}
          hint={`Goal ${formatMinutes(user.dailyGoalMinutes)}`}
        />
        <Stat
          label="Days studied"
          value={String(daysStudied)}
          hint={`of ${WEEKS * 7}`}
        />
        <Stat
          label="Focus next"
          value={weakest ? SKILL_LABELS[weakest.skill] : "–"}
          hint={
            weakest
              ? `Latest band ${formatBand(weakest.latest)} — your lowest`
              : "Log tests to find out"
          }
        />
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Band score trend</CardTitle>
          <CardDescription>
            Full-section practice bands over time (same-day tests averaged).
            Short drills and partial AI estimates are excluded.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {bandData.length === 0 ? (
            <Empty text="Log practice tests to see your band trend." />
          ) : (
            <>
              <BandTrendChart data={bandData} target={user.targetBand} />
              <details className="mt-3 text-sm">
                <summary className="cursor-pointer text-xs text-muted-foreground">
                  Show as table
                </summary>
                <div className="mt-2 overflow-x-auto">
                  <table className="w-full min-w-[26rem] text-xs [&_td]:pr-3 [&_th]:pr-3">
                    <thead className="text-left text-muted-foreground">
                      <tr>
                        <th className="py-1 font-medium">Date</th>
                        {TEST_SKILLS.map((s) => (
                          <th key={s} className="py-1 font-medium">
                            {SKILL_LABELS[s]}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {bandData.map((d) => (
                        <tr key={d.date} className="border-t">
                          <td className="py-1">{formatDate(d.date)}</td>
                          {TEST_SKILLS.map((s) => (
                            <td key={s} className="py-1">
                              {formatBand(d[s])}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </details>
            </>
          )}
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Band summary</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full min-w-[32rem] text-sm [&_td]:pr-3 [&_th]:pr-3">
            <thead className="text-left text-xs text-muted-foreground">
              <tr>
                <th className="py-1.5 font-medium">Skill</th>
                <th className="py-1.5 font-medium">Tests</th>
                <th className="py-1.5 font-medium">First</th>
                <th className="py-1.5 font-medium">Latest</th>
                <th className="py-1.5 font-medium">Best</th>
                <th className="py-1.5 font-medium">Change</th>
                <th className="py-1.5 font-medium">To target</th>
              </tr>
            </thead>
            <tbody>
              {skillStats.map((s) => {
                const change =
                  s.first != null && s.latest != null
                    ? s.latest - s.first
                    : null;
                const gap =
                  s.latest != null ? user.targetBand - s.latest : null;
                return (
                  <tr key={s.skill} className="border-t">
                    <td className="py-2">
                      <SkillChip skill={s.skill} />
                    </td>
                    <td className="py-2">{s.count}</td>
                    <td className="py-2">{formatBand(s.first)}</td>
                    <td
                      className={cn(
                        "py-2 font-semibold",
                        gap != null && gap > 0 && "text-destructive",
                      )}
                    >
                      {formatBand(s.latest)}
                    </td>
                    <td className="py-2">{formatBand(s.best)}</td>
                    <td className="py-2">
                      {change == null
                        ? "–"
                        : change > 0
                          ? `▲ ${change.toFixed(1)}`
                          : change < 0
                            ? `▼ ${Math.abs(change).toFixed(1)}`
                            : "0.0"}
                    </td>
                    <td className="py-2">
                      {gap == null
                        ? "–"
                        : gap <= 0
                          ? "✓ reached"
                          : `+${gap.toFixed(1)} needed`}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Weekly study time</CardTitle>
          <CardDescription>
            Minutes per week by skill. Dashed line = your daily goal × 7.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {totalMinutes === 0 ? (
            <Empty text="Log study sessions to see your weekly time." />
          ) : (
            <>
              <WeeklyMinutesChart
                data={weeks}
                weeklyGoal={user.dailyGoalMinutes * 7}
              />
              <details className="mt-3 text-sm">
                <summary className="cursor-pointer text-xs text-muted-foreground">
                  Show as table
                </summary>
                <div className="mt-2 overflow-x-auto">
                  <table className="w-full min-w-[26rem] text-xs [&_td]:pr-3 [&_th]:pr-3">
                    <thead className="text-left text-muted-foreground">
                      <tr>
                        <th className="py-1 font-medium">Week of</th>
                        {STUDY_SKILLS.map((s) => (
                          <th key={s} className="py-1 font-medium">
                            {SKILL_LABELS[s]}
                          </th>
                        ))}
                        <th className="py-1 font-medium">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {weeks.map((w) => (
                        <tr key={w.week} className="border-t">
                          <td className="py-1">{formatDate(w.week)}</td>
                          {STUDY_SKILLS.map((s) => (
                            <td key={s} className="py-1">
                              {w[s] || "–"}
                            </td>
                          ))}
                          <td className="py-1 font-medium">
                            {formatMinutes(
                              STUDY_SKILLS.reduce((a, s) => a + w[s], 0),
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </details>
            </>
          )}
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Grammar</CardTitle>
          <CardDescription>
            A lesson is mastered at 80% or more in its practice.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="grid grid-cols-3 gap-3">
            <Stat
              label="Mastered"
              value={`${grammar.mastered} / ${grammar.total}`}
              tone={grammar.mastered ? "good" : "default"}
            />
            <Stat label="In progress" value={grammar.started - grammar.mastered} />
            <Stat label="Reviews due" value={grammar.due.length} />
          </div>
          <div
            className="h-2 overflow-hidden rounded-full bg-muted"
            role="img"
            aria-label={`${grammar.mastered} of ${grammar.total} grammar lessons mastered`}
          >
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${(grammar.mastered / grammar.total) * 100}%` }}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {grammar.next && (
              <Link href={`/grammar/${grammar.next.slug}`} className={buttonVariants({ variant: "outline" })}>
                {grammar.next.started ? "Continue" : "Next"}: {grammar.next.title} <ArrowRight />
              </Link>
            )}
            {grammar.due.length > 0 && (
              <Link href="/grammar/review" className={buttonVariants({ variant: "outline" })}>
                Review {grammar.due.length} mistake{grammar.due.length === 1 ? "" : "s"}
              </Link>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Study calendar</CardTitle>
          <CardDescription>
            Each square is a day; darker = more minutes.
            {daysLeft != null &&
              daysLeft >= 0 &&
              ` ${daysLeft} days until your exam.`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Heatmap firstWeek={firstWeek} today={today} minutes={dayMinutes} />
        </CardContent>
      </Card>
    </>
  );
}

// Sequential scale: one hue (slot-1 blue), light → dark.
const BUCKETS = [
  { min: 1, opacity: 0.25, label: "1–29 min" },
  { min: 30, opacity: 0.5, label: "30–59 min" },
  { min: 60, opacity: 0.75, label: "1–2 h" },
  { min: 120, opacity: 1, label: "2 h+" },
];

function Heatmap({
  firstWeek,
  today,
  minutes,
}: {
  firstWeek: string;
  today: string;
  minutes: Map<string, number>;
}) {
  const DAYS = ["Mon", "", "Wed", "", "Fri", "", "Sun"];
  const blue = SKILL_COLORS.listening;
  const cell = (m: number) => {
    const b = [...BUCKETS].reverse().find((x) => m >= x.min);
    return b ? { backgroundColor: blue, opacity: b.opacity } : undefined;
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-1 overflow-x-auto">
        <div className="grid grid-rows-7 gap-1 pr-1 text-[10px] text-muted-foreground">
          {DAYS.map((d, i) => (
            <span key={i} className="h-4 leading-4">
              {d}
            </span>
          ))}
        </div>
        {Array.from({ length: WEEKS }, (_, w) => (
          <div key={w} className="grid grid-rows-7 gap-1">
            {Array.from({ length: 7 }, (_, d) => {
              const date = addDays(firstWeek, w * 7 + d);
              const future = date > today;
              const m = minutes.get(date) ?? 0;
              const label = `${formatDate(date)}: ${m ? formatMinutes(m) : "no study"}`;
              return (
                <div
                  key={d}
                  className="relative size-4 rounded-[3px] bg-muted"
                  title={future ? undefined : label}
                  aria-label={future ? undefined : label}
                >
                  {!future && m > 0 && (
                    <div
                      className="absolute inset-0 rounded-[3px]"
                      style={cell(m)}
                    />
                  )}
                  {date === today && (
                    <div className="absolute -inset-0.5 rounded ring-2 ring-foreground/60" />
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <span className="size-3 rounded-[3px] bg-muted" /> none
        </span>
        {BUCKETS.map((b) => (
          <span key={b.label} className="flex items-center gap-1">
            <span
              className="size-3 rounded-[3px]"
              style={{ backgroundColor: blue, opacity: b.opacity }}
            />
            {b.label}
          </span>
        ))}
      </div>
    </div>
  );
}

function Empty({ text }: { text: string }) {
  return (
    <EmptyState icon={<ChartLine />} title="Not enough data yet">
      {text}
    </EmptyState>
  );
}

export default withPageSuspense(ProgressPage);
