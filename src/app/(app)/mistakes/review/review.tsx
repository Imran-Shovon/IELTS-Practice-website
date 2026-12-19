"use client";
import Link from "next/link";
import { useState, useTransition } from "react";
import { reviewMistake } from "@/app/actions/mistakes";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FormError } from "@/components/form";
type CardData = {
  id: number;
  question: string | null;
  yourAnswer: string | null;
  correctAnswer: string | null;
  description: string;
  questionType: string;
};
export function MistakeReview({ cards }: { cards: CardData[] }) {
  const [sessionCards] = useState(cards);
  const [index, setIndex] = useState(0);
  const [retry, setRetry] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const card = sessionCards[index];
  function grade(remembered: boolean) {
    start(async () => {
      try {
        const result = await reviewMistake(card.id, retry, remembered);
        if (result.error) {
          setError(result.error);
          return;
        }
        setIndex(index + 1);
        setRetry("");
        setRevealed(false);
        setError("");
      } catch {
        setError(
          "Could not save your review. Your answer is still here; try again.",
        );
      }
    });
  }
  if (!card)
    return (
      <Card>
        <CardContent>
          <p className="font-semibold">
            {sessionCards.length ? "Review complete" : "No mistakes due today"}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Correct answers return at longer intervals. Missed answers return
            tomorrow.
          </p>
          <Link
            className={buttonVariants({ className: "mt-4" })}
            href="/mistakes"
          >
            Back to mistakes
          </Link>
        </CardContent>
      </Card>
    );
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <p className="text-sm text-muted-foreground">
        {index + 1} of {sessionCards.length} · {card.questionType}
      </p>
      <Card>
        <CardContent className="space-y-4">
          <p>
            {card.question ||
              "Explain the lesson and write a corrected example."}
          </p>
          {card.yourAnswer && (
            <p className="rounded-lg bg-muted p-3">
              Previous answer: {card.yourAnswer}
            </p>
          )}
          <label className="block text-sm font-medium" htmlFor="retry">
            Your retry
          </label>
          <textarea
            id="retry"
            value={retry}
            onChange={(e) => setRetry(e.target.value)}
            maxLength={3000}
            rows={4}
            disabled={revealed}
            className="w-full rounded-lg border bg-background p-3"
          />
          {revealed ? (
            <>
              <div className="rounded-lg bg-success/10 p-4">
                <p className="font-medium">
                  {card.correctAnswer || "Check your explanation"}
                </p>
                <p className="mt-2 text-sm">{card.description}</p>
              </div>
              <div className="flex gap-3">
                <Button
                  disabled={pending}
                  variant="outline"
                  onClick={() => grade(false)}
                >
                  Needs practice
                </Button>
                <Button disabled={pending} onClick={() => grade(true)}>
                  I got it right
                </Button>
              </div>
            </>
          ) : (
            <Button disabled={!retry.trim()} onClick={() => setRevealed(true)}>
              Reveal correction
            </Button>
          )}
          <FormError message={error} />
        </CardContent>
      </Card>
    </div>
  );
}
