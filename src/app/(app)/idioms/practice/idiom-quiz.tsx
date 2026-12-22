"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, RotateCcw, X } from "lucide-react";
import { logIdiomQuiz } from "@/app/actions/idioms";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { FlashcardButton, Highlighted, UseBadge } from "../idiom-card";

export type QuizQuestion = {
  key: string;
  type: "meaning" | "gap";
  prompt: string;
  options: string[];
  answer: number;
  phrase: string;
  meaning: string;
  bn: string;
  example: string;
  use: "speaking" | "both";
  inFlashcards: boolean;
};

export function IdiomQuiz({ questions }: { questions: QuizQuestion[] }) {
  const router = useRouter();
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  const startedAt = useRef<number | null>(null);

  if (questions.length === 0)
    return <p className="text-sm text-muted-foreground">No idioms to practise here yet.</p>;

  const q = questions[idx];
  const score = answers.filter((a, i) => a === questions[i].answer).length;

  function choose(i: number) {
    if (picked != null) return;
    startedAt.current ??= Date.now();
    setPicked(i);
    setAnswers((a) => [...a, i]);
  }

  function next() {
    if (idx + 1 < questions.length) {
      setIdx(idx + 1);
      setPicked(null);
      return;
    }
    setDone(true);
    const seconds = Math.round((Date.now() - (startedAt.current ?? Date.now())) / 1000);
    void logIdiomQuiz(score, questions.length, seconds);
    window.scrollTo({ top: 0 });
  }

  if (done) {
    const missed = questions.filter((qq, i) => answers[i] !== qq.answer);
    return (
      <div className="flex flex-col gap-4">
        <Card>
          <CardContent className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-3xl font-semibold tabular-nums">
                {score} / {questions.length}
              </p>
              <p className="text-sm text-muted-foreground">
                {missed.length === 0
                  ? "Perfect. Now try using two of them in your next Speaking answer."
                  : "Add the ones you missed to your flashcards so they come back in your reviews."}
              </p>
            </div>
            <Button onClick={() => router.refresh()}>
              <RotateCcw /> New set
            </Button>
          </CardContent>
        </Card>
        {missed.length > 0 && (
          <h2 className="mt-2 font-semibold">The ones you missed</h2>
        )}
        {missed.length > 0 && (
          <ul className="grid gap-3 lg:grid-cols-2">
            {missed.map((m) => (
              <li key={m.key} className="flex flex-col gap-2 rounded-2xl border bg-card p-4 text-sm sm:p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-base font-semibold">{m.phrase}</span>
                  <UseBadge use={m.use} />
                </div>
                <p>{m.meaning}</p>
                <p lang="bn" className="text-muted-foreground">
                  {m.bn}
                </p>
                <p className="border-l-2 border-primary/40 pl-3 text-muted-foreground">
                  <Highlighted text={m.example} phrase={m.phrase} />
                </p>
                <div className="flex justify-end">
                  <FlashcardButton idiomKey={m.key} initial={m.inFlashcards} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }

  const right = picked != null && picked === q.answer;
  return (
    <Card>
      <CardContent className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <Progress value={((idx + (picked != null ? 1 : 0)) / questions.length) * 100} className="flex-1" />
          <span className="text-sm text-muted-foreground tabular-nums">
            {idx + 1} / {questions.length}
          </span>
        </div>
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {q.type === "gap" ? "Which idiom completes the sentence?" : "What does this idiom mean?"}
        </p>
        <p className={cn(q.type === "meaning" ? "text-xl font-semibold" : "text-lg")}>{q.prompt}</p>
        <div className="grid gap-2" role="radiogroup" aria-label="Options">
          {q.options.map((o, i) => {
            const isAnswer = picked != null && i === q.answer;
            const isWrongPick = picked === i && i !== q.answer;
            return (
              <button
                key={i}
                type="button"
                role="radio"
                aria-checked={picked === i}
                disabled={picked != null}
                onClick={() => choose(i)}
                className={cn(
                  "flex items-start gap-2 rounded-lg border p-3 text-left transition-colors",
                  picked == null && "hover:bg-muted",
                  isAnswer && "border-success bg-success/10",
                  isWrongPick && "border-destructive bg-destructive/10",
                )}
              >
                {isAnswer && <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />}
                {isWrongPick && <X className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden />}
                <span>{o}</span>
              </button>
            );
          })}
        </div>
        {picked != null && (
          <div role="status" className={cn("rounded-lg p-3 text-sm", right ? "bg-success/10" : "bg-destructive/10")}>
            <p className="font-medium">{right ? "Correct" : "Not quite"}</p>
            <p className="mt-1">
              <span className="font-semibold">{q.phrase}</span>: {q.meaning}
            </p>
            <p lang="bn" className="text-muted-foreground">
              {q.bn}
            </p>
            {q.type === "meaning" && (
              <p className="mt-1 text-muted-foreground italic">
                <Highlighted text={q.example} phrase={q.phrase} />
              </p>
            )}
          </div>
        )}
        <div className="flex justify-end">
          <Button disabled={picked == null} onClick={next} autoFocus={picked != null}>
            {idx + 1 < questions.length ? "Next" : "See results"} <ArrowRight />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
