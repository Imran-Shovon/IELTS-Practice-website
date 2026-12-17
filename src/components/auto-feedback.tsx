"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Requests AI feedback once when shown (auto), or on click after an error.
 * The server action is idempotent: it returns early if feedback already exists.
 */
export function AutoFeedback({
  action,
  what,
}: {
  action: () => Promise<{ ok: true } | { error: string }>;
  what: string;
}) {
  const router = useRouter();
  const started = useRef(false);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const run = () => {
    setError(null);
    startTransition(async () => {
      const res = await action();
      if ("error" in res) setError(res.error);
      else router.refresh();
    });
  };

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="rounded-xl border border-dashed p-6 text-center">
      {pending ? (
        <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground" role="status">
          <Loader2 className="size-4 animate-spin" />
          An examiner AI is reading your {what}… this usually takes 20–60 seconds.
        </p>
      ) : error ? (
        <div className="flex flex-col items-center gap-3">
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
          <Button onClick={run} variant="outline">
            <Sparkles />
            Try again
          </Button>
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">Loading feedback…</p>
      )}
    </div>
  );
}
