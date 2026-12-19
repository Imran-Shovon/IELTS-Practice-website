"use client";

import { useActionState, useState } from "react";
import { CheckCircle2, ExternalLink, KeyRound, Loader2, ShieldCheck } from "lucide-react";
import { removeAiKey, saveAiSettings } from "@/app/actions/ai-settings";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Provider = "gemini" | "anthropic";

const PROVIDERS: Record<Provider, { name: string; tag: string; note: string; keyUrl: string; keyLabel: string; placeholder: string }> = {
  gemini: {
    name: "Google Gemini",
    tag: "Free tier",
    note: "No card needed. Daily limits apply, and on the free tier Google may use your essays and transcripts to improve its products.",
    keyUrl: "https://aistudio.google.com/apikey",
    keyLabel: "Get a free key in Google AI Studio",
    placeholder: "Paste your Gemini API key",
  },
  anthropic: {
    name: "Anthropic Claude",
    tag: "Paid · most accurate",
    note: "Billed by Anthropic to your own account, about a few cents per evaluation. Set a spend limit in the Anthropic Console.",
    keyUrl: "https://console.anthropic.com/settings/keys",
    keyLabel: "Create a key in the Anthropic Console",
    placeholder: "sk-ant-…",
  },
};

export function AiSettingsForm({
  savedProvider,
  savedHint,
  savedModel,
  defaultGeminiModel,
}: {
  savedProvider: Provider | null;
  savedHint: string | null;
  savedModel: string | null;
  defaultGeminiModel: string;
}) {
  // Controlled so a rejected key stays in the field to fix (React resets uncontrolled forms after submit).
  const [keyText, setKeyText] = useState("");
  const [modelText, setModelText] = useState(savedModel ?? "");
  const [state, action, pending] = useActionState(async (prev: Awaited<ReturnType<typeof saveAiSettings>>, fd: FormData) => {
    const res = await saveAiSettings(prev, fd);
    if (res?.ok) setKeyText("");
    return res;
  }, undefined);
  const [provider, setProvider] = useState<Provider>(savedProvider ?? "gemini");
  const p = PROVIDERS[provider];
  const hasSavedKey = savedProvider === provider && !!savedHint;

  return (
    <div className="flex flex-col gap-4">
      <form action={action} className="flex flex-col gap-4">
        <fieldset className="grid gap-3 sm:grid-cols-2">
          <legend className="mb-2 text-sm font-medium">Provider</legend>
          {(Object.keys(PROVIDERS) as Provider[]).map((key) => (
            <label
              key={key}
              className={cn(
                "flex cursor-pointer flex-col gap-1 rounded-xl border p-3.5 transition-colors hover:bg-muted/50 has-focus-visible:ring-3 has-focus-visible:ring-ring/50",
                provider === key && "border-primary bg-accent/50 hover:bg-accent/50",
              )}
            >
              <span className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-sm font-medium">
                  <input
                    type="radio"
                    name="provider"
                    value={key}
                    checked={provider === key}
                    onChange={() => {
                      setProvider(key);
                      setKeyText("");
                    }}
                    className="size-4 accent-primary"
                  />
                  {PROVIDERS[key].name}
                </span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[0.7rem] font-medium",
                    key === "gemini" ? "bg-success/12 text-success" : "bg-muted text-muted-foreground",
                  )}
                >
                  {PROVIDERS[key].tag}
                </span>
              </span>
              {savedProvider === key && savedHint && (
                <span className="flex items-center gap-1 pl-6 text-xs text-success">
                  <CheckCircle2 className="size-3.5" /> Key saved (ends in {savedHint})
                </span>
              )}
            </label>
          ))}
        </fieldset>

        <p className="text-sm text-muted-foreground">{p.note}</p>

        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <Label htmlFor="apiKey">API key</Label>
            <a
              href={p.keyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
            >
              {p.keyLabel} <ExternalLink className="size-3" />
            </a>
          </div>
          <div className="relative">
            <KeyRound className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="apiKey"
              name="apiKey"
              type="password"
              autoComplete="off"
              value={keyText}
              onChange={(e) => setKeyText(e.target.value)}
              spellCheck={false}
              placeholder={hasSavedKey ? `Saved key ••••${savedHint} — paste a new one to replace it` : p.placeholder}
              className="h-10 pl-9 font-mono"
            />
          </div>
        </div>

        {provider === "gemini" && (
          <details className="group text-sm" open={!!savedModel}>
            <summary className="cursor-pointer text-muted-foreground select-none hover:text-foreground">Advanced: model</summary>
            <div className="mt-2 flex flex-col gap-1.5">
              <Label htmlFor="model">Gemini model</Label>
              <Input id="model" name="model" value={modelText} onChange={(e) => setModelText(e.target.value)} placeholder={defaultGeminiModel} className="max-w-xs font-mono" />
              <p className="text-xs text-muted-foreground">
                Leave empty for {defaultGeminiModel}. Change it if Google renames models or moves one off the free tier.
              </p>
            </div>
          </details>
        )}

        {state?.error && (
          <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {state.error}
          </p>
        )}
        {state?.ok && (
          <p role="status" className="flex items-center gap-2 rounded-lg bg-success/10 px-3 py-2 text-sm text-success">
            <CheckCircle2 className="size-4" /> {state.ok}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <Button type="submit" disabled={pending}>
            {pending && <Loader2 className="animate-spin" />}
            {pending ? "Checking key…" : hasSavedKey ? "Test & update" : "Test & save"}
          </Button>
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <ShieldCheck className="size-3.5" /> Encrypted on the server and never shown again. Checking uses no credits.
          </span>
        </div>
      </form>

      {savedHint && (
        <form action={removeAiKey} className="border-t pt-3">
          <Button type="submit" variant="ghost" size="sm" className="text-destructive hover:text-destructive">
            Remove saved key
          </Button>
        </form>
      )}
    </div>
  );
}
