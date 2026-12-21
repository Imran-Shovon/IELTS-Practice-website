"use client";
import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { PublicExercise } from "@/lib/practice";
import { submitExercise } from "@/app/actions/practice";
import { formatClock } from "@/lib/dates";
import { Button } from "@/components/ui/button";
import { PracticeMaterial } from "@/components/practice-material";
import { FormError } from "@/components/form";
type Draft = { answers: string[]; startedAt: number };
export function PracticeWorkspace({
  exercise,
  userId,
}: {
  exercise: PublicExercise;
  userId: number;
}) {
  const key = `ielts-practice-${userId}-${exercise.key}`;
  const [draft, setDraft] = useState<Draft>(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(key) || "null");
      // An unfinished attempt from hours ago would open already timed out: start fresh instead.
      const stale =
        stored?.startedAt > 0 &&
        Date.now() - stored.startedAt > (exercise.minutes * 60 + 3 * 3600) * 1000;
      if (
        stored &&
        !stale &&
        Array.isArray(stored.answers) &&
        Number.isFinite(stored.startedAt)
      )
        return stored;
    } catch {}
    return { answers: exercise.content.questions.map(() => ""), startedAt: 0 };
  });
  const [now, setNow] = useState(() => Date.now());
  const [pending, start] = useTransition();
  const [error, setError] = useState("");
  const router = useRouter();
  useEffect(() => {
    if (!draft.startedAt) return;
    const timer = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(timer);
  }, [draft.startedAt]);
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(draft));
    } catch {}
  }, [draft, key]);
  const elapsed = draft.startedAt
    ? Math.max(0, Math.floor((now - draft.startedAt) / 1000))
    : 0;
  const remaining = Math.max(0, exercise.minutes * 60 - elapsed);
  function submit() {
    start(async () => {
      try {
        const result = await submitExercise(
          exercise.key,
          draft.answers,
          Math.min(elapsed, 10800),
        );
        if (result.error) {
          setError(result.error);
          return;
        }
        try {
          localStorage.removeItem(key);
        } catch {}
        router.push(`/practice/results/${result.id}`);
      } catch {
        setError("Could not submit. Your answers are still here; try again.");
      }
    });
  }
  return (
    <div className="space-y-4">
      <div className="sticky top-(--sticky-top) z-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-background p-3">
        <span className="font-mono text-xl">{formatClock(remaining)}</span>
        {!draft.startedAt ? (
          <Button
            onClick={() => {
              const time = Date.now();
              setNow(time);
              setDraft({ ...draft, startedAt: time });
            }}
          >
            Start timed practice
          </Button>
        ) : (
          <Button disabled={pending} onClick={submit}>
            {pending ? "Saving…" : "Finish and review"}
          </Button>
        )}
      </div>
      {draft.startedAt > 0 && remaining === 0 && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-warning/10 p-3 text-sm"
        >
          <span>Time is up. Answers are locked; submit to review them, or start again.</span>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              setDraft({ answers: exercise.content.questions.map(() => ""), startedAt: 0 })
            }
          >
            Start again
          </Button>
        </div>
      )}
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-xl border bg-card p-5 lg:sticky lg:top-20 lg:self-start lg:max-h-[calc(100dvh-6.5rem)] lg:overflow-y-auto">
          <PracticeMaterial exercise={exercise} />
        </section>
        <section className="space-y-5 rounded-xl border bg-card p-5 lg:self-start">
          {exercise.content.questions.map((q, i) => (
            <div key={i}>
              <label className="block text-sm font-medium whitespace-pre-line" htmlFor={`q-${i}`}>
                {i + 1}. {q.question}
              </label>
              <input
                id={`q-${i}`}
                maxLength={500}
                value={draft.answers[i] || ""}
                disabled={!draft.startedAt || remaining === 0 || pending}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    answers: draft.answers.map((a, j) =>
                      j === i ? e.target.value : a,
                    ),
                  })
                }
                className="mt-2 w-full rounded-lg border bg-background p-2"
              />
            </div>
          ))}
        </section>
      </div>
      <FormError message={error} />
    </div>
  );
}
