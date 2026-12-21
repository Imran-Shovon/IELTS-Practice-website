"use client";

import { useActionState, useEffect, useState } from "react";
import { Pause, Play, RotateCcw, Shuffle } from "lucide-react";
import { submitWriting } from "@/app/actions/writing";
import { TASK2_TYPE, WRITING_TASK2, pickRandom } from "@/lib/prompts";
import { CHART_BY_ID } from "@/lib/task1";
import { useRouter } from "next/navigation";
import type { FormState } from "@/app/actions/study-log";
import { countWords } from "@/lib/skills";
import { formatClock, useStopwatch } from "@/lib/use-stopwatch";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldError, FormError } from "@/components/form";
import { GENERAL_TASK1, VISUAL_TASKS } from "@/lib/writing-tasks";
import { TaskVisual } from "@/components/task-visual";
import { MAX_IMAGE_BYTES, readDataUrl } from "@/lib/uploads";

type Task = "task1" | "task2";
const LIMITS: Record<Task, { minutes: number; words: number }> = {
  task1: { minutes: 20, words: 150 },
  task2: { minutes: 40, words: 250 },
};

type Draft = {
  task: Task;
  prompt: string;
  essay: string;
  custom?: boolean;
  visualId?: string | null;
  visualImage?: string | null;
};
function loadDraft(key: string): Draft | null {
  try {
    const d = JSON.parse(localStorage.getItem(key) ?? "null");
    return d?.essay && (d.task === "task1" || d.task === "task2") ? d : null;
  } catch {
    return null;
  }
}

export function WritingPractice({
  aiOn,
  userId,
  testType,
  original,
  donePrompts = [],
}: {
  aiOn: boolean;
  userId: number;
  donePrompts?: string[];
  testType: "academic" | "general";
  original?: Draft & { id: number };
}) {
  const draftKey = `ielts-writing-${userId}-${testType}-${original?.id ?? "new"}`;
  const router = useRouter();
  const [state, action, pending] = useActionState(
    async (_state: FormState, fd: FormData) => {
      const result = await submitWriting(undefined, fd);
      if (result?.savedId) {
        try {
          localStorage.removeItem(draftKey);
        } catch {}
        router.push(`/writing/${result.savedId}`);
      }
      return result;
    },
    undefined,
  );
  // Rendered client-only (see page.tsx), so reading localStorage here is safe.
  const [draft] = useState(() => loadDraft(draftKey) ?? original ?? null);
  const [task, setTask] = useState<Task>(draft?.task ?? "task2");
  const [prompt, setPrompt] = useState(
    () => draft?.prompt ?? pickFresh(WRITING_TASK2),
  );
  const [custom, setCustom] = useState(Boolean(draft?.custom));
  const [essay, setEssay] = useState(draft?.essay ?? "");
  const [visualId, setVisualId] = useState(draft?.visualId ?? "");
  const [visualImage, setVisualImage] = useState(draft?.visualImage ?? "");
  const [uploadError, setUploadError] = useState("");
  const restored = Boolean(draft);
  const watch = useStopwatch();

  // Autosave draft
  useEffect(() => {
    if (!essay) return;
    try {
      localStorage.setItem(
        draftKey,
        JSON.stringify({ task, prompt, essay, custom, visualId, visualImage }),
      );
    } catch {}
  }, [task, prompt, essay, custom, visualId, visualImage, draftKey]);

  // Prefer questions this user has not written yet; fall back to all of them.
  function pickFresh(list: readonly string[], current?: string) {
    const done = new Set(donePrompts);
    const fresh = list.filter((p) => !done.has(p) && p !== current);
    return fresh.length ? pickRandom(fresh) : pickRandom(list, current);
  }

  const words = countWords(essay);
  const limit = LIMITS[task];
  const remaining = limit.minutes * 60 - watch.seconds;

  const newPrompt = (t: Task = task) => {
    setCustom(false);
    setVisualImage("");
    setVisualId("");
    if (t === "task1" && testType === "academic") {
      const next = pickFresh(
        VISUAL_TASKS.map((item) => item.prompt),
        prompt,
      );
      const selected =
        VISUAL_TASKS.find((item) => item.prompt === next) ?? VISUAL_TASKS[0];
      setPrompt(selected.prompt);
      setVisualId(selected.id);
    } else
      setPrompt(
        pickFresh(t === "task1" ? GENERAL_TASK1 : WRITING_TASK2, prompt),
      );
  };

  const switchTask = (t: Task) => {
    setTask(t);
    newPrompt(t);
  };

  return (
    <form
      action={(fd) => {
        watch.pause();
        return action(fd);
      }}
      className="flex flex-col gap-4"
    >
      <input type="hidden" name="taskType" value={task} />
      <input type="hidden" name="revisionOf" value={original?.id ?? 0} />
      <input type="hidden" name="visualId" value={visualId} />
      <input type="hidden" name="visualImage" value={visualImage} />
      {original && (
        <p className="rounded-lg bg-accent p-3 text-sm">
          Revising essay #{original.id}. Keep the same question and address your
          previous feedback. Your original stays saved.
        </p>
      )}
      <input type="hidden" name="timeTakenSeconds" value={watch.seconds} />

      <Card>
        <CardHeader>
          <CardTitle className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1 rounded-lg bg-muted p-0.5">
              {(["task1", "task2"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  disabled={Boolean(original)}
                  onClick={() => switchTask(t)}
                  aria-pressed={task === t}
                  className={cn(
                    "rounded-md px-3 py-1 text-sm",
                    task === t
                      ? "bg-background font-medium shadow-sm"
                      : "text-muted-foreground",
                  )}
                >
                  {t === "task1" ? "Task 1 (20 min)" : "Task 2 (40 min)"}
                </button>
              ))}
            </div>
            <div className="flex gap-1">
              <Button
                type="button"
                disabled={Boolean(original)}
                variant="ghost"
                size="sm"
                onClick={() => newPrompt()}
              >
                <Shuffle />
                New question
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={Boolean(original)}
                onClick={() => {
                  setCustom(true);
                  setPrompt("");
                  setVisualId("");
                  setVisualImage("");
                }}
              >
                Use my own
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {restored && (
            <p className="mb-2 text-xs text-muted-foreground">
              Your unsaved draft was restored.
            </p>
          )}
          {custom ? (
            <textarea
              name="prompt"
              readOnly={Boolean(original)}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Paste your question. For Academic Task 1 you can attach the source visual below."
              rows={5}
              className="w-full rounded-lg border border-input bg-card p-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            />
          ) : (
            <>
              <input type="hidden" name="prompt" value={prompt} />
              {task === "task2" && TASK2_TYPE.get(prompt) && (
                <p className="mb-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  {TASK2_TYPE.get(prompt)}
                </p>
              )}
              <p className="text-sm whitespace-pre-wrap">
                {CHART_BY_ID.has(visualId)
                  ? // The data is drawn below; the text copy is for the examiner.
                    prompt.split("\n\n").slice(0, 2).join("\n\n")
                  : prompt}
              </p>
            </>
          )}
          <FieldError errors={state?.fieldErrors?.prompt} />
          {task === "task1" && testType === "academic" && !original && (
            <div className="mt-4 space-y-3">
              <label className="block text-sm font-medium">
                Visual type
                <select
                  aria-label="Visual type"
                  value={visualId}
                  onChange={(e) => {
                    const selected = VISUAL_TASKS.find(
                      (t) => t.id === e.target.value,
                    );
                    if (selected) {
                      setVisualId(selected.id);
                      setVisualImage("");
                      setPrompt(selected.prompt);
                      setCustom(false);
                    }
                  }}
                  className="mt-2 block w-full rounded-lg border bg-background p-2"
                >
                  <option value="">Custom visual</option>
                  {VISUAL_TASKS.map((v) => (
                    <option value={v.id} key={v.id}>
                      {v.title}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-sm">
                Upload your chart, map or diagram (PNG/JPEG/WebP, up to 700 KB)
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="mt-2 block w-full"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    if (
                      file.size > MAX_IMAGE_BYTES ||
                      !["image/png", "image/jpeg", "image/webp"].includes(
                        file.type,
                      )
                    ) {
                      setUploadError(
                        "Choose a PNG, JPEG or WebP under 700 KB.",
                      );
                      return;
                    }
                    try {
                      setVisualImage(await readDataUrl(file));
                      setVisualId("");
                      if (!custom)
                        setPrompt(
                          "The visual below shows information for Academic Writing Task 1. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
                        );
                      setCustom(true);
                      setUploadError("");
                    } catch {
                      setUploadError("Could not read the image.");
                    }
                  }}
                />
              </label>
              <FormError message={uploadError} />
            </div>
          )}
          <TaskVisual id={visualId} image={visualImage} />
          <FieldError errors={state?.fieldErrors?.visualImage} />
        </CardContent>
      </Card>

      <div className="sticky top-(--sticky-top) z-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-background/95 px-4 py-2 backdrop-blur">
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
            <Button
              type="button"
              size="icon-sm"
              variant="outline"
              onClick={watch.pause}
              aria-label="Pause timer"
            >
              <Pause />
            </Button>
          ) : (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={watch.start}
            >
              <Play />
              {watch.seconds ? "Resume" : "Start timer"}
            </Button>
          )}
          {watch.seconds > 0 && (
            <Button
              type="button"
              size="icon-sm"
              variant="ghost"
              onClick={watch.reset}
              aria-label="Reset timer"
            >
              <RotateCcw />
            </Button>
          )}
        </div>
        <span
          className={cn(
            "text-sm",
            words < limit.words
              ? "text-muted-foreground"
              : "font-medium text-success",
          )}
        >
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
        className="w-full rounded-xl border border-input bg-card p-4 text-base leading-relaxed outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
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
