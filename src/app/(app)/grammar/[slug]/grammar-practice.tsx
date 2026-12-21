"use client";

import { useRef, useState, useTransition } from "react";
import Link from "next/link";
import { ArrowRight, Check, RotateCcw, Undo2, Volume2, X } from "lucide-react";
import { checkGrammarAnswer, saveGrammarAttempt, saveGrammarReview, type CheckResult } from "@/app/actions/grammar";
import type { PublicExercise } from "@/lib/grammar";
import { MASTERY } from "@/lib/grammar/grade";
import { speakText } from "@/lib/speech";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const KIND_LABEL: Record<PublicExercise["kind"], string> = {
  choose: "Choose the correct form",
  gap: "Fill the gap",
  correct: "Find and correct the mistake",
  rewrite: "Rewrite the sentence",
  order: "Put the words in order",
};

export function SpeakButton({ text }: { text: string }) {
  const stop = useRef<(() => void) | null>(null);
  return (
    <Button
      type="button"
      size="icon-sm"
      variant="ghost"
      aria-label={`Listen: ${text}`}
      onClick={() => {
        stop.current?.();
        stop.current = speakText(text).stop;
      }}
    >
      <Volume2 />
    </Button>
  );
}

type Done = CheckResult & { given: string; display: string };

/** A lesson practice (slug) or a review of past mistakes (refs: one per exercise). */
export function GrammarPractice({
  slug,
  refs,
  exercises,
  nextLesson,
  autoStart = false,
}: {
  slug?: string;
  refs?: { slug: string; index: number; lesson: string }[];
  exercises: PublicExercise[];
  nextLesson?: { slug: string; title: string };
  autoStart?: boolean;
}) {
  const review = Boolean(refs);
  const [phase, setPhase] = useState<"intro" | "quiz" | "done">(autoStart ? "quiz" : "intro");
  const [idx, setIdx] = useState(0);
  const [value, setValue] = useState(
    autoStart && exercises[0]?.kind === "correct" ? exercises[0].prompt : "",
  );
  const [picked, setPicked] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<Done | null>(null);
  const [results, setResults] = useState<Done[]>([]);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState<{ score: number; total: number } | null>(null);
  const [pending, start] = useTransition();
  const startedAt = useRef(autoStart ? Date.now() : 0);

  const ex = exercises[idx];

  function begin() {
    startedAt.current = Date.now();
    setResults([]);
    setSaved(null);
    setPhase("quiz");
    load(0);
  }

  function load(i: number) {
    setIdx(i);
    setFeedback(null);
    setError("");
    setPicked([]);
    const next = exercises[i];
    setValue(next?.kind === "correct" ? next.prompt : "");
  }

  const answer = ex?.kind === "order" ? picked.map((p) => ex.words[p]).join(" ") : value;
  const display = ex?.kind === "choose" ? (ex.options[Number(value)] ?? "") : answer;

  function check() {
    if (!answer.trim() || feedback) return;
    start(async () => {
      const r = refs
        ? await checkGrammarAnswer(refs[idx].slug, refs[idx].index, answer)
        : await checkGrammarAnswer(slug!, idx, answer);
      if ("error" in r) return setError(r.error);
      const done = { ...r, given: answer, display };
      setFeedback(done);
      setResults((prev) => [...prev, done]);
    });
  }

  function next() {
    if (idx + 1 < exercises.length) return load(idx + 1);
    start(async () => {
      const seconds = Math.round((Date.now() - startedAt.current) / 1000);
      const given = results.map((d) => d.given);
      const r = refs
        ? await saveGrammarReview(
            refs.map(({ slug, index }) => ({ slug, index })),
            given,
            seconds,
          )
        : await saveGrammarAttempt(slug!, given, seconds);
      if ("error" in r) setError(r.error);
      else setSaved({ score: r.score, total: r.total });
      setPhase("done");
    });
  }

  if (phase === "intro")
    return (
      <Card>
        <CardContent className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-medium">Practice · {exercises.length} questions</p>
            <p className="text-sm text-muted-foreground">
              Each answer is checked straight away, with the reason. Score 80% or more to master the lesson.
            </p>
          </div>
          <Button size="lg" onClick={begin}>
            Start practice <ArrowRight />
          </Button>
        </CardContent>
      </Card>
    );

  if (phase === "done") {
    const score = saved?.score ?? results.filter((r) => r.correct).length;
    const total = saved?.total ?? exercises.length;
    const mastered = score / total >= MASTERY;
    return (
      <Card>
        <CardContent className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-3xl font-semibold tabular-nums">
                {score} / {total}
              </p>
              <p className={cn("text-sm", mastered ? "text-success" : "text-muted-foreground")}>
                {review
                  ? "Correct answers leave your review list. Missed ones come back tomorrow."
                  : mastered
                  ? "Mastered — well done."
                  : `You need ${Math.ceil(total * MASTERY)} to master this lesson. Read the mistakes below and try again.`}
              </p>
              {error && <p className="text-sm text-destructive">{error}</p>}
            </div>
            <div className="flex flex-wrap gap-2">
              {review ? (
                <Link href="/grammar" className={buttonVariants({ variant: "outline" })}>
                  Back to Grammar
                </Link>
              ) : (
                <Button variant="outline" onClick={begin}>
                  <RotateCcw /> Practise again
                </Button>
              )}
              {nextLesson && (
                <Link href={`/grammar/${nextLesson.slug}`} className={buttonVariants()}>
                  Next: {nextLesson.title} <ArrowRight />
                </Link>
              )}
            </div>
          </div>
          <ol className="flex flex-col gap-2">
            {results.map((r, i) => (
              <li key={i} className="rounded-lg border p-3 text-sm">
                <p className="flex items-start gap-2">
                  {r.correct ? (
                    <Check className="mt-0.5 size-4 shrink-0 text-success" aria-label="Correct" />
                  ) : (
                    <X className="mt-0.5 size-4 shrink-0 text-destructive" aria-label="Wrong" />
                  )}
                  <span>
                    <span className="text-muted-foreground">{i + 1}. </span>
                    {r.display || <em>No answer</em>}
                  </span>
                </p>
                {!r.correct && (
                  <p className="mt-1 pl-6">
                    <span className="font-medium">Answer:</span> {r.answer}
                    <span className="block text-muted-foreground">{r.explain}</span>
                  </p>
                )}
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <Progress value={((idx + (feedback ? 1 : 0)) / exercises.length) * 100} className="flex-1" />
          <span className="text-sm text-muted-foreground tabular-nums">
            {idx + 1} / {exercises.length}
          </span>
        </div>
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {KIND_LABEL[ex.kind]}
          {refs && <span className="normal-case tracking-normal"> · {refs[idx].lesson}</span>}
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (feedback) next();
            else check();
          }}
          className="flex flex-col gap-4"
        >
          {ex.kind === "choose" && (
            <>
              <p className="text-lg">{ex.prompt}</p>
              <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Options">
                {ex.options.map((o, i) => {
                  const chosen = value === String(i);
                  return (
                    <button
                      key={i}
                      type="button"
                      role="radio"
                      aria-checked={chosen}
                      disabled={Boolean(feedback)}
                      onClick={() => setValue(String(i))}
                      className={cn(
                        "rounded-lg border p-3 text-left transition-colors",
                        chosen ? "border-primary bg-primary/10 font-medium" : "hover:bg-muted",
                      )}
                    >
                      {o}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {(ex.kind === "gap" || ex.kind === "rewrite") && (
            <>
              <p className="text-lg">{ex.prompt}</p>
              {ex.kind === "rewrite" && <p className="text-sm font-medium">{ex.instruction}</p>}
              <input
                aria-label="Your answer"
                autoFocus
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                value={value}
                readOnly={Boolean(feedback)}
                onChange={(e) => setValue(e.target.value)}
                placeholder={ex.kind === "gap" ? "Type the missing words" : "Type the new sentence"}
                className="w-full rounded-lg border border-input bg-card p-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              />
            </>
          )}

          {ex.kind === "correct" && (
            <>
              <p className="text-lg">
                <span className="text-muted-foreground">Wrong: </span>
                {ex.prompt}
              </p>
              <textarea
                aria-label="Corrected sentence"
                rows={2}
                autoFocus
                spellCheck={false}
                value={value}
                readOnly={Boolean(feedback)}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    e.currentTarget.form?.requestSubmit();
                  }
                }}
                className="w-full rounded-lg border border-input bg-card p-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              />
              <p className="text-xs text-muted-foreground">Edit the sentence so it is correct.</p>
            </>
          )}

          {ex.kind === "order" && (
            <>
              <div
                aria-label="Your sentence"
                className="flex min-h-14 flex-wrap items-center gap-2 rounded-lg border border-dashed p-3"
              >
                {picked.length === 0 && (
                  <span className="text-sm text-muted-foreground">Tap the words in the right order.</span>
                )}
                {picked.map((p, i) => (
                  <button
                    key={`${p}-${i}`}
                    type="button"
                    disabled={Boolean(feedback)}
                    onClick={() => setPicked(picked.filter((_, j) => j !== i))}
                    className="rounded-md bg-primary/10 px-2.5 py-1 font-medium"
                  >
                    {ex.words[p]}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {ex.words.map((w, i) =>
                  picked.includes(i) ? null : (
                    <button
                      key={i}
                      type="button"
                      disabled={Boolean(feedback)}
                      onClick={() => setPicked([...picked, i])}
                      className="rounded-md border px-2.5 py-1 transition-colors hover:bg-muted"
                    >
                      {w}
                    </button>
                  ),
                )}
                {picked.length > 0 && !feedback && (
                  <Button type="button" variant="ghost" size="sm" onClick={() => setPicked(picked.slice(0, -1))}>
                    <Undo2 /> Undo
                  </Button>
                )}
              </div>
            </>
          )}

          {feedback && (
            <div
              role="status"
              className={cn(
                "rounded-lg p-3 text-sm",
                feedback.correct ? "bg-success/10" : "bg-destructive/10",
              )}
            >
              <p className="flex items-center gap-2 font-medium">
                {feedback.correct ? <Check className="size-4 text-success" /> : <X className="size-4 text-destructive" />}
                {feedback.correct ? "Correct" : "Not quite"}
              </p>
              {!feedback.correct && (
                <p className="mt-1">
                  <span className="font-medium">Answer:</span> {feedback.answer}
                </p>
              )}
              <p className="mt-1 text-muted-foreground">{feedback.explain}</p>
            </div>
          )}
          {error && <p className="text-sm text-destructive">{error}</p>}

          <div className="flex justify-end">
            {feedback ? (
              <Button type="submit" disabled={pending} autoFocus>
                {idx + 1 < exercises.length ? "Next question" : pending ? "Saving…" : "See results"} <ArrowRight />
              </Button>
            ) : (
              <Button type="submit" disabled={pending || !answer.trim()}>
                {pending ? "Checking…" : "Check"}
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
