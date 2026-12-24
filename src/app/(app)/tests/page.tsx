import { withPageSuspense } from "@/components/page-boundary";
import { ClipboardCheck } from "lucide-react";
import type { Metadata } from "next";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { practiceTests } from "@/db/schema";
import { getCurrentUser } from "@/lib/dal";
import { formatDate, todayISO } from "@/lib/dates";
import { conversionTable, formatBand, overallBand } from "@/lib/band";
import { SKILL_LABELS } from "@/lib/skills";
import { deletePracticeTest } from "@/app/actions/tests";
import { PageHeader, EmptyState } from "@/components/page-header";
import { SkillChip } from "@/components/skill-chip";
import { SkillFilter } from "@/components/skill-filter";
import { DeleteButton } from "@/components/delete-button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { TestForm } from "./test-form";
import { readinessBySkill, eligibleResult } from "@/lib/readiness";

export const metadata: Metadata = { title: "Practice Tests" };

const TEST_SKILLS = ["listening", "reading", "writing", "speaking"] as const;

async function TestsPage({ searchParams }: PageProps<"/tests">) {
  const user = await getCurrentUser();
  const today = todayISO();
  const { skill: skillParam } = await searchParams;
  const skill = TEST_SKILLS.find((s) => s === skillParam);

  const all = await db
    .select()
    .from(practiceTests)
    .where(eq(practiceTests.userId, user.id))
    .orderBy(desc(practiceTests.date), desc(practiceTests.id));

  const tests = skill ? all.filter((t) => t.skill === skill) : all;

  const stats = TEST_SKILLS.map((s) => {
    const list = all.filter(
      (t) => t.skill === s && eligibleResult(t, user.testType),
    );
    const recent = list.slice(0, 3);
    return {
      skill: s,
      count: list.length,
      latest: list[0]?.band ?? null,
      best: list.length ? Math.max(...list.map((t) => t.band)) : null,
      avg3: recent.length
        ? recent.reduce((a, t) => a + t.band, 0) / recent.length
        : null,
    };
  });
  const latestAll = readinessBySkill(all, today, user.testType).map(
    (s) => s.band,
  );
  const overall = latestAll.every((b) => b != null)
    ? overallBand(latestAll as number[])
    : null;

  return (
    <>
      <PageHeader
        title="Practice Tests"
        description="Log every mock test. Listening and Reading are converted to a band automatically."
      >
        <div className="text-right">
          <p className="text-xs text-muted-foreground">
            Recent full-test estimate
          </p>
          <p className="text-2xl font-semibold">{formatBand(overall)}</p>
        </div>
      </PageHeader>

      <p className="mb-4 text-xs text-muted-foreground">
        Overall uses up to 3 full sections per skill from the last 30 days.
        Transcript-only AI estimates exclude pronunciation and do not count
        toward readiness.
      </p>
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.skill} size="sm">
            <CardContent className="flex flex-col gap-1">
              <SkillChip skill={s.skill} />
              <p
                className={cn(
                  "text-2xl font-semibold",
                  s.latest != null &&
                    s.latest < user.targetBand &&
                    "text-destructive",
                )}
              >
                {formatBand(s.latest)}
              </p>
              <p className="text-xs text-muted-foreground">
                {s.count === 0
                  ? "No tests yet"
                  : `Best ${formatBand(s.best)} · Avg of last ${Math.min(3, s.count)}: ${s.avg3!.toFixed(1)} · ${s.count} test${s.count > 1 ? "s" : ""}`}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_18rem]">
        <Card>
          <CardHeader>
            <CardTitle>Add a test result</CardTitle>
          </CardHeader>
          <CardContent>
            <TestForm
              today={today}
              testType={user.testType}
              targetBand={user.targetBand}
            />
          </CardContent>
        </Card>
        <ConversionTables
          testType={user.testType}
          targetBand={user.targetBand}
        />
      </div>

      <div className="mt-8 mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">History</h2>
        <SkillFilter
          basePath="/tests"
          active={skill}
          options={TEST_SKILLS.map((s) => ({
            value: s,
            label: SKILL_LABELS[s],
          }))}
        />
      </div>

      {tests.length === 0 ? (
        <EmptyState
          icon={<ClipboardCheck />}
          title={
            skill
              ? `No ${SKILL_LABELS[skill]} tests yet`
              : "No practice tests yet"
          }
        >
          {skill
            ? "Log one above to see your band here."
            : "Start with a full diagnostic test so you know where you stand."}
        </EmptyState>
      ) : (
        <Card size="sm">
          <CardContent className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs text-muted-foreground">
                <tr>
                  <th className="py-2 pr-3 font-medium">Date</th>
                  <th className="py-2 pr-3 font-medium">Skill</th>
                  <th className="py-2 pr-3 font-medium">Score</th>
                  <th className="py-2 pr-3 font-medium">Band</th>
                  <th className="py-2 pr-3 font-medium">Source / notes</th>
                  <th className="w-8" />
                </tr>
              </thead>
              <tbody className="divide-y">
                {tests.map((t) => (
                  <tr key={t.id} className="align-top">
                    <td className="py-2 pr-3 whitespace-nowrap">
                      {formatDate(t.date)}
                    </td>
                    <td className="py-2 pr-3">
                      <SkillChip skill={t.skill} />
                    </td>
                    <td className="py-2 pr-3 whitespace-nowrap text-muted-foreground">
                      {t.rawScore != null
                        ? `${t.rawScore}/${t.total ?? 40}`
                        : "–"}
                    </td>
                    <td
                      className={cn(
                        "py-2 pr-3 font-semibold",
                        t.band < user.targetBand && "text-destructive",
                      )}
                    >
                      {formatBand(t.band)}
                    </td>
                    <td className="py-2 pr-3">
                      {t.source && <p>{t.source}</p>}
                      <p className="text-xs text-muted-foreground">
                        {eligibleResult(t)
                          ? "Full section"
                          : "Exercise / partial assessment"}
                        {t.assessment === "ai_partial" ? " · AI estimate" : ""}
                      </p>
                      {t.notes && (
                        <p className="text-muted-foreground">{t.notes}</p>
                      )}
                    </td>
                    <td className="py-1">
                      <DeleteButton
                        action={deletePracticeTest.bind(null, t.id)}
                        label="Delete test"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}
    </>
  );
}

function ConversionTables({
  testType,
  targetBand,
}: {
  testType: "academic" | "general";
  targetBand: number;
}) {
  const listening = conversionTable("listening", testType);
  const reading = conversionTable("reading", testType);
  const bands = listening.map(([, b]) => b);

  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle>Score → band</CardTitle>
      </CardHeader>
      <CardContent>
        <table className="w-full text-xs">
          <thead className="text-left text-muted-foreground">
            <tr>
              <th className="pb-1 font-medium">Band</th>
              <th className="pb-1 font-medium">Listening</th>
              <th className="pb-1 font-medium">
                Reading ({testType === "academic" ? "Ac." : "GT"})
              </th>
            </tr>
          </thead>
          <tbody>
            {bands.map((b, i) => {
              const next = i > 0 ? i - 1 : null;
              const range = (t: typeof listening, idx: number) => {
                const min = t[idx][0];
                const max = next == null ? 40 : t[next][0] - 1;
                return min === max ? `${min}` : `${min}–${max}`;
              };
              return (
                <tr
                  key={b}
                  className={cn(b === targetBand && "bg-muted font-semibold")}
                >
                  <td className="py-0.5 pl-1">{b.toFixed(1)}</td>
                  <td className="py-0.5">{range(listening, i)}</td>
                  <td className="py-0.5">{range(reading, i)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="mt-2 text-xs text-muted-foreground">
          Approximate — official tables vary slightly per test. Your target row
          is highlighted.
        </p>
      </CardContent>
    </Card>
  );
}

export default withPageSuspense(TestsPage);
