import { withPageSuspense } from "@/components/page-boundary";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { Mic } from "lucide-react";
import { db } from "@/db";
import { speakingEntries } from "@/db/schema";
import { getCurrentUser } from "@/lib/dal";
import { formatClock, formatDate } from "@/lib/dates";
import { getAiConfig } from "@/lib/ai-config";
import {
  addSpeakingBandToTests,
  deleteSpeaking,
  requestSpeakingFeedback,
} from "@/app/actions/speaking";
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
import { AttemptComparison } from "@/components/attempt-comparison";

export const metadata: Metadata = { title: "Speaking answer" };

async function SpeakingEntryPage({ params }: PageProps<"/speaking/[id]">) {
  const user = await getCurrentUser();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();

  const entry = await db.query.speakingEntries.findFirst({
    where: and(eq(speakingEntries.id, id), eq(speakingEntries.userId, user.id)),
  });
  if (!entry) notFound();
  const previous = entry.retryOf
    ? await db.query.speakingEntries.findFirst({
        where: and(
          eq(speakingEntries.id, entry.retryOf),
          eq(speakingEntries.userId, user.id),
        ),
      })
    : null;

  return (
    <>
      <PageHeader
        back={{ href: "/speaking", label: "All answers" }}
        title={`Speaking Part ${entry.part}`}
        description={`${formatDate(entry.date)}${entry.durationSeconds ? ` · ${formatClock(entry.durationSeconds)} speaking` : ""}`}
      >
        <div className="flex flex-wrap items-center gap-1">
          <Link
            href="/speaking/new"
            className={buttonVariants({ variant: "outline" })}
          >
            <Mic />
            Practise again
          </Link>
          <DeleteButton
            action={deleteSpeaking.bind(null, entry.id)}
            label="Delete answer"
          />
          <Link href={`/speaking/new?retry=${id}`} className={buttonVariants()}>
            Retry this question
          </Link>
        </div>
      </PageHeader>

      {previous && (
        <AttemptComparison
          previousText={previous.transcript || ""}
          previousFeedback={previous.aiFeedback}
          currentFeedback={entry.aiFeedback}
          previousAudio={
            previous.audioUrl ? `/api/recordings/${previous.id}` : undefined
          }
        />
      )}
      {entry.audioUrl && (
        <div className="mb-5 rounded-xl border bg-card p-4">
          <p className="mb-2 text-sm font-medium">Your recording</p>
          <audio controls src={`/api/recordings/${id}`} className="w-full" />
          <a
            href={`/api/recordings/${id}`}
            download="speaking-recording"
            className="text-sm text-primary underline"
          >
            Download recording
          </a>
        </div>
      )}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <Card size="sm">
            <CardHeader>
              <CardTitle>Question</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm whitespace-pre-wrap">{entry.question}</p>
            </CardContent>
          </Card>
          <Card size="sm">
            <CardHeader>
              <CardTitle>Your answer (transcript)</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">
                {entry.transcript}
              </p>
            </CardContent>
          </Card>
        </div>
        <div>
          {entry.aiFeedback ? (
            <FeedbackView
              skill="speaking"
              feedback={entry.aiFeedback as FeedbackShape}
              band={entry.aiBand}
              targetBand={user.targetBand}
              addToTests={addSpeakingBandToTests.bind(null, entry.id)}
              note="Estimated from the transcript — pronunciation is not assessed."
            />
          ) : (await getAiConfig(user.id)) ? (
            <AutoFeedback
              action={requestSpeakingFeedback.bind(null, entry.id)}
              what="answer"
            />
          ) : (
            <AiDisabledNote />
          )}
        </div>
      </div>
    </>
  );
}

export default withPageSuspense(SpeakingEntryPage);
