import { withPageSuspense } from "@/components/page-boundary";
import { and, eq, isNull, lte, or } from "drizzle-orm";
import { db } from "@/db";
import { mistakes } from "@/db/schema";
import { getCurrentUser } from "@/lib/dal";
import { todayISO } from "@/lib/dates";
import { PageHeader } from "@/components/page-header";
import { MistakeReview } from "./review";

export const metadata = { title: "Review mistakes" };
async function ReviewMistakesPage() {
  const user = await getCurrentUser();
  const due = await db
    .select()
    .from(mistakes)
    .where(
      and(
        eq(mistakes.userId, user.id),
        eq(mistakes.fixed, false),
        or(
          isNull(mistakes.nextReviewAt),
          lte(mistakes.nextReviewAt, todayISO()),
        ),
      ),
    );
  return (
    <>
      <PageHeader
        title="Review your mistakes"
        description="Try again before revealing the correction. Grade your own answer honestly."
      />
      <MistakeReview
        cards={due.map(
          ({
            id,
            question,
            yourAnswer,
            correctAnswer,
            description,
            questionType,
          }) => ({
            id,
            question,
            yourAnswer,
            correctAnswer,
            description,
            questionType,
          }),
        )}
      />
    </>
  );
}

export default withPageSuspense(ReviewMistakesPage);
