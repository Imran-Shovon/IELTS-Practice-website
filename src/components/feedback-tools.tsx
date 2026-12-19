"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { saveFeedbackMistake } from "@/app/actions/mistakes";
import { addWord } from "@/app/actions/vocabulary";
import { saveAttemptMistake } from "@/app/actions/practice";
import { Button } from "./ui/button";
export function SaveAttemptMistake({
  attemptId,
  index,
}: {
  attemptId: number;
  index: number;
}) {
  const [message, setMessage] = useState("");
  const [pending, start] = useTransition();
  return (
    <div>
      <Button
        size="sm"
        variant="outline"
        disabled={pending || message === "Saved for review"}
        onClick={() =>
          start(async () => {
            try {
              const result = await saveAttemptMistake(attemptId, index);
              setMessage(result.error || "Saved for review");
            } catch {
              setMessage("Could not save. Try again.");
            }
          })
        }
      >
        {pending ? "Saving…" : "Save to mistake review"}
      </Button>
      <span role="status" className="ml-3 text-xs text-muted-foreground">
        {message}
      </span>
    </div>
  );
}
export function CorrectionTools({
  skill,
  original,
  corrected,
  explanation,
}: {
  skill: "writing" | "speaking";
  original: string;
  corrected: string;
  explanation: string;
}) {
  const [message, setMessage] = useState("");
  const [pending, start] = useTransition();
  const router = useRouter();
  function save(practise: boolean) {
    start(async () => {
      try {
        const result = await saveFeedbackMistake({
          skill,
          original,
          corrected,
          explanation,
        });
        setMessage(result.error || "Saved to mistake review");
        if (!result.error && practise) router.push("/mistakes/review");
      } catch {
        setMessage("Could not save. Try again.");
      }
    });
  }
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2">
      <Button
        type="button"
        size="sm"
        variant="outline"
        disabled={pending}
        onClick={() => save(false)}
      >
        Save as mistake
      </Button>
      <Button
        type="button"
        size="sm"
        variant="ghost"
        disabled={pending}
        onClick={() => save(true)}
      >
        Practise correction
      </Button>
      <span role="status" className="text-xs text-muted-foreground">
        {message}
      </span>
    </div>
  );
}
export function SavePhrase({ phrase }: { phrase: string }) {
  const [open, setOpen] = useState(false);
  const [meaning, setMeaning] = useState("");
  const [message, setMessage] = useState("");
  const [pending, start] = useTransition();
  return (
    <div className="mt-2">
      {open ? (
        <div className="flex flex-wrap gap-2">
          <input
            aria-label={`Meaning of ${phrase}`}
            maxLength={500}
            value={meaning}
            onChange={(e) => setMeaning(e.target.value)}
            placeholder="Meaning or usage note"
            className="min-w-0 flex-1 rounded-lg border bg-background p-2 text-sm"
          />
          <Button
            type="button"
            size="sm"
            disabled={pending || !meaning.trim()}
            onClick={() =>
              start(async () => {
                try {
                  const data = new FormData();
                  data.set("word", phrase);
                  data.set("meaning", meaning);
                  data.set("example", "");
                  data.set("topic", "feedback");
                  const result = await addWord(undefined, data);
                  setMessage(
                    result?.error ||
                      (result?.fieldErrors
                        ? "Phrase must be under 100 characters."
                        : "Added to vocabulary"),
                  );
                  if (result?.ok) setOpen(false);
                } catch {
                  setMessage("Could not save. Try again.");
                }
              })
            }
          >
            Save phrase
          </Button>
        </div>
      ) : (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => setOpen(true)}
        >
          Add to vocabulary
        </Button>
      )}
      <span role="status" className="block text-xs text-muted-foreground">
        {message}
      </span>
    </div>
  );
}
