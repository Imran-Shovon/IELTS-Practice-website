"use client";

import { useActionState } from "react";
import { Shuffle, Sparkles } from "lucide-react";
import { generateDrill, startNextDrill } from "@/app/actions/practice";
import { Button } from "@/components/ui/button";

export function DrillButtons({
  skill,
  aiOn,
  allDone,
}: {
  skill: "reading" | "listening";
  aiOn: boolean;
  allDone: boolean;
}) {
  const [state, generate, generating] = useActionState(generateDrill, undefined);
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-2">
        <form action={startNextDrill.bind(null, skill)}>
          <Button type="submit" variant={aiOn && allDone ? "outline" : "default"}>
            <Shuffle /> {allDone ? "Redo an old set" : "Next new set"}
          </Button>
        </form>
        <form action={generate}>
          <input type="hidden" name="skill" value={skill} />
          <Button
            type="submit"
            variant={aiOn && allDone ? "default" : "outline"}
            disabled={generating}
            title={aiOn ? undefined : "Add a free Gemini key in Settings first"}
          >
            <Sparkles /> {generating ? "Writing a new set… (about 30 s)" : "New topic with AI"}
          </Button>
        </form>
      </div>
      {state?.error && (
        <p role="alert" className="text-sm text-destructive">
          {state.error}
        </p>
      )}
    </div>
  );
}
