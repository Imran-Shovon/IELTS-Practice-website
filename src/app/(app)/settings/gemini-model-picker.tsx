"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { BadgeDollarSign, Loader2, RefreshCw } from "lucide-react";
import {
  GEMINI_PRICING_URL,
  geminiTier,
  type GeminiTier,
} from "@/lib/gemini-pricing";
import {
  listGeminiModels,
  type GeminiModelOption,
} from "@/app/actions/ai-settings";
import { NativeSelect } from "@/components/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const OTHER = "__other__";

/**
 * Picks the Gemini model. The list comes from Google using the user's own key,
 * so it only offers models that key can use. "Default" sends an empty value.
 */
export function GeminiModelPicker({
  savedModel,
  defaultModel,
  typedKey,
}: {
  savedModel: string | null;
  defaultModel: string;
  /** The key currently typed in the form (empty = use the saved key). */
  typedKey: string;
}) {
  const [open, setOpen] = useState(!!savedModel);
  const [models, setModels] = useState<GeminiModelOption[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [value, setValue] = useState(savedModel ?? "");
  const [other, setOther] = useState(false);
  const [loading, startLoading] = useTransition();

  function load() {
    startLoading(async () => {
      const res = await listGeminiModels(typedKey);
      if ("error" in res) {
        setError(res.error);
        setModels(null);
      } else {
        setError(null);
        setModels(res.models);
      }
    });
  }

  // Load the list the first time the section opens (on mount if it starts open:
  // the browser's toggle event for an initially open <details> fires before React listens).
  const requested = useRef(false);
  useEffect(() => {
    if (open && !requested.current) {
      requested.current = true;
      load();
    }
    // load reads the latest typed key when it runs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Keep the saved (or typed-in) model selectable even if Google's list doesn't include it.
  const options = [...(models ?? [])];
  if (value && !options.some((m) => m.id === value))
    options.unshift({
      id: value,
      label: `${value} (saved)`,
      tier: geminiTier(value),
    });
  const known = options.filter((m) => m.id !== defaultModel);
  const selectedTier = other ? null : geminiTier(value || defaultModel);
  const tag = (t: GeminiTier) =>
    t === "paid" ? " · Paid" : t === "free" ? " · Free tier" : "";

  return (
    <details
      className="text-sm"
      open={open}
      onToggle={(e) => {
        setOpen(e.currentTarget.open);
      }}
    >
      <summary className="cursor-pointer text-muted-foreground select-none hover:text-foreground">
        Advanced: model
      </summary>
      <div className="mt-2 flex flex-col gap-1.5">
        <Label htmlFor="model">Gemini model</Label>
        <div className="flex max-w-xl flex-wrap items-center gap-2">
          <NativeSelect
            id="model"
            name={other ? undefined : "model"}
            value={other ? OTHER : value}
            onChange={(e) => {
              if (e.target.value === OTHER) {
                setOther(true);
              } else {
                setOther(false);
                setValue(e.target.value);
              }
            }}
            className="min-w-0 flex-1"
          >
            <option value="">
              Default: {defaultModel}
              {tag(geminiTier(defaultModel))} (recommended)
            </option>
            {known.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
                {tag(m.tier)}
              </option>
            ))}
            <option value={OTHER}>Other (type a name)…</option>
          </NativeSelect>
          <button
            type="button"
            onClick={load}
            disabled={loading}
            title="Reload the list from Google"
            aria-label="Reload the model list"
            className="grid size-9 shrink-0 place-items-center rounded-lg border text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <RefreshCw className="size-4" />
            )}
          </button>
        </div>
        {other && (
          <Input
            name="model"
            aria-label="Model name"
            autoFocus
            defaultValue={value}
            placeholder="e.g. gemini-3.8-flash"
            className="max-w-xs font-mono"
          />
        )}
        {selectedTier === "paid" && (
          <p
            role="note"
            className="flex items-start gap-1.5 rounded-lg bg-warning/10 px-3 py-2 text-xs text-warning"
          >
            <BadgeDollarSign className="mt-px size-3.5 shrink-0" aria-hidden />
            <span>
              Paid model: Google&apos;s free tier doesn&apos;t cover it, so each
              evaluation is billed to your Google Cloud account.
            </span>
          </p>
        )}
        {!other && value && selectedTier === null && (
          <p className="text-xs text-muted-foreground">
            Not on Google&apos;s pricing list yet, so it may be paid.{" "}
            <a
              href={GEMINI_PRICING_URL}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-primary hover:underline"
            >
              Check Gemini pricing
            </a>
            .
          </p>
        )}
        <p className="text-xs text-muted-foreground">
          {loading
            ? "Loading the models your key can use…"
            : error
              ? error
              : models
                ? `${known.length} model${known.length === 1 ? "" : "s"} available to your key. Keep the default unless feedback stops working or you want a different model.`
                : "Keep the default unless feedback stops working or you want a different model."}
        </p>
      </div>
    </details>
  );
}
