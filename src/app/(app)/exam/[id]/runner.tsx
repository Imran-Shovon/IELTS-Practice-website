"use client";
import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { advanceExam } from "@/app/actions/exam";
import { EXAM_PHASES } from "@/lib/exam";
import { formatClock } from "@/lib/dates";
import { countWords } from "@/lib/skills";
import type { PublicExercise } from "@/lib/practice";
import { PracticeMaterial } from "@/components/practice-material";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/form";
import { VISUAL_TASKS } from "@/lib/writing-tasks";
import { TaskVisual } from "@/components/task-visual";
type Draft = { answers: string[]; task1: string; task2: string };
export function ExamRunner({
  id,
  userId,
  stage,
  phaseStartedAt,
  exercise,
  task1Prompt,
  task2Prompt,
  selectableSections = false,
}: {
  id: number;
  userId: number;
  stage: number;
  phaseStartedAt: number;
  exercise: PublicExercise | null;
  task1Prompt: string;
  task2Prompt: string;
  selectableSections?: boolean;
}) {
  const key = `ielts-exam-${userId}-${id}-${stage}`;
  const [draft, setDraft] = useState<Draft>(() => {
    try {
      const d = JSON.parse(localStorage.getItem(key) || "null");
      if (
        d &&
        Array.isArray(d.answers) &&
        typeof d.task1 === "string" &&
        typeof d.task2 === "string"
      )
        return d;
    } catch {}
    return {
      answers: Array.from({ length: 40 }, () => ""),
      task1: "",
      task2: "",
    };
  });
  const [now, setNow] = useState(() => Date.now());
  const [pending, start] = useTransition();
  const [error, setError] = useState("");
  const [confirm, setConfirm] = useState(false);
  const attempted = useRef(false);
  const router = useRouter();
  const remaining = Math.max(
    0,
    EXAM_PHASES[stage].seconds - Math.floor((now - phaseStartedAt) / 1000),
  );
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(draft));
    } catch {}
  }, [draft, key]);
  function submit() {
    start(async () => {
      try {
        const result = await advanceExam(id, stage, draft);
        if (result.error) {
          setError(result.error);
          return;
        }
        try {
          localStorage.removeItem(key);
        } catch {}
        router.refresh();
      } catch {
        setError(
          "Could not submit. Your answers are retained; retry when connected.",
        );
      }
    });
  }
  useEffect(() => {
    if (remaining === 0 && !attempted.current) {
      attempted.current = true;
      submit();
    } /* the first expiry submits the current saved draft */
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining]);
  return (
    <div className="space-y-5">
      <div className="sticky top-(--sticky-top) z-20 flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-background p-3 sm:p-4">
        <span className="font-semibold">
          {selectableSections ? EXAM_PHASES[stage].title : `${stage + 1}/3 · ${EXAM_PHASES[stage].title}`}
        </span>
        <span className="font-mono text-xl">{formatClock(remaining)}</span>
        <Button
          disabled={pending}
          onClick={() => (remaining === 0 ? submit() : setConfirm(true))}
        >
          {pending ? "Saving…" : "Finish section"}
        </Button>
      </div>
      {confirm && (
        <div className="rounded-xl border bg-card p-4">
          <p className="mb-3 text-sm">
            Finish this section now? You cannot return to change these answers.
          </p>
          <div className="flex gap-3">
            <Button disabled={pending} onClick={submit}>
              {selectableSections ? "Submit section" : "Submit and continue"}
            </Button>
            <Button variant="outline" onClick={() => setConfirm(false)}>
              Keep working
            </Button>
          </div>
        </div>
      )}
      <FormError message={error} />
      {exercise ? (
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-xl border bg-card p-5">
            <PracticeMaterial exercise={exercise} />
          </div>
          <div className="space-y-4 rounded-xl border bg-card p-5">
            {exercise.content.questions.map((q, i) => (
              <label key={i} className="block text-sm whitespace-pre-line">
                {i + 1}. {q.question}
                <input
                  value={draft.answers[i] || ""}
                  disabled={pending || remaining === 0}
                  maxLength={500}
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
              </label>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {(["task1", "task2"] as const).map((task, i) => (
            <section
              key={task}
              className="space-y-3 rounded-xl border bg-card p-5"
            >
              <h2 className="font-semibold">
                Task {i + 1} ·{" "}
                {i === 0
                  ? "150 words · about 20 min"
                  : "250 words · about 40 min"}
              </h2>
              <p className="text-sm whitespace-pre-wrap">
                {i === 0 ? task1Prompt : task2Prompt}
              </p>
              {i === 0 && <TaskVisual id={VISUAL_TASKS.find((t) => t.prompt === task1Prompt.replace(/\r\n?/g, "\n"))?.id} />}
              <textarea
                aria-label={`Task ${i + 1} essay`}
                value={draft[task]}
                disabled={pending || remaining === 0}
                maxLength={20000}
                rows={18}
                spellCheck={false}
                onChange={(e) => setDraft({ ...draft, [task]: e.target.value })}
                className="w-full rounded-lg border bg-background p-3 leading-relaxed"
              />
              <p className="text-sm text-muted-foreground">
                {countWords(draft[task])} words
              </p>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
