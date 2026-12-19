"use client";

import { useActionState, useState } from "react";
import { addMistake } from "@/app/actions/mistakes";
import { SKILLS, type Skill } from "@/db/schema";
import { MISTAKE_QUESTION_TYPES } from "@/lib/prompts";
import { SKILL_LABELS } from "@/lib/skills";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FieldError, NativeSelect } from "@/components/form";

export function MistakeForm({ today }: { today: string }) {
  const [state, action, pending] = useActionState(addMistake, undefined);
  const [skill, setSkill] = useState<Skill>("reading");
  const [type, setType] = useState(MISTAKE_QUESTION_TYPES.reading[0]);
  const fe = state?.fieldErrors;
  const types = MISTAKE_QUESTION_TYPES[skill];

  return (
    <form action={action} className="grid gap-4 sm:grid-cols-3">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="m-date">Date</Label>
        <Input
          id="m-date"
          name="date"
          type="date"
          defaultValue={today}
          max={today}
          required
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="m-skill">Skill</Label>
        <NativeSelect
          id="m-skill"
          name="skill"
          value={skill}
          onChange={(e) => {
            const s = e.target.value as Skill;
            setSkill(s);
            setType(MISTAKE_QUESTION_TYPES[s][0]);
          }}
        >
          {SKILLS.map((s) => (
            <option key={s} value={s}>
              {SKILL_LABELS[s]}
            </option>
          ))}
        </NativeSelect>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="m-type">Question type / area</Label>
        <NativeSelect
          id="m-type"
          name="questionType"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          {types.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
          <option value="__other">Other…</option>
        </NativeSelect>
        {type === "__other" && (
          <Input
            name="customType"
            placeholder="Type it"
            maxLength={80}
            required
            aria-label="Custom question type"
          />
        )}
        <FieldError errors={fe?.questionType} />
      </div>
      <div className="flex flex-col gap-1.5 sm:col-span-3">
        <Label htmlFor="m-desc">What went wrong, and the lesson</Label>
        <Input
          id="m-desc"
          name="description"
          placeholder={`e.g. Chose "False" when the text didn't mention it → should be "Not Given"`}
          required
          maxLength={1000}
        />
        <FieldError errors={fe?.description} />
      </div>
      <div className="flex flex-col gap-1.5 sm:col-span-3">
        <Label htmlFor="m-question">
          Original question or practice instruction (optional)
        </Label>
        <Input id="m-question" name="question" maxLength={3000} />
      </div>
      <div className="flex flex-col gap-1.5 sm:col-span-3">
        <Label htmlFor="m-yours">Your answer (optional)</Label>
        <Input id="m-yours" name="yourAnswer" maxLength={3000} />
      </div>
      <div className="flex flex-col gap-1.5 sm:col-span-3">
        <Label htmlFor="m-correct">Correct answer (optional)</Label>
        <Input id="m-correct" name="correctAnswer" maxLength={3000} />
      </div>
      <div className="flex items-center gap-3 sm:col-span-3">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : "Log mistake"}
        </Button>
        {state?.ok && !pending && (
          <span role="status" className="text-sm text-muted-foreground">
            Logged ✓
          </span>
        )}
      </div>
    </form>
  );
}
