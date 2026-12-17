import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { ArrowLeft, Mic } from "lucide-react";
import { db } from "@/db";
import { speakingEntries } from "@/db/schema";
import { getCurrentUser } from "@/lib/dal";
import { formatClock, formatDate } from "@/lib/dates";
import { aiEnabled } from "@/lib/ai";
import { addSpeakingBandToTests, deleteSpeaking, requestSpeakingFeedback } from "@/app/actions/speaking";
import { PageHeader } from "@/components/page-header";
import { AutoFeedback } from "@/components/auto-feedback";
import { AiDisabledNote, FeedbackView, type FeedbackShape } from "@/components/feedback-view";
import { DeleteButton } from "@/components/delete-button";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = { title: "Speaking answer" };

export default async function SpeakingEntryPage({ params }: PageProps<"/speaking/[id]">) {
  const user = await getCurrentUser();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();

  const entry = await db.query.speakingEntries.findFirst({
    where: and(eq(speakingEntries.id, id), eq(speakingEntries.userId, user.id)),
  });
  if (!entry) notFound();

  return (
    <>
      <Link href="/speaking" className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> All answers
      </Link>
      <PageHeader
        title={`Speaking Part ${entry.part}`}
        description={`${formatDate(entry.date)}${entry.durationSeconds ? ` · ${formatClock(entry.durationSeconds)} speaking` : ""}`}
      >
        <div className="flex items-center gap-1">
          <Link href="/speaking/new" className={buttonVariants({ variant: "outline" })}>
            <Mic />
            Practise again
          </Link>
          <DeleteButton action={deleteSpeaking.bind(null, entry.id)} label="Delete answer" />
        </div>
      </PageHeader>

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
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{entry.transcript}</p>
            </CardContent>
          </Card>
        </div>
        <div>
          {entry.aiFeedback ? (
            <FeedbackView
              feedback={entry.aiFeedback as FeedbackShape}
              band={entry.aiBand}
              targetBand={user.targetBand}
              addToTests={addSpeakingBandToTests.bind(null, entry.id)}
              note="Estimated from the transcript — pronunciation is not assessed."
            />
          ) : aiEnabled() ? (
            <AutoFeedback action={requestSpeakingFeedback.bind(null, entry.id)} what="answer" />
          ) : (
            <AiDisabledNote />
          )}
        </div>
      </div>
    </>
  );
}
