"use client";
import { useActionState } from "react";
import { createExercise } from "@/app/actions/practice";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { FieldError, FormError, NativeSelect } from "@/components/form";
export function ExerciseForm() {
  const [state, action, pending] = useActionState(createExercise, undefined);
  return (
    <form action={action} className="space-y-4 rounded-xl border bg-card p-5">
      <Label htmlFor="title">Title</Label>
      <Input id="title" name="title" required maxLength={150} />
      <FieldError errors={state?.fieldErrors?.title} />
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <Label htmlFor="skill">Skill</Label>
          <NativeSelect id="skill" name="skill">
            <option value="reading">Reading</option>
            <option value="listening">Listening</option>
          </NativeSelect>
        </div>
        <div>
          <Label htmlFor="testType">Test type</Label>
          <NativeSelect id="testType" name="testType">
            <option value="academic">Academic</option>
            <option value="general">General Training</option>
          </NativeSelect>
        </div>
        <div>
          <Label htmlFor="minutes">Time limit (minutes)</Label>
          <Input
            id="minutes"
            name="minutes"
            type="number"
            min={1}
            max={90}
            defaultValue={20}
            required
          />
        </div>
      </div>
      <Label htmlFor="passage">Passage or Listening instructions</Label>
      <textarea
        id="passage"
        name="passage"
        required
        minLength={10}
        maxLength={50000}
        rows={10}
        className="w-full rounded-lg border bg-background p-3"
      />
      <FieldError errors={state?.fieldErrors?.passage} />
      <Label htmlFor="audioUrl">
        Direct HTTPS audio URL (Listening, optional)
      </Label>
      <Input
        id="audioUrl"
        name="audioUrl"
        type="url"
        placeholder="https://…/recording.mp3"
      />
      <p className="text-xs text-muted-foreground">
        You can also choose a local audio file during practice. Local files stay
        on your device.
      </p>
      <FieldError errors={state?.fieldErrors?.audioUrl} />
      <Label htmlFor="questions">Questions and answer key</Label>
      <p className="text-sm text-muted-foreground">
        One question per line: question | accepted answer / alternative |
        explanation | question type. Add 40 questions for a full mock section.
        Do not use | inside a question.
      </p>
      <textarea
        id="questions"
        name="questions"
        required
        maxLength={40000}
        rows={8}
        placeholder="The library closes at ___ | 7 / seven | The speaker corrects six to seven. | Note completion"
        className="w-full rounded-lg border bg-background p-3"
      />
      <FieldError errors={state?.fieldErrors?.questions} />
      <FormError message={state?.error} />
      <Button type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save material"}
      </Button>
    </form>
  );
}
