"use client";

import { useActionState } from "react";
import { startExam, beginExamSection } from "@/app/actions/exam";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/form";

export function ExamForm({ mockId }: { mockId: number }) {
  const [state, action, pending] = useActionState(startExam, undefined);
  return (
    <form action={action}>
      <input type="hidden" name="mockId" value={mockId} />
      <FormError message={state?.error} />
      <Button type="submit" className="mt-4 w-full" disabled={pending}
        aria-label={`Start Mock Test ${mockId}`}>
        {pending ? "Starting…" : "Start mock test"}
      </Button>
    </form>
  );
}

export function SectionForm({ id, stage, title, disabled }: {
  id: number; stage: number; title: string; disabled: boolean;
}) {
  const [state, action, pending] = useActionState(beginExamSection.bind(null, id, stage), undefined);
  return (
    <form action={action}>
      <FormError message={state?.error} />
      <Button type="submit" className="mt-4 w-full" disabled={pending || disabled}>
        {pending ? "Starting…" : `Start ${title}`}
      </Button>
    </form>
  );
}
