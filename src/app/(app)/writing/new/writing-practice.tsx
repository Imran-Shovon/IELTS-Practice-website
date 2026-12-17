"use client";

import { useActionState, useEffect, useState } from "react";
import { Pause, Play, RotateCcw, Shuffle } from "lucide-react";
import { submitWriting } from "@/app/actions/writing";
import { WRITING_TASK1, WRITING_TASK2, pickRandom } from "@/lib/prompts";
import { countWords } from "@/lib/skills";
import { formatClock, useStopwatch } from "@/lib/use-stopwatch";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldError, FormError } from "@/components/form";

type Task = "task1" | "task2";
const LIMITS: Record<Task, { minutes: number; words: number }> = {
  task1: { minutes: 20, words: 150 },
  task2: { minutes: 40, words: 250 },
};
const DRAFT_KEY = "ielts-writing-draft";

type Draft = { task: Task; prompt: string; essay: string; custom?: boolean };
function loadDraft(): Draft | null {
  try {
    const d = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? "null");
    return d?.essay && (d.task === "task1" || d.task === "task2") ? d : null;
  } catch {
    return null;
  }
}

export function WritingPractice({ aiOn }: { aiOn: boolean }) {
  const [state, action, pending] = useActionState(submitWriting, undefined);
  // Rendered client-only (see page.tsx), so reading localStorage here is safe.
  const [draft] = useState(loadDraft);
  const [task, setTask] = useState<Task>(draft?.task ?? "task2");
  const [prompt, setPrompt] = useState(() => draft?.prompt ?? pickRandom(WRITING_TASK2));
  const [custom, setCustom] = useState(Boolean(draft?.custom));
  const [essay, setEssay] = useState(draft?.essay ?? "");
  const restored = Boolean(draft);
  const watch = useStopwatch();

  // Autosave draft
  useEffect(() => {
    if (!essay) return;
    localStorage.setItem(DRAFT_KEY, JSON.stringify({ task, prompt, essay, custom }));
  }, [task, prompt, essay, custom]);

  const words = countWords(essay);
  const limit = LIMITS[task];
  const remaining = limit.minutes * 60 - watch.seconds;

  const newPrompt = (t: Task = task) => {
    setCustom(false);
    setPrompt(pickRandom(t === "task1" ? WRITING_TASK1 : WRITING_TASK2, prompt));
  };

  const switchTask = (t: Task) => {
    setTask(t);
    newPrompt(t);
  };

  return (
    <form
      action={(fd) => {
        watch.pause();
        localStorage.removeItem(DRAFT_KEY);
        return action(fd);
      }}
      className="flex flex-col gap-4"
    >
      <input type="hidden" name="taskType" value={task} />
      <input type="hidden" name="timeTakenSeconds" value={watch.seconds} />

      <Card>
        <CardHeader>
          <CardTitle className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1 rounded-lg bg-muted p-0.5">
              {(["task1", "task2"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => switchTask(t)}
                  aria-pressed={task === t}
                  className={cn(
                    "rounded-md px-3 py-1 text-sm",
                    task === t ? "bg-background font-medium shadow-sm" : "text-muted-foreground",
                  )}
                >
                  {t === "task1" ? "Task 1 (20 min)" : "Task 2 (40 min)"}
                </button>
              ))}
            </div>
            <div className="flex gap-1">
              <Button type="button" variant="ghost" size="sm" onClick={() => newPrompt()}>
                <Shuffle />
                New question
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setCustom(true);
                  setPrompt("");
                }}
              >
                Use my own
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {restored && (
            <p className="mb-2 text-xs text-muted-foreground">Your unsaved draft was restored.</p>
          )}
          {custom ? (
            <textarea
              name="prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Paste the question from your book (for Task 1, describe the chart's data in words)…"
              rows={5}
              className="w-full rounded-lg border border-input bg-transparent p-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            />
          ) : (
            <>
              <input type="hidden" name="prompt" value={prompt} />
              <p className="text-sm whitespace-pre-wrap">{prompt}</p>
            </>
          )}
          <FieldError errors={state?.fieldErrors?.prompt} />
        </CardContent>
      </Card>

      <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-background/95 px-4 py-2 backdrop-blur">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "font-mono text-xl tabular-nums",
              remaining < 0 && "text-destructive",
            )}
            aria-label="Time remaining"
          >
            {formatClock(remaining)}
          </span>
          {watch.running ? (
            <Button type="button" size="icon-sm" variant="outline" onClick={watch.pause} aria-label="Pause timer">
              <Pause />
            </Button>
          ) : (
            <Button type="button" size="sm" variant="outline" onClick={watch.start}>
              <Play />
              {watch.seconds ? "Resume" : "Start timer"}
            </Button>
          )}
          {watch.seconds > 0 && (
            <Button type="button" size="icon-sm" variant="ghost" onClick={watch.reset} aria-label="Reset timer">
              <RotateCcw />
            </Button>
          )}
        </div>
        <span className={cn("text-sm", words < limit.words ? "text-muted-foreground" : "font-medium text-emerald-700")}>
          {words} / {limit.words} words
        </span>
      </div>

      <textarea
        name="essay"
        value={essay}
        onChange={(e) => {
          setEssay(e.target.value);
          if (!watch.running && watch.seconds === 0) watch.start();
        }}
        rows={18}
        spellCheck={false}
        placeholder="Start writing — the timer starts automatically. Spell-check is off, like the real exam."
        className="w-full rounded-xl border border-input bg-transparent p-4 text-base leading-relaxed outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
      />
      <FieldError errors={state?.fieldErrors?.essay} />
      <FormError message={state?.error} />

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" size="lg" disabled={pending || !prompt.trim()}>
          {pending ? "Saving…" : aiOn ? "Submit for feedback" : "Save essay"}
        </Button>
        <p className="text-xs text-muted-foreground">
          Your draft is saved in this browser while you write.
        </p>
      </div>
    </form>
  );
}
