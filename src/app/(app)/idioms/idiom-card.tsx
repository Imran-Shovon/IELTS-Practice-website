"use client";

import { useState, useTransition } from "react";
import { Check, Plus } from "lucide-react";
import { setIdiomFlashcard } from "@/app/actions/idioms";
import { SpeakButton } from "@/app/(app)/grammar/[slug]/grammar-practice";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type PublicIdiom = {
  key: string;
  phrase: string;
  meaning: string;
  bn: string;
  example: string;
  use: "speaking" | "both";
  tip?: string;
  theme?: string;
};

/** The example sentence with the idiom in bold. */
export function Highlighted({ text, phrase }: { text: string; phrase: string }) {
  const at = text.toLowerCase().indexOf(phrase.toLowerCase());
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <strong className="font-semibold text-foreground">{text.slice(at, at + phrase.length)}</strong>
      {text.slice(at + phrase.length)}
    </>
  );
}

export function UseBadge({ use }: { use: PublicIdiom["use"] }) {
  return use === "both" ? (
    <Badge variant="secondary" title="Neutral enough for an essay or formal letter">
      Safe in Writing
    </Badge>
  ) : (
    <Badge variant="outline" title="Informal: great in Speaking, avoid in essays">
      Speaking only
    </Badge>
  );
}

export function FlashcardButton({ idiomKey, initial }: { idiomKey: string; initial: boolean }) {
  const [added, setAdded] = useState(initial);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  return (
    <span className="inline-flex flex-col items-end gap-1">
      <Button
        type="button"
        size="sm"
        variant={added ? "secondary" : "outline"}
        aria-pressed={added}
        disabled={pending}
        onClick={() =>
          start(async () => {
            const want = !added;
            setAdded(want);
            setError("");
            const r = await setIdiomFlashcard(idiomKey, want);
            if ("error" in r) {
              setAdded(!want);
              setError(r.error);
            }
          })
        }
      >
        {added ? <Check /> : <Plus />}
        {added ? "In flashcards" : "Add to flashcards"}
      </Button>
      {error && <span className="text-xs text-destructive">{error}</span>}
    </span>
  );
}

export function IdiomCard({ idiom, inFlashcards }: { idiom: PublicIdiom; inFlashcards: boolean }) {
  return (
    <article className="flex h-full flex-col gap-2 rounded-xl border bg-card p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h2 className="text-base font-semibold">{idiom.phrase}</h2>
          <div className="mt-1 flex flex-wrap gap-1.5">
            <UseBadge use={idiom.use} />
            {idiom.theme && <Badge variant="ghost" className="px-0 text-muted-foreground">{idiom.theme}</Badge>}
          </div>
        </div>
        <SpeakButton text={idiom.example} />
      </div>
      <p className="text-sm">{idiom.meaning}</p>
      <p lang="bn" className="text-sm text-muted-foreground">
        {idiom.bn}
      </p>
      <p className="rounded-lg bg-muted/60 p-2.5 text-sm text-muted-foreground italic">
        <Highlighted text={idiom.example} phrase={idiom.phrase} />
      </p>
      {idiom.tip && <p className={cn("text-xs text-muted-foreground")}>Tip: {idiom.tip}</p>}
      <div className="mt-auto flex justify-end pt-1">
        <FlashcardButton idiomKey={idiom.key} initial={inFlashcards} />
      </div>
    </article>
  );
}
