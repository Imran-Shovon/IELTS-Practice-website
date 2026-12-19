import type { Metadata } from "next";
import Link from "next/link";
import { ListChecks } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { dailyWordQuizzes } from "@/db/schema";
import { getCurrentUser } from "@/lib/dal";
import { todayISO } from "@/lib/dates";
import { dailyWordStats, ensureTodaySet } from "@/lib/daily-words";
import { PageHeader } from "@/components/page-header";
import { DailySession } from "./daily-session";

export const metadata: Metadata = { title: "Daily words" };

export default async function DailyWordsPage() {
  const user = await getCurrentUser();
  const words = await ensureTodaySet(user.id, user.dailyNewWords);
  const [quiz, stats] = await Promise.all([
    db.query.dailyWordQuizzes.findFirst({
      where: and(eq(dailyWordQuizzes.userId, user.id), eq(dailyWordQuizzes.date, todayISO())),
      columns: { correct: true, total: true },
    }),
    dailyWordStats(user.id),
  ]);

  return (
    <>
      <PageHeader
        back={{ href: "/vocabulary", label: "Vocabulary" }}
        title="Daily words"
        description={`${words.length} academic words for today, with Bangla meanings. Words you choose to learn are saved to your learning list and come back in your reviews.`}
      >
        <Link href="/vocabulary/learning" className={buttonVariants({ variant: "outline" })}>
          <ListChecks />
          My learning list{stats.learning ? ` (${stats.learning})` : ""}
        </Link>
      </PageHeader>
      <DailySession words={words} quiz={quiz ?? null} stats={stats} />
    </>
  );
}
