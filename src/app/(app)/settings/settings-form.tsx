"use client";

import { useActionState } from "react";
import { updateSettings } from "@/app/actions/settings";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FieldError, NativeSelect } from "@/components/form";

type Props = {
  name: string;
  examDate: string | null;
  targetBand: number;
  testType: "academic" | "general";
  dailyGoalMinutes: number;
  dailyNewWords: number;
};

const BANDS = Array.from({ length: 11 }, (_, i) => 4 + i * 0.5); // 4.0 … 9.0

export function SettingsForm(props: Props) {
  const [state, action, pending] = useActionState(updateSettings, undefined);
  const fe = state?.fieldErrors;

  return (
    <form action={action} className="flex max-w-md flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="name">Name</Label>
        <Input id="name" name="name" defaultValue={props.name} required />
        <FieldError errors={fe?.name} />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="testType">Test type</Label>
        <NativeSelect id="testType" name="testType" defaultValue={props.testType}>
          <option value="academic">Academic</option>
          <option value="general">General Training</option>
        </NativeSelect>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="examDate">Exam date</Label>
          <Input
            id="examDate"
            name="examDate"
            type="date"
            defaultValue={props.examDate ?? ""}
          />
          <FieldError errors={fe?.examDate} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="targetBand">Target band</Label>
          <NativeSelect
            id="targetBand"
            name="targetBand"
            defaultValue={String(props.targetBand)}
          >
            {BANDS.map((b) => (
              <option key={b} value={b}>
                {b.toFixed(1)}
              </option>
            ))}
          </NativeSelect>
          <FieldError errors={fe?.targetBand} />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="dailyGoalMinutes">Daily study goal (minutes)</Label>
        <Input
          id="dailyGoalMinutes"
          name="dailyGoalMinutes"
          type="number"
          min={10}
          max={720}
          step={5}
          defaultValue={props.dailyGoalMinutes}
        />
        <FieldError errors={fe?.dailyGoalMinutes} />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="dailyNewWords">New words per day</Label>
        <NativeSelect id="dailyNewWords" name="dailyNewWords" defaultValue={String(props.dailyNewWords)}>
          {[10, 15, 20].map((n) => (
            <option key={n} value={n}>
              {n} words
            </option>
          ))}
        </NativeSelect>
        <p className="text-xs text-muted-foreground">Applies from tomorrow&apos;s set.</p>
        <FieldError errors={fe?.dailyNewWords} />
      </div>

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save settings"}
        </Button>
        {state?.ok && !pending && (
          <span role="status" className="text-sm text-muted-foreground">
            Saved ✓
          </span>
        )}
      </div>
    </form>
  );
}
