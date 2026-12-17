"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { reviewWord } from "@/app/actions/vocabulary";
import type { Grade } from "@/lib/srs";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

type Flashcard = { id: number; word: string; meaning: string; example: string | null; topic: string | null };

const GRADE_BUTTONS: { grade: Grade; label: string; hint: string; variant: "destructive" | "outline" | "default" | "secondary" }[] = [
  { grade: "again", label: "Again", hint: "Forgot", variant: "destructive" },
  { grade: "hard", label: "Hard", hint: "Barely", variant: "outline" },
  { grade: "good", label: "Good", hint: "Remembered", variant: "default" },
  { grade: "easy", label: "Easy", hint: "Instantly", variant: "secondary" },
];

export function ReviewSession({ cards }: { cards: Flashcard[] }) {
  const [queue, setQueue] = useState(cards);
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState(0);
  const [, startTransition] = useTransition();
  const total = cards.length;
  const card = queue[0];

  if (!card) {
    return (
      <div className="rounded-xl border p-10 text-center">
        <p className="text-lg font-semibold">All done for today 🎉</p>
        <p className="mt-1 text-sm text-muted-foreground">You reviewed {total} word{total === 1 ? "" : "s"}.</p>
        <Link href="/vocabulary" className={buttonVariants({ className: "mt-4" })}>
          Back to vocabulary
        </Link>
      </div>
    );
  }

  const grade = (g: Grade) => {
    const current = card;
    startTransition(() => reviewWord(current.id, g));
    setRevealed(false);
    setQueue((q) => {
      const rest = q.slice(1);
      // "Again" cards come back at the end of this session.
      return g === "again" ? [...rest, current] : rest;
    });
    if (g !== "again") setDone((d) => d + 1);
  };

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-4">
      <div className="flex items-center gap-3 text-sm text-muted-foreground">
        <Progress value={(done / total) * 100} className="flex-1" />
        <span>
          {done} / {total}
        </span>
      </div>

      <Card>
        <CardContent className="flex min-h-56 flex-col items-center justify-center gap-3 py-8 text-center">
          {card.topic && <span className="text-xs text-muted-foreground">#{card.topic}</span>}
          <p className="text-3xl font-semibold">{card.word}</p>
          {revealed ? (
            <>
              <p className="text-base">{card.meaning}</p>
              {card.example && <p className="text-sm text-muted-foreground italic">“{card.example}”</p>}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">Say the meaning (and use it in a sentence), then reveal.</p>
          )}
        </CardContent>
      </Card>

      {revealed ? (
        <div className="grid grid-cols-4 gap-2">
          {GRADE_BUTTONS.map((b) => (
            <Button key={b.grade} variant={b.variant} onClick={() => grade(b.grade)} className="h-auto flex-col py-2">
              <span>{b.label}</span>
              <span className="text-[0.7rem] font-normal opacity-80">{b.hint}</span>
            </Button>
          ))}
        </div>
      ) : (
        <Button size="lg" onClick={() => setRevealed(true)} autoFocus>
          Show meaning
        </Button>
      )}
    </div>
  );
}
