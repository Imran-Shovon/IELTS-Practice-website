import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { CircleCheck } from "lucide-react";
import { verifySession } from "@/lib/dal";
import { LESSON_BY_SLUG, publicExercise } from "@/lib/grammar";
import { grammarReviewState, REVIEW_SESSION_SIZE } from "@/lib/grammar/review";
import { withPageSuspense } from "@/components/page-boundary";
import { PageHeader } from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { GrammarPractice } from "../[slug]/grammar-practice";

export const metadata: Metadata = { title: "Grammar review" };

async function GrammarReviewPage() {
  await connection();
  const { userId } = await verifySession();
  const { due, waiting } = await grammarReviewState(userId);
  const session = due.slice(0, REVIEW_SESSION_SIZE);
  const refs = session.map((r) => ({ ...r, lesson: LESSON_BY_SLUG.get(r.slug)!.title }));
  const exercises = session.map((r) => publicExercise(LESSON_BY_SLUG.get(r.slug)!.exercises[r.index], r.index));

  return (
    <>
      <PageHeader
        back={{ href: "/grammar", label: "Grammar" }}
        title="Review your grammar mistakes"
        description={
          due.length
            ? `${due.length} question${due.length === 1 ? "" : "s"} you missed before${due.length > session.length ? ` · this session covers ${session.length}` : ""}. Get one right and it leaves the list.`
            : "Questions you miss in lessons come back here a day later."
        }
      />
      {session.length ? (
        <GrammarPractice refs={refs} exercises={exercises} />
      ) : (
        <Card>
          <CardContent className="flex flex-wrap items-center justify-between gap-3">
            <p className="flex items-center gap-2">
              <CircleCheck className="size-5 text-success" aria-hidden />
              Nothing to review right now.
              {waiting > 0 && (
                <span className="text-muted-foreground">
                  {waiting} recent mistake{waiting === 1 ? "" : "s"} will come back tomorrow.
                </span>
              )}
            </p>
            <Link href="/grammar" className={buttonVariants({ variant: "outline" })}>
              Back to Grammar
            </Link>
          </CardContent>
        </Card>
      )}
    </>
  );
}

export default withPageSuspense(GrammarReviewPage);
