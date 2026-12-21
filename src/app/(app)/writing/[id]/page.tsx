import { withPageSuspense } from "@/components/page-boundary";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { PenLine } from "lucide-react";
import { db } from "@/db";
import { writingEntries } from "@/db/schema";
import { getCurrentUser } from "@/lib/dal";
import { formatDate } from "@/lib/dates";
import { getAiConfig } from "@/lib/ai-config";
import {
  addWritingBandToTests,
  deleteWriting,
  requestWritingFeedback,
} from "@/app/actions/writing";
import { PageHeader } from "@/components/page-header";
import { AutoFeedback } from "@/components/auto-feedback";
import {
  AiDisabledNote,
  FeedbackView,
  type FeedbackShape,
} from "@/components/feedback-view";
import { DeleteButton } from "@/components/delete-button";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TaskVisual } from "@/components/task-visual";
import { AttemptComparison } from "@/components/attempt-comparison";

export const metadata: Metadata = { title: "Essay" };

async function WritingEntryPage({ params }: PageProps<"/writing/[id]">) {
  const user = await getCurrentUser();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();

  const entry = await db.query.writingEntries.findFirst({
    where: and(eq(writingEntries.id, id), eq(writingEntries.userId, user.id)),
  });
  if (!entry) notFound();
  const previous = entry.revisionOf
    ? await db.query.writingEntries.findFirst({
        where: and(
          eq(writingEntries.id, entry.revisionOf),
          eq(writingEntries.userId, user.id),
        ),
      })
    : null;
  const revisions = await db
    .select({ id: writingEntries.id, date: writingEntries.date })
    .from(writingEntries)
    .where(
      and(
        eq(writingEntries.revisionOf, id),
        eq(writingEntries.userId, user.id),
      ),
    );

  const minLen = entry.taskType === "task1" ? 150 : 250;

  return (
    <>
      <PageHeader
        back={{ href: "/writing", label: "All essays" }}
        title={entry.taskType === "task1" ? "Writing Task 1" : "Writing Task 2"}
        description={`${formatDate(entry.date)} · ${entry.wordCount} words${entry.timeTakenSeconds ? ` · ${Math.round(entry.timeTakenSeconds / 60)} min` : ""}`}
      >
        <div className="flex flex-wrap items-center gap-1">
          <Link
            href="/writing/new"
            className={buttonVariants({ variant: "outline" })}
          >
            <PenLine />
            Write another
          </Link>
          <DeleteButton
            action={deleteWriting.bind(null, entry.id)}
            label="Delete essay"
          />
          <Link
            href={`/writing/new?rewrite=${id}`}
            className={buttonVariants()}
          >
            Rewrite this essay
          </Link>
        </div>
      </PageHeader>

      {previous && (
        <AttemptComparison
          previousText={previous.essay}
          previousFeedback={previous.aiFeedback}
          currentFeedback={entry.aiFeedback}
        />
      )}
      {revisions.length > 0 && (
        <p className="mb-4 text-sm">
          Revisions:{" "}
          {revisions.map((r) => (
            <Link
              key={r.id}
              className="mr-3 text-primary underline"
              href={`/writing/${r.id}`}
            >
              #{r.id} · {r.date}
            </Link>
          ))}
        </p>
      )}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <Card size="sm">
            <CardHeader>
              <CardTitle>Question</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm whitespace-pre-wrap">{entry.prompt}</p>
              <TaskVisual id={entry.visualId} image={entry.visualImage} />
            </CardContent>
          </Card>
          <Card size="sm">
            <CardHeader>
              <CardTitle className="flex justify-between">
                <span>Your answer</span>
                {entry.wordCount < minLen && (
                  <span className="text-xs font-normal text-destructive">
                    Under {minLen} words — this loses marks
                  </span>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">
                {entry.essay}
              </p>
            </CardContent>
          </Card>
        </div>

        <div>
          {entry.aiFeedback ? (
            <FeedbackView
              feedback={entry.aiFeedback as FeedbackShape}
              band={entry.aiBand}
              targetBand={user.targetBand}
              addToTests={addWritingBandToTests.bind(null, entry.id)}
              note="AI estimate — use it as guidance, not an official score."
            />
          ) : (await getAiConfig(user.id)) ? (
            <AutoFeedback
              action={requestWritingFeedback.bind(null, entry.id)}
              what="essay"
            />
          ) : (
            <AiDisabledNote />
          )}
        </div>
      </div>
    </>
  );
}

export default withPageSuspense(WritingEntryPage);
