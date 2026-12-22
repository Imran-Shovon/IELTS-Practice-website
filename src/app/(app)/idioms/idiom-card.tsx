"use client";

import { useState, useTransition } from "react";
import { Check, Lightbulb, Plus } from "lucide-react";
import { setIdiomFlashcard } from "@/app/actions/idioms";
import { SpeakButton } from "@/app/(app)/grammar/[slug]/grammar-practice";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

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
    <article className="flex h-full flex-col gap-3 rounded-2xl border bg-card p-4 sm:p-5">
      <header className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <h2 className="text-lg leading-snug font-semibold">{idiom.phrase}</h2>
        <UseBadge use={idiom.use} />
        {idiom.theme && <span className="text-xs text-muted-foreground">· {idiom.theme}</span>}
      </header>
      <div className="flex flex-col gap-1 text-sm">
        <p>{idiom.meaning}</p>
        <p lang="bn" className="text-muted-foreground">
          <span className="mr-1.5 rounded bg-muted px-1 py-0.5 text-[0.65rem] font-medium tracking-wide not-italic">
            BN
          </span>
          {idiom.bn}
        </p>
      </div>
      <blockquote className="border-l-2 border-primary/40 pl-3 text-sm text-muted-foreground">
        <Highlighted text={idiom.example} phrase={idiom.phrase} />
      </blockquote>
      {idiom.tip && (
        <p className="flex gap-1.5 text-xs text-muted-foreground">
          <Lightbulb className="mt-px size-3.5 shrink-0 text-amber-500" aria-hidden />
          {idiom.tip}
        </p>
      )}
      <footer className="mt-auto flex items-center justify-between gap-2 border-t pt-3">
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <SpeakButton text={idiom.example} /> Listen
        </span>
        <FlashcardButton idiomKey={idiom.key} initial={inFlashcards} />
      </footer>
    </article>
  );
}
