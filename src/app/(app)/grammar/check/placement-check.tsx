"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, RotateCcw, X } from "lucide-react";
import { checkPlacement, type PlacementResult } from "@/app/actions/grammar";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export type PlacementItem = {
  slug: string;
  index: number;
  lesson: string;
  unit: string;
  prompt: string;
  options: string[];
};

export function PlacementCheck({ items }: { items: PlacementItem[] }) {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<string[]>(() => items.map(() => ""));
  const [result, setResult] = useState<PlacementResult | null>(null);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();

  const item = items[idx];
  const last = idx === items.length - 1;

  function choose(value: string) {
    setAnswers((a) => a.map((v, i) => (i === idx ? value : v)));
  }

  function submit() {
    setError("");
    start(async () => {
      const r = await checkPlacement(
        items.map(({ slug, index }) => ({ slug, index })),
        answers,
      );
      if ("error" in r) setError(r.error);
      else {
        setResult(r);
        window.scrollTo({ top: 0 });
      }
    });
  }

  if (result) {
    const score = result.filter((r) => r.correct).length;
    const weak = items.filter((_, i) => !result[i].correct);
    const units = [...new Set(items.map((i) => i.unit))];
    return (
      <div className="flex flex-col gap-4">
        <Card>
          <CardContent className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-3xl font-semibold tabular-nums">
                {score} / {items.length}
              </p>
              <p className="text-sm text-muted-foreground">
                {weak.length === 0
                  ? "Excellent — you got every question right. Use the lessons for revision and the writing checks."
                  : `Start with the ${weak.length} lesson${weak.length === 1 ? "" : "s"} below, in this order.`}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  setResult(null);
                  setAnswers(items.map(() => ""));
                  setIdx(0);
                }}
              >
                <RotateCcw /> Take it again
              </Button>
              {weak[0] && (
                <Link href={`/grammar/${weak[0].slug}`} className={buttonVariants()}>
                  Start: {weak[0].lesson} <ArrowRight />
                </Link>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>By unit</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="grid gap-2 sm:grid-cols-2">
              {units.map((u) => {
                const inUnit = items.flatMap((it, i) => (it.unit === u ? [result[i].correct] : []));
                const ok = inUnit.filter(Boolean).length;
                return (
                  <li key={u} className="flex items-center justify-between gap-3 rounded-lg border px-3 py-2 text-sm">
                    <span>{u}</span>
                    <span className={cn("font-medium tabular-nums", ok === inUnit.length && "text-success")}>
                      {ok}/{inUnit.length}
                    </span>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>

        {weak.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Study these first</CardTitle>
              <CardDescription>The question you missed in each lesson, with the answer.</CardDescription>
            </CardHeader>
            <CardContent>
              <ol className="flex flex-col gap-2">
                {items.map((it, i) =>
                  result[i].correct ? null : (
                    <li key={it.slug} className="rounded-lg border p-3 text-sm">
                      <Link href={`/grammar/${it.slug}`} className="font-medium text-primary hover:underline">
                        {it.lesson}
                      </Link>
                      <p className="mt-1">{it.prompt}</p>
                      <p className="mt-1 flex items-start gap-1.5">
                        <X className="mt-0.5 size-4 shrink-0 text-destructive" aria-label="Your answer" />
                        {answers[i] === "" ? <em>Skipped</em> : it.options[Number(answers[i])]}
                      </p>
                      <p className="flex items-start gap-1.5">
                        <Check className="mt-0.5 size-4 shrink-0 text-success" aria-label="Answer" />
                        {result[i].answer}
                      </p>
                      <p className="mt-1 text-muted-foreground">{result[i].explain}</p>
                    </li>
                  ),
                )}
              </ol>
            </CardContent>
          </Card>
        )}
      </div>
    );
  }

  return (
    <Card>
      <CardContent className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <Progress value={(idx / items.length) * 100} className="flex-1" />
          <span className="text-sm text-muted-foreground tabular-nums">
            {idx + 1} / {items.length}
          </span>
        </div>
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{item.unit}</p>
        <p className="text-lg">{item.prompt}</p>
        <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Options">
          {item.options.map((o, i) => {
            const chosen = answers[idx] === String(i);
            return (
              <button
                key={i}
                type="button"
                role="radio"
                aria-checked={chosen}
                onClick={() => choose(String(i))}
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
        {error && <p className="text-sm text-destructive">{error}</p>}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button variant="ghost" disabled={idx === 0} onClick={() => setIdx(idx - 1)}>
            <ArrowLeft /> Back
          </Button>
          <div className="flex flex-wrap gap-2">
            {!last && (
              <Button
                variant="outline"
                onClick={() => {
                  choose("");
                  setIdx(idx + 1);
                }}
              >
                I don&apos;t know
              </Button>
            )}
            {last ? (
              <Button disabled={pending} onClick={submit}>
                {pending ? "Marking…" : "See my result"}
              </Button>
            ) : (
              <Button disabled={answers[idx] === ""} onClick={() => setIdx(idx + 1)}>
                Next <ArrowRight />
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
