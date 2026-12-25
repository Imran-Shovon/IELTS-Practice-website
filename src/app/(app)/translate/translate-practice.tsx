"use client";

import { useRef, useState, useTransition } from "react";
import Link from "next/link";
import { ArrowRight, Check, Eye, Lightbulb, RotateCcw, ThumbsUp, X } from "lucide-react";
import type { TranslateEntry } from "@/lib/translate";
import { checkTranslation, diffWords } from "@/lib/translate/check";
import type { ItemStatus, TranslateProgress } from "@/lib/translate/types";
import { saveTranslateStatus } from "@/app/actions/translate";
import { SpeakButton } from "@/app/(app)/grammar/[slug]/grammar-practice";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export const SESSION_SIZE = 10;

export type PracticeMode = "topic" | "mix" | "review";

type Outcome = "first" | "retry" | "revealed" | "self";
type Step =
  | { kind: "answer" }
  | { kind: "almost" | "wrong"; closest: number; given: string }
  | { kind: "right"; closest: number; given: string }
  | { kind: "revealed"; closest: number; given: string };

function shuffle<T>(list: T[]): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** The next sentences to practise: missed ones first, then new ones (in order for a topic). */
function pickSession(items: TranslateEntry[], mode: PracticeMode, progress: TranslateProgress) {
  if (mode === "review") return shuffle(items.filter((i) => progress[i.id] === "missed")).slice(0, SESSION_SIZE);
  const missed = items.filter((i) => progress[i.id] === "missed");
  const fresh = items.filter((i) => !progress[i.id]);
  const todo = mode === "mix" ? shuffle([...missed, ...fresh]) : [...missed, ...fresh];
  if (todo.length > 0) return todo.slice(0, SESSION_SIZE);
  return shuffle(items).slice(0, SESSION_SIZE);
}

export function TranslatePractice({
  initialProgress,
  items,
  mode,
  topicTitles,
}: {
  /** Saved results, loaded on the server. */
  initialProgress: TranslateProgress;
  items: TranslateEntry[];
  mode: PracticeMode;
  /** Shown above each sentence in mixed practice. */
  topicTitles?: Record<string, string>;
}) {
  const [progress, setProgress] = useState(initialProgress);
  const [saveError, setSaveError] = useState("");
  const [, startSave] = useTransition();
  const [session, setSession] = useState<TranslateEntry[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [value, setValue] = useState("");
  const [step, setStep] = useState<Step>({ kind: "answer" });
  const [tries, setTries] = useState(0);
  const [outcomes, setOutcomes] = useState<Outcome[]>([]);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const right = items.filter((i) => progress[i.id] === "right").length;
  const missed = items.filter((i) => progress[i.id] === "missed").length;
  const fresh = items.length - right - missed;

  /** Updates the screen at once and saves in the background. */
  function setItemStatus(id: string, status: ItemStatus) {
    setProgress((p) => ({ ...p, [id]: status }));
    startSave(async () => {
      const r = await saveTranslateStatus(id, status).catch(() => ({ error: "offline" }));
      setSaveError("error" in r ? "Your progress could not be saved. Check your connection." : "");
    });
  }

  function begin() {
    setSession(pickSession(items, mode, progress));
    setIdx(0);
    setOutcomes([]);
    load();
  }

  function load() {
    setValue("");
    setStep({ kind: "answer" });
    setTries(0);
    requestAnimationFrame(() => inputRef.current?.focus());
  }

  if (!session) {
    const empty = mode === "review" && missed === 0;
    const allDone = mode !== "review" && fresh === 0 && missed === 0;
    return (
      <Card>
        <CardContent className="flex flex-col gap-4 @container">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="font-medium">
                {empty
                  ? "Nothing to review"
                  : `${Math.min(SESSION_SIZE, mode === "review" ? missed : items.length)} sentences per round`}
              </p>
              <p className="text-sm text-muted-foreground">
                {empty
                  ? "Sentences whose answer you reveal come back here. Practise a topic first."
                  : allDone
                  ? "You have translated every sentence here. A round now picks sentences at random."
                  : "Read the Bangla, type it in English and press Check. Wrong? Try again or reveal the answer."}
              </p>
            </div>
            {empty ? (
              <Link href="/translate" className={buttonVariants({ variant: "outline" })}>
                Choose a topic
              </Link>
            ) : (
              <Button size="lg" onClick={begin}>
                {right + missed > 0 ? "Continue" : "Start"} <ArrowRight />
              </Button>
            )}
          </div>
          {mode !== "review" && (
            <div className="flex flex-col gap-2">
              <Progress value={(right / items.length) * 100} aria-label="Translated correctly" />
              <p className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground tabular-nums">
                <span>
                  <span className="font-medium text-success">{right}</span> correct
                </span>
                <span>
                  <span className="font-medium text-warning">{missed}</span> to review
                </span>
                <span>
                  <span className="font-medium text-foreground">{fresh}</span> new
                </span>
                <span>of {items.length}</span>
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    );
  }

  if (idx >= session.length) {
    const firstTry = outcomes.filter((o) => o === "first").length;
    const correct = outcomes.filter((o) => o !== "revealed").length;
    return (
      <Card>
        <CardContent className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-3xl font-semibold tabular-nums">
                {correct} / {session.length}
              </p>
              <p className="text-sm text-muted-foreground">
                {firstTry} right first time
                {correct > firstTry && `, ${correct - firstTry} after another try`}. Revealed sentences come back in
                Review.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/translate" className={buttonVariants({ variant: "outline" })}>
                All topics
              </Link>
              <Button onClick={begin}>
                Next round <ArrowRight />
              </Button>
            </div>
          </div>
          <ol className="flex flex-col gap-2">
            {session.map((item, i) => (
              <li key={item.id} className="flex items-start gap-2 rounded-lg border p-3 text-sm">
                {outcomes[i] === "revealed" ? (
                  <X className="mt-0.5 size-4 shrink-0 text-destructive" aria-label="Answer revealed" />
                ) : (
                  <Check className="mt-0.5 size-4 shrink-0 text-success" aria-label="Correct" />
                )}
                <span className="min-w-0">
                  <span lang="bn" className="block text-muted-foreground">
                    {item.bn}
                  </span>
                  <span className="block">{item.en[0]}</span>
                </span>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>
    );
  }

  const item = session[idx];
  const finished = step.kind === "right" || step.kind === "revealed";

  function check() {
    if (!value.trim() || step.kind !== "answer") return;
    const r = checkTranslation(value, item.en);
    if (r.verdict === "right") {
      setStep({ kind: "right", closest: r.closest, given: value });
      setOutcomes((o) => [...o, tries === 0 ? "first" : "retry"]);
      setItemStatus(item.id, "right");
    } else {
      setStep({ kind: r.verdict, closest: r.closest, given: value });
      setTries((t) => t + 1);
    }
  }

  function tryAgain() {
    setStep({ kind: "answer" });
    requestAnimationFrame(() => {
      const el = inputRef.current;
      el?.focus();
      el?.setSelectionRange(el.value.length, el.value.length);
    });
  }

  function reveal() {
    const closest = step.kind === "answer" ? 0 : step.closest;
    setStep({ kind: "revealed", closest, given: step.kind === "answer" ? value : step.given });
    setOutcomes((o) => [...o, "revealed"]);
    setItemStatus(item.id, "missed");
  }

  function markRight() {
    setOutcomes((o) => [...o.slice(0, -1), "self"]);
    setItemStatus(item.id, "right");
    setStep((s) => (s.kind === "revealed" ? { ...s, kind: "right" } : s));
  }

  function next() {
    setIdx((i) => i + 1);
    load();
  }

  const model = item.en[0];
  const closestAnswer = step.kind === "answer" ? model : item.en[step.closest];
  const diff = step.kind !== "answer" && step.given.trim() ? diffWords(step.given, closestAnswer) : null;
  // Highlighting differences helps only when the answers are mostly the same.
  const close = diff ? diff.b.filter((w) => w.same).length >= diff.b.length / 2 : false;
  const others = item.en.filter((a) => a !== closestAnswer && a !== model);
  const selfMarked = outcomes[idx] === "self";

  return (
    <Card>
      <CardContent className="flex flex-col gap-5">
        <div className="flex items-center gap-3">
          <Progress value={((idx + (finished ? 1 : 0)) / session.length) * 100} className="flex-1" />
          <span className="text-sm text-muted-foreground tabular-nums">
            {idx + 1} / {session.length}
          </span>
        </div>

        {saveError && (
          <p role="alert" className="text-sm text-destructive">
            {saveError}
          </p>
        )}
        <div className="flex flex-col gap-2">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Translate into English
            {topicTitles && (
              <span className="tracking-normal normal-case"> · {topicTitles[item.topic]}</span>
            )}
          </p>
          <p lang="bn" className="text-xl leading-relaxed font-medium md:text-2xl">
            {item.bn}
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (finished) next();
            else if (step.kind === "answer") check();
            else tryAgain();
          }}
          className="flex flex-col gap-4"
        >
          <textarea
            ref={inputRef}
            aria-label="Your English translation"
            rows={2}
            autoFocus
            autoComplete="off"
            spellCheck={false}
            value={value}
            readOnly={step.kind !== "answer"}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                e.currentTarget.form?.requestSubmit();
              }
            }}
            placeholder="Type the sentence in English"
            className={cn(
              "w-full resize-y rounded-lg border border-input bg-card p-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
              step.kind !== "answer" && "bg-muted/40",
            )}
          />

          {(step.kind === "almost" || step.kind === "wrong") && (
            <div
              role="status"
              className={cn(
                "flex flex-col gap-2 rounded-lg border p-3 text-sm",
                step.kind === "almost" ? "border-warning/40 bg-warning/10" : "border-destructive/30 bg-destructive/5",
              )}
            >
              <p className="flex items-center gap-2 font-medium">
                <X className={cn("size-4", step.kind === "almost" ? "text-warning" : "text-destructive")} />
                {step.kind === "almost" ? "Almost! A word or two is different." : "Not quite right."}
              </p>
              {step.kind === "almost" && diff && (
                <p>
                  <span className="text-muted-foreground">Check the marked words: </span>
                  {diff.a.map((w, i) => (
                    <span key={i}>
                      {i > 0 && " "}
                      <span className={cn(!w.same && "rounded bg-warning/25 px-0.5 underline decoration-warning decoration-2")}>
                        {w.word}
                      </span>
                    </span>
                  ))}
                  {diff.b.some((w) => !w.same) && diff.a.every((w) => w.same) && (
                    <span className="text-muted-foreground"> (a word is missing)</span>
                  )}
                </p>
              )}
              <p className="text-muted-foreground">
                {tries > 1 ? `Attempt ${tries}. ` : ""}Try again, or show the answer.
              </p>
            </div>
          )}

          {finished && (
            <div
              role="status"
              className={cn(
                "flex flex-col gap-3 rounded-lg border p-4 text-sm",
                step.kind === "right" ? "border-success/40 bg-success/10" : "border-border bg-muted/40",
              )}
            >
              <p className="flex items-center gap-2 font-medium">
                {step.kind === "right" ? (
                  <>
                    <Check className="size-4 text-success" />
                    {selfMarked ? "Marked as correct." : tries === 0 ? "Correct!" : "Correct — well done for trying again."}
                  </>
                ) : (
                  <>
                    <Eye className="size-4 text-muted-foreground" /> Answer
                  </>
                )}
              </p>
              <p className="flex items-start gap-1 text-base">
                <span className="min-w-0 flex-1">
                  {step.kind === "revealed" && diff && close
                    ? diff.b.map((w, i) => (
                        <span key={i}>
                          {i > 0 && " "}
                          <span className={cn(!w.same && "rounded bg-success/20 px-0.5 font-medium")}>{w.word}</span>
                        </span>
                      ))
                    : closestAnswer}
                </span>
                <SpeakButton text={closestAnswer} />
              </p>
              {step.kind === "revealed" && diff && (
                <p className="text-muted-foreground">
                  <span>You wrote: </span>
                  {diff.a.map((w, i) => (
                    <span key={i}>
                      {i > 0 && " "}
                      <span className={cn(close && !w.same && "text-destructive line-through decoration-destructive/60")}>
                        {w.word}
                      </span>
                    </span>
                  ))}
                </p>
              )}
              {(closestAnswer !== model || others.length > 0) && (
                <div className="text-muted-foreground">
                  <p className="font-medium text-foreground">Also correct</p>
                  <ul className="mt-1 flex flex-col gap-0.5">
                    {[closestAnswer !== model ? model : null, ...others].filter(Boolean).slice(0, 4).map((a) => (
                      <li key={a}>• {a}</li>
                    ))}
                  </ul>
                </div>
              )}
              {item.tip && (
                <p className="flex items-start gap-2 rounded-md bg-card/70 p-2.5">
                  <Lightbulb className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>{item.tip}</span>
                </p>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              {step.kind === "answer" && (
                <>
                  <Button type="submit" size="lg" disabled={!value.trim()}>
                    Check <Check />
                  </Button>
                  {tries > 0 && (
                    <Button type="button" size="lg" variant="ghost" onClick={reveal}>
                      <Eye /> Show answer
                    </Button>
                  )}
                </>
              )}
              {(step.kind === "almost" || step.kind === "wrong") && (
                <>
                  <Button type="submit" size="lg">
                    <RotateCcw /> Try again
                  </Button>
                  <Button type="button" size="lg" variant="outline" onClick={reveal}>
                    <Eye /> Show answer
                  </Button>
                </>
              )}
              {finished && (
                <Button type="submit" size="lg">
                  {idx + 1 < session.length ? "Next sentence" : "See results"} <ArrowRight />
                </Button>
              )}
            </div>
            {step.kind === "answer" && tries === 0 && (
              <button
                type="button"
                onClick={reveal}
                className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                I don&apos;t know — show the answer
              </button>
            )}
            {step.kind === "revealed" && step.given.trim() && (
              <Button type="button" variant="ghost" size="sm" onClick={markRight}>
                <ThumbsUp /> My answer was also correct
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
