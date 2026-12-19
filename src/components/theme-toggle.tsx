"use client";

import { useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { getServerTheme, getTheme, setTheme, subscribeTheme, type Theme } from "@/lib/theme";

const OPTIONS: { value: Theme; label: string; icon: typeof Sun }[] = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

/** Segmented light / dark / system switch (the initial theme is set by a script in <head>). */
export function ThemeToggle({ className, showLabels = false }: { className?: string; showLabels?: boolean }) {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, getServerTheme);
  return (
    <div
      role="radiogroup"
      aria-label="Colour theme"
      className={cn("inline-flex shrink-0 rounded-xl border bg-muted p-1", className)}
      onKeyDown={(event) => {
        const offset = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
        if (!offset && event.key !== "Home" && event.key !== "End") return;
        event.preventDefault();
        const index = event.key === "Home" ? 0 : event.key === "End" ? OPTIONS.length - 1 : (OPTIONS.findIndex((option) => option.value === theme) + offset + OPTIONS.length) % OPTIONS.length;
        setTheme(OPTIONS[index].value);
        event.currentTarget.querySelectorAll<HTMLButtonElement>("button")[index]?.focus();
      }}
    >
      {OPTIONS.map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          type="button"
          role="radio"
          aria-checked={theme === value}
          tabIndex={theme === value ? 0 : -1}
          title={label}
          onClick={() => setTheme(value)}
          className={cn(
            "flex min-h-9 min-w-9 items-center justify-center gap-2 rounded-lg text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50",
            showLabels && "px-3 text-sm",
            theme === value && "bg-card text-foreground shadow-xs",
          )}
        >
          <Icon aria-hidden="true" className="size-4" />
          <span className={showLabels ? undefined : "sr-only"}>{label}</span>
        </button>
      ))}
    </div>
  );
}
