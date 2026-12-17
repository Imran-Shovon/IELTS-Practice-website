"use client";

import { useActionState } from "react";
import { addStudySession } from "@/app/actions/study-log";
import { SKILLS } from "@/db/schema";
import { SKILL_LABELS } from "@/lib/skills";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FieldError, NativeSelect } from "@/components/form";

const MATERIAL_SUGGESTIONS = [
  "Cambridge IELTS 19",
  "Cambridge IELTS 18",
  "Cambridge IELTS 17",
  "Cambridge IELTS 16",
  "IELTS official sample test",
  "British Council practice",
  "IDP practice",
  "YouTube lesson",
  "Vocabulary list",
];

const QUICK_MINUTES = [15, 30, 45, 60, 90];

export function StudyForm({ today }: { today: string }) {
  const [state, action, pending] = useActionState(addStudySession, undefined);
  const fe = state?.fieldErrors;

  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="date">Date</Label>
        <Input id="date" name="date" type="date" defaultValue={today} max={today} required />
        <FieldError errors={fe?.date} />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="skill">Skill</Label>
        <NativeSelect id="skill" name="skill" defaultValue="reading" required>
          {SKILLS.map((s) => (
            <option key={s} value={s}>
              {SKILL_LABELS[s]}
            </option>
          ))}
        </NativeSelect>
        <FieldError errors={fe?.skill} />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="minutes">Minutes</Label>
        <Input
          id="minutes"
          name="minutes"
          type="number"
          inputMode="numeric"
          min={1}
          max={720}
          placeholder="e.g. 45"
          required
          list="quick-minutes"
        />
        <datalist id="quick-minutes">
          {QUICK_MINUTES.map((m) => (
            <option key={m} value={m} />
          ))}
        </datalist>
        <FieldError errors={fe?.minutes} />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="material">Material (optional)</Label>
        <Input
          id="material"
          name="material"
          placeholder="e.g. Cambridge 18 Test 2"
          list="material-suggestions"
          maxLength={500}
        />
        <datalist id="material-suggestions">
          {MATERIAL_SUGGESTIONS.map((m) => (
            <option key={m} value={m} />
          ))}
        </datalist>
      </div>

      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <Label htmlFor="notes">Notes (optional)</Label>
        <Input
          id="notes"
          name="notes"
          placeholder="What did you learn? What was hard?"
          maxLength={500}
        />
      </div>

      <div className="flex items-center gap-3 sm:col-span-2">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : "Add session"}
        </Button>
        {state?.ok && !pending && (
          <span role="status" className="text-sm text-muted-foreground">
            Added ✓
          </span>
        )}
      </div>
    </form>
  );
}
