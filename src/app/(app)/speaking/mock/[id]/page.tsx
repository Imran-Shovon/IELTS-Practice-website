import { withPageSuspense } from "@/components/page-boundary";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { Play } from "lucide-react";
import { db } from "@/db";
import { mockTests, type MockTurn } from "@/db/schema";
import { getCurrentUser } from "@/lib/dal";
import { formatClock, formatDate } from "@/lib/dates";
import type { MockFeedback } from "@/lib/ai";
import { getAiConfig } from "@/lib/ai-config";
import { cn } from "@/lib/utils";
import {
  addMockBandToTests,
  deleteMockTest,
  requestMockFeedback,
} from "@/app/actions/mock-test";
import { PageHeader } from "@/components/page-header";
import { AutoFeedback } from "@/components/auto-feedback";
import { AiDisabledNote, FeedbackView } from "@/components/feedback-view";
import { DeleteButton } from "@/components/delete-button";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = { title: "Mock test result" };

const PART_TITLES = [
  "Introduction",
  "Part 1 — Interview",
  "Part 2 — Long turn",
  "Part 3 — Discussion",
];

async function MockResultPage({ params }: PageProps<"/speaking/mock/[id]">) {
  const user = await getCurrentUser();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();

  const test = await db.query.mockTests.findFirst({
    where: and(eq(mockTests.id, id), eq(mockTests.userId, user.id)),
  });
  if (!test) notFound();

  const feedback = test.aiFeedback as MockFeedback | null;
  const finished = test.status === "completed";

  // Group consecutive turns by part for the transcript.
  const sections: { part: number; turns: MockTurn[] }[] = [];
  for (const t of test.turns) {
    const last = sections.at(-1);
    if (last && last.part === t.part) last.turns.push(t);
    else sections.push({ part: t.part, turns: [t] });
  }

  return (
    <>
      <PageHeader
        back={{ href: "/speaking", label: "Speaking" }}
        title="Mock speaking test"
        description={`${formatDate(test.date)} · ${formatClock(test.speakingSeconds)} of your speaking${finished ? "" : " · unfinished"}`}
      >
        <div className="flex items-center gap-1">
          <Link
            href="/speaking/mock"
            className={buttonVariants({ variant: "outline" })}
          >
            <Play />
            New mock test
          </Link>
          <DeleteButton
            action={deleteMockTest.bind(null, test.id)}
            label="Delete test"
          />
        </div>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card size="sm" className="h-fit">
          <CardHeader>
            <CardTitle>Transcript</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {sections.map((s, i) => (
              <section key={i} className="flex flex-col gap-2">
                <h3 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  {PART_TITLES[s.part]}
                </h3>
                {s.turns.map((t, j) => (
                  <p
                    key={j}
                    className={cn(
                      "max-w-[90%] rounded-2xl px-3 py-2 text-sm leading-relaxed whitespace-pre-wrap",
                      t.role === "examiner"
                        ? "self-start bg-muted"
                        : "self-end border",
                    )}
                  >
                    {t.text}
                  </p>
                ))}
              </section>
            ))}
          </CardContent>
        </Card>

        <div className="flex flex-col gap-4">
          {!finished ? (
            <div className="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">
              This test wasn&apos;t finished, so it can&apos;t be scored. Start
              a new mock test and complete all three parts to get a band
              estimate.
            </div>
          ) : feedback ? (
            <>
              <FeedbackView
                skill="speaking"
                feedback={feedback}
                band={test.aiBand}
                targetBand={user.targetBand}
                addToTests={addMockBandToTests.bind(null, test.id)}
                note="Estimated from the transcript — pronunciation is not assessed."
              />
              <Card size="sm">
                <CardHeader>
                  <CardTitle>Part by part</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-3 text-sm">
                  {(["part1", "part2", "part3"] as const).map((k, i) => (
                    <div
                      key={k}
                      className="border-t pt-3 first:border-t-0 first:pt-0"
                    >
                      <p className="font-medium">Part {i + 1}</p>
                      <p className="text-muted-foreground">
                        {feedback.partComments[k]}
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </>
          ) : (await getAiConfig(user.id)) ? (
            <AutoFeedback
              action={requestMockFeedback.bind(null, test.id)}
              what="test"
            />
          ) : (
            <AiDisabledNote />
          )}
        </div>
      </div>
    </>
  );
}

export default withPageSuspense(MockResultPage);
