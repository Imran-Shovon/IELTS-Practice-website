"use client";
import { useActionState } from "react";
import { generatePlan } from "@/app/actions/plan";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormError } from "@/components/form";
export function PlanForm({
  days,
  dailyGoal,
}: {
  days: { date: string; label: string }[];
  dailyGoal: number;
}) {
  const [state, action, pending] = useActionState(generatePlan, undefined);
  return (
    <form action={action} className="space-y-4 rounded-xl border bg-card p-5">
      <h2 className="font-semibold">Your available time</h2>
      <p className="text-sm text-muted-foreground">
        Set 0 for rest days. Generating replaces unfinished tasks for these
        dates and keeps completed tasks, subtracting their time from the budget.
      </p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {days.map((day, i) => (
          <label key={day.date} className="text-sm">
            {day.label}
            <Input
              name={`day${i}`}
              type="number"
              min={0}
              max={720}
              step={5}
              defaultValue={dailyGoal}
              required
              aria-label={`${day.label} available minutes`}
            />
          </label>
        ))}
      </div>
      <FormError message={state?.error} />
      <Button type="submit" disabled={pending}>
        {pending ? "Planning…" : "Generate next 7 days"}
      </Button>
      {state?.ok && (
        <p role="status" className="text-sm text-success">
          Your plan is ready below.
        </p>
      )}
    </form>
  );
}
