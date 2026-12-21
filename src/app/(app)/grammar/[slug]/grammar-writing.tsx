"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { Check, PenLine, Sparkles, X } from "lucide-react";
import { checkGrammarWriting, type WritingCheck } from "@/app/actions/grammar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/** "Write 3 sentences using this grammar", checked by the learner's own AI key. */
export function GrammarWriting({ slug, title }: { slug: string; title: string }) {
  const [text, setText] = useState("");
  const [result, setResult] = useState<WritingCheck | null>(null);
  const [pending, start] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    start(async () => setResult(await checkGrammarWriting(slug, text)));
  }

  const feedback = result && "ok" in result ? result.feedback : null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <PenLine className="size-4 text-primary" aria-hidden /> Write your own sentences
        </CardTitle>
        <CardDescription>
          Write 3 sentences of your own using {title.toLowerCase().startsWith("the ") ? title : `“${title}”`}. Real
          IELTS topics work best: your studies, your city, technology, the environment. The AI checks each sentence.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <form onSubmit={submit} className="flex flex-col gap-3">
          <textarea
            aria-label="Your sentences"
            rows={4}
            maxLength={1200}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="1. …&#10;2. …&#10;3. …"
            className="w-full rounded-lg border border-input bg-card p-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-muted-foreground tabular-nums">{text.length} / 1200</span>
            <Button type="submit" disabled={pending || text.trim().length < 10}>
              <Sparkles /> {pending ? "Checking…" : "Check my sentences"}
            </Button>
          </div>
        </form>

        {result && "error" in result && (
          <p role="alert" className="text-sm text-destructive">
            {result.error}{" "}
            {result.needsKey && (
              <>
                Add a free Google Gemini key or a Claude key in{" "}
                <Link href="/settings" className="font-medium underline">
                  Settings
                </Link>{" "}
                to turn it on.
              </>
            )}
          </p>
        )}

        {feedback && (
          <div role="status" className="flex flex-col gap-2">
            <ol className="flex flex-col gap-2">
              {feedback.sentences.map((s, i) => {
                const good = s.correct && s.usesTarget;
                return (
                  <li
                    key={i}
                    className={cn("rounded-lg p-3 text-sm", good ? "bg-success/10" : "bg-destructive/10")}
                  >
                    <p className="flex items-start gap-2">
                      {good ? (
                        <Check className="mt-0.5 size-4 shrink-0 text-success" aria-label="Correct" />
                      ) : (
                        <X className="mt-0.5 size-4 shrink-0 text-destructive" aria-label="Needs work" />
                      )}
                      <span>{s.sentence}</span>
                    </p>
                    {!s.correct && s.corrected.trim() !== s.sentence.trim() && (
                      <p className="mt-1 pl-6">
                        <span className="font-medium">Better:</span> {s.corrected}
                      </p>
                    )}
                    {s.correct && !s.usesTarget && (
                      <p className="mt-1 pl-6 font-medium">Correct, but it doesn&apos;t use this grammar point.</p>
                    )}
                    <p className="mt-1 pl-6 text-muted-foreground">{s.note}</p>
                  </li>
                );
              })}
            </ol>
            <p className="text-sm">{feedback.overall}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
