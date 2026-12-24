"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { Check, Monitor, Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { getServerTheme, getTheme, setTheme, subscribeTheme, type Theme } from "@/lib/theme";

const OPTIONS: { value: Theme; label: string; icon: typeof Sun }[] = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

/**
 * Colour theme picker (the initial theme is set by a script in <head>).
 * Default: one icon button that opens a small menu. `showLabels`: a labelled
 * segmented control, for the Settings page.
 */
export function ThemeToggle({
  className,
  showLabels = false,
  side = "bottom",
  align = "end",
}: {
  className?: string;
  showLabels?: boolean;
  /** Where the menu opens, relative to the button. */
  side?: "top" | "bottom";
  align?: "start" | "end";
}) {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, getServerTheme);
  if (showLabels) return <ThemeSegments theme={theme} className={className} />;
  return <ThemeMenu theme={theme} className={className} side={side} align={align} />;
}

function ThemeMenu({
  theme,
  className,
  side,
  align,
}: {
  theme: Theme;
  className?: string;
  side: "top" | "bottom";
  align: "start" | "end";
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const current = OPTIONS.find((o) => o.value === theme) ?? OPTIONS[2];
  const Icon = current.icon;

  useEffect(() => {
    if (!open) return;
    const items = () => [...(root.current?.querySelectorAll<HTMLButtonElement>("[role=menuitemradio]") ?? [])];
    items()[Math.max(0, OPTIONS.findIndex((o) => o.value === theme))]?.focus();
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
    // Focus the current item only when the menu opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function choose(value: Theme) {
    setTheme(value);
    setOpen(false);
    button.current?.focus();
  }

  return (
    <div ref={root} className={cn("relative inline-flex shrink-0", className)}>
      <button
        ref={button}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-label={`Colour theme: ${current.label}`}
        title={`Theme: ${current.label}`}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            setOpen(true);
          }
        }}
        className={cn(
          "grid size-10 place-items-center rounded-xl border bg-card text-muted-foreground shadow-xs transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50",
          open && "bg-muted text-foreground",
        )}
      >
        <Icon aria-hidden="true" className="size-4" />
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label="Colour theme"
          onKeyDown={(e) => {
            const items = [...e.currentTarget.querySelectorAll<HTMLButtonElement>("[role=menuitemradio]")];
            const at = items.indexOf(document.activeElement as HTMLButtonElement);
            const next =
              e.key === "ArrowDown" ? (at + 1) % items.length
              : e.key === "ArrowUp" ? (at - 1 + items.length) % items.length
              : e.key === "Home" ? 0
              : e.key === "End" ? items.length - 1
              : -1;
            if (next >= 0) {
              e.preventDefault();
              items[next]?.focus();
            } else if (e.key === "Tab") setOpen(false);
          }}
          className={cn(
            "absolute z-50 min-w-36 rounded-xl border bg-popover p-1 text-popover-foreground shadow-lg",
            side === "bottom" ? "top-full mt-2" : "bottom-full mb-2",
            align === "end" ? "right-0" : "left-0",
          )}
        >
          {OPTIONS.map(({ value, label, icon: ItemIcon }) => {
            const active = theme === value;
            return (
              <button
                key={value}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                tabIndex={-1}
                onClick={() => choose(value)}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm outline-none hover:bg-muted focus-visible:bg-muted",
                  active && "font-medium",
                )}
              >
                <ItemIcon aria-hidden="true" className="size-4 text-muted-foreground" />
                <span className="flex-1">{label}</span>
                {active && <Check aria-hidden="true" className="size-4 text-primary" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function ThemeSegments({ theme, className }: { theme: Theme; className?: string }) {
  return (
    <div
      role="radiogroup"
      aria-label="Colour theme"
      className={cn("inline-flex shrink-0 rounded-xl border bg-muted p-1", className)}
      onKeyDown={(event) => {
        const offset =
          event.key === "ArrowRight" || event.key === "ArrowDown" ? 1
          : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1
          : 0;
        if (!offset && event.key !== "Home" && event.key !== "End") return;
        event.preventDefault();
        const index =
          event.key === "Home" ? 0
          : event.key === "End" ? OPTIONS.length - 1
          : (OPTIONS.findIndex((option) => option.value === theme) + offset + OPTIONS.length) % OPTIONS.length;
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
          onClick={() => setTheme(value)}
          className={cn(
            "flex min-h-9 items-center justify-center gap-2 rounded-lg px-3 text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50",
            theme === value && "bg-card text-foreground shadow-xs",
          )}
        >
          <Icon aria-hidden="true" className="size-4" />
          {label}
        </button>
      ))}
    </div>
  );
}
