"use client";
import Link from "next/link";
import { useActionState } from "react";
import { startExam } from "@/app/actions/exam";
import { WRITING_TASK2 } from "@/lib/prompts";
import { GENERAL_TASK1, VISUAL_TASKS } from "@/lib/writing-tasks";
import { Button } from "@/components/ui/button";
import { NativeSelect, FormError } from "@/components/form";
export function ExamForm({
  sets,
  testType,
}: {
  sets: { key: string; title: string; skill: string }[];
  testType: "academic" | "general";
}) {
  const [state, action, pending] = useActionState(startExam, undefined);
  const ready =
    sets.some((s) => s.skill === "listening") &&
    sets.some((s) => s.skill === "reading");
  return (
    <form action={action} className="space-y-4 rounded-xl border bg-card p-5">
      {!ready && (
        <p className="text-sm">
          To begin,{" "}
          <Link href="/practice/new" className="text-primary underline">
            add a 40-question set
          </Link>{" "}
          for Listening and another for Reading, including their answer keys.
        </p>
      )}
      {["listening", "reading"].map((skill) => (
        <label key={skill} className="block text-sm font-medium">
          {skill === "listening" ? "Listening material" : "Reading material"}
          <NativeSelect name={`${skill}Key`} required defaultValue="">
            <option value="" disabled>
              Choose a full section
            </option>
            {sets
              .filter((s) => s.skill === skill)
              .map((s) => (
                <option key={s.key} value={s.key}>
                  {s.title}
                </option>
              ))}
          </NativeSelect>
        </label>
      ))}
      <label className="block text-sm font-medium">
        Writing Task 1 question
        <textarea
          name="task1Prompt"
          rows={5}
          defaultValue={
            testType === "general" ? GENERAL_TASK1[0] : VISUAL_TASKS[0].prompt
          }
          required
          maxLength={5000}
          className="mt-2 w-full rounded-lg border bg-background p-3"
        />
      </label>
      <label className="block text-sm font-medium">
        Writing Task 2 question
        <textarea
          name="task2Prompt"
          rows={4}
          defaultValue={WRITING_TASK2[0]}
          required
          maxLength={5000}
          className="mt-2 w-full rounded-lg border bg-background p-3"
        />
      </label>
      <FormError message={state?.error} />
      <Button type="submit" disabled={!ready || pending}>
        {pending ? "Starting…" : "Start mock exam"}
      </Button>
    </form>
  );
}
