import type { Metadata } from "next";
import Link from "next/link";
import { and, asc, eq, lte } from "drizzle-orm";
import { ArrowLeft } from "lucide-react";
import { db } from "@/db";
import { vocabulary } from "@/db/schema";
import { getCurrentUser } from "@/lib/dal";
import { todayISO } from "@/lib/dates";
import { PageHeader } from "@/components/page-header";
import { ReviewSession } from "./review-session";

export const metadata: Metadata = { title: "Review vocabulary" };

const SESSION_SIZE = 50;

export default async function ReviewPage() {
  const user = await getCurrentUser();
  const cards = await db
    .select({
      id: vocabulary.id,
      word: vocabulary.word,
      meaning: vocabulary.meaning,
      example: vocabulary.example,
      topic: vocabulary.topic,
    })
    .from(vocabulary)
    .where(and(eq(vocabulary.userId, user.id), lte(vocabulary.nextReviewAt, todayISO())))
    .orderBy(asc(vocabulary.nextReviewAt), asc(vocabulary.id))
    .limit(SESSION_SIZE);

  return (
    <>
      <Link href="/vocabulary" className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> Vocabulary
      </Link>
      <PageHeader title="Review" description="Be honest with your grades — that's what makes spaced repetition work." />
      <ReviewSession cards={cards} />
    </>
  );
}
