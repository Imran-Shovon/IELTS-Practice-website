"use client";

import { useActionState } from "react";
import { addWord } from "@/app/actions/vocabulary";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FieldError, FormError } from "@/components/form";

export function WordForm({ topics }: { topics: string[] }) {
  const [state, action, pending] = useActionState(addWord, undefined);
  const fe = state?.fieldErrors;

  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="word">Word or phrase</Label>
        <Input id="word" name="word" placeholder="e.g. mitigate" required maxLength={100} autoComplete="off" />
        <FieldError errors={fe?.word} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="topic">Topic (optional)</Label>
        <Input id="topic" name="topic" placeholder="e.g. environment" list="topics" maxLength={50} />
        <datalist id="topics">
          {topics.map((t) => (
            <option key={t} value={t} />
          ))}
        </datalist>
      </div>
      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <Label htmlFor="meaning">Meaning</Label>
        <Input id="meaning" name="meaning" placeholder="to make something less harmful or serious" required maxLength={500} />
        <FieldError errors={fe?.meaning} />
      </div>
      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <Label htmlFor="example">Example sentence (optional)</Label>
        <Input
          id="example"
          name="example"
          placeholder="Governments must act to mitigate the effects of climate change."
          maxLength={500}
        />
      </div>
      <FormError message={state?.error} />
      <div className="flex items-center gap-3 sm:col-span-2">
        <Button type="submit" disabled={pending}>
          {pending ? "Adding…" : "Add word"}
        </Button>
        {state?.ok && !pending && (
          <span role="status" className="text-sm text-muted-foreground">
            Added ✓ — it&apos;s due for review today
          </span>
        )}
      </div>
    </form>
  );
}
