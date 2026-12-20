import { withPageSuspense } from "@/components/page-boundary";
import type { Metadata } from "next";
import { connection } from "next/server";
import { getAiConfig } from "@/lib/ai-config";
import { verifySession } from "@/lib/dal";
import { PageHeader } from "@/components/page-header";
import { ClientOnly } from "@/components/client-only";
import { SpeakingPractice } from "./speaking-practice";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { speakingEntries } from "@/db/schema";
import { notFound } from "next/navigation";

export const metadata: Metadata = { title: "Speaking practice" };

async function NewSpeakingPage({
  searchParams,
}: {
  searchParams: Promise<{ retry?: string }>;
}) {
  await connection();
  const { userId } = await verifySession();
  const aiOn = Boolean(await getAiConfig(userId));
  const { retry } = await searchParams;
  const original = retry
    ? await db.query.speakingEntries.findFirst({
        where: and(
          eq(speakingEntries.id, Number(retry)),
          eq(speakingEntries.userId, userId),
        ),
        columns: { id: true, part: true, question: true },
      })
    : null;
  if (retry && !original) notFound();
  const done = await db
    .selectDistinct({ question: speakingEntries.question })
    .from(speakingEntries)
    .where(eq(speakingEntries.userId, userId));
  return (
    <>
      <PageHeader
        title="Speaking practice"
        description="Answer out loud. Your words are transcribed live so they can be assessed."
      />
      <ClientOnly
        fallback={<div className="h-96 animate-pulse rounded-xl bg-muted" />}
      >
        <SpeakingPractice
          aiOn={aiOn}
          original={original ?? undefined}
          donePrompts={done.map((d) => d.question.replace(/\r\n/g, "\n"))}
        />
      </ClientOnly>
    </>
  );
}

export default withPageSuspense(NewSpeakingPage);
