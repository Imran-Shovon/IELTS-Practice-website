import { withPageSuspense } from "@/components/page-boundary";
import type { Metadata } from "next";
import { connection } from "next/server";
import { getAiConfig } from "@/lib/ai-config";
import { getCurrentUser } from "@/lib/dal";
import { and, eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { writingEntries } from "@/db/schema";
import { PageHeader } from "@/components/page-header";
import { ClientOnly } from "@/components/client-only";
import { WritingPractice } from "./writing-practice";

export const metadata: Metadata = { title: "Writing practice" };

async function NewWritingPage({
  searchParams,
}: {
  searchParams: Promise<{ rewrite?: string }>;
}) {
  await connection();
  const user = await getCurrentUser();
  const { rewrite } = await searchParams;
  const original = rewrite
    ? await db.query.writingEntries.findFirst({
        where: and(
          eq(writingEntries.id, Number(rewrite)),
          eq(writingEntries.userId, user.id),
        ),
      })
    : null;
  if (rewrite && !original) notFound();
  const aiOn = Boolean(await getAiConfig(user.id));
  const done = await db
    .selectDistinct({ prompt: writingEntries.prompt })
    .from(writingEntries)
    .where(eq(writingEntries.userId, user.id));
  return (
    <>
      <PageHeader
        title={original ? "Rewrite your essay" : "Writing practice"}
        description="Write under exam conditions: timed, no spell-check."
      />
      <ClientOnly
        fallback={<div className="h-96 animate-pulse rounded-xl bg-muted" />}
      >
        <WritingPractice
          aiOn={aiOn}
          userId={user.id}
          donePrompts={done.map((d) => d.prompt.replace(/\r\n/g, "\n"))}
          testType={original?.testType ?? user.testType}
          original={
            original
              ? {
                  id: original.id,
                  task: original.taskType,
                  prompt: original.prompt,
                  essay: original.essay,
                  visualId: original.visualId,
                  visualImage: original.visualImage,
                }
              : undefined
          }
        />
      </ClientOnly>
    </>
  );
}

export default withPageSuspense(NewWritingPage);
