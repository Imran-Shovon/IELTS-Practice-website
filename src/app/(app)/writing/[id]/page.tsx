import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { ArrowLeft, PenLine } from "lucide-react";
import { db } from "@/db";
import { writingEntries } from "@/db/schema";
import { getCurrentUser } from "@/lib/dal";
import { formatDate } from "@/lib/dates";
import { aiEnabled } from "@/lib/ai";
import { addWritingBandToTests, deleteWriting, requestWritingFeedback } from "@/app/actions/writing";
import { PageHeader } from "@/components/page-header";
import { AutoFeedback } from "@/components/auto-feedback";
import { AiDisabledNote, FeedbackView, type FeedbackShape } from "@/components/feedback-view";
import { DeleteButton } from "@/components/delete-button";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = { title: "Essay" };

export default async function WritingEntryPage({ params }: PageProps<"/writing/[id]">) {
  const user = await getCurrentUser();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();

  const entry = await db.query.writingEntries.findFirst({
    where: and(eq(writingEntries.id, id), eq(writingEntries.userId, user.id)),
  });
  if (!entry) notFound();

  const minLen = entry.taskType === "task1" ? 150 : 250;

  return (
    <>
      <Link href="/writing" className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> All essays
      </Link>
      <PageHeader
        title={entry.taskType === "task1" ? "Writing Task 1" : "Writing Task 2"}
        description={`${formatDate(entry.date)} · ${entry.wordCount} words${entry.timeTakenSeconds ? ` · ${Math.round(entry.timeTakenSeconds / 60)} min` : ""}`}
      >
        <div className="flex items-center gap-1">
          <Link href="/writing/new" className={buttonVariants({ variant: "outline" })}>
            <PenLine />
            Write another
          </Link>
          <DeleteButton action={deleteWriting.bind(null, entry.id)} label="Delete essay" />
        </div>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <Card size="sm">
            <CardHeader>
              <CardTitle>Question</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm whitespace-pre-wrap">{entry.prompt}</p>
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
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{entry.essay}</p>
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
          ) : aiEnabled() ? (
            <AutoFeedback action={requestWritingFeedback.bind(null, entry.id)} what="essay" />
          ) : (
            <AiDisabledNote />
          )}
        </div>
      </div>
    </>
  );
}
