"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, KeyRound, LogOut, UserRound } from "lucide-react";
import { logout } from "@/app/actions/auth";
import { cn } from "@/lib/utils";
import { ChangePasswordDialog } from "@/components/change-password-dialog";

const ITEM =
  "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm outline-none transition-colors hover:bg-muted focus-visible:bg-muted";

/** Avatar button at the top right that opens Profile settings, Change password and Log out. */
export function ProfileMenu({
  name,
  email,
  role,
}: {
  name: string;
  email: string;
  role: string;
}) {
  const [open, setOpen] = useState(false);
  const [pwOpen, setPwOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const initials = name
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  useEffect(() => {
    if (!open) return;
    root.current?.querySelector<HTMLElement>("[role=menuitem]")?.focus();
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
  }, [open]);

  return (
    <>
      <ChangePasswordDialog
        open={pwOpen}
        onClose={() => {
          setPwOpen(false);
          button.current?.focus();
        }}
      />
      <div ref={root} className="relative shrink-0">
        <button
          ref={button}
          type="button"
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={open ? menuId : undefined}
          aria-label={`Account menu for ${name}`}
          onClick={() => setOpen((v) => !v)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setOpen(true);
            }
          }}
          className={cn(
            "flex items-center gap-2.5 rounded-2xl p-1 transition-colors outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/50 md:py-1.5 md:pr-3 md:pl-1.5",
            open && "bg-muted",
          )}
        >
          <span
            aria-hidden
            className="grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-primary/70 text-xs font-semibold text-primary-foreground ring-2 ring-background"
          >
            {initials}
          </span>
          <span className="hidden max-w-44 min-w-0 text-left leading-tight md:block">
            <span className="block truncate text-sm font-semibold">{name}</span>
            <span className="block truncate text-xs text-muted-foreground">
              {role}
            </span>
          </span>
          <ChevronDown
            aria-hidden
            className={cn(
              "hidden size-4 text-muted-foreground transition-transform md:block",
              open && "rotate-180",
            )}
          />
        </button>

        {open && (
          <div
            id={menuId}
            role="menu"
            aria-label="Account"
            onKeyDown={(e) => {
              const items = [
                ...e.currentTarget.querySelectorAll<HTMLElement>(
                  "[role=menuitem]",
                ),
              ];
              const at = items.indexOf(document.activeElement as HTMLElement);
              const next =
                e.key === "ArrowDown"
                  ? (at + 1) % items.length
                  : e.key === "ArrowUp"
                    ? (at - 1 + items.length) % items.length
                    : e.key === "Home"
                      ? 0
                      : e.key === "End"
                        ? items.length - 1
                        : -1;
              if (next >= 0) {
                e.preventDefault();
                items[next]?.focus();
              } else if (e.key === "Tab") setOpen(false);
            }}
            className="absolute top-full right-0 z-50 mt-2 w-64 rounded-xl border bg-popover p-1.5 text-popover-foreground shadow-lg"
          >
            <div className="px-3 pt-2 pb-2.5">
              <p className="truncate text-sm font-semibold">{name}</p>
              <p className="truncate text-xs text-muted-foreground">{email}</p>
            </div>
            <div className="my-1 h-px bg-border" />
            <Link
              href="/settings"
              role="menuitem"
              tabIndex={-1}
              onClick={() => setOpen(false)}
              className={ITEM}
            >
              <UserRound aria-hidden className="size-4 text-muted-foreground" />
              Profile settings
            </Link>
            <button
              type="button"
              role="menuitem"
              tabIndex={-1}
              onClick={() => {
                setOpen(false);
                setPwOpen(true);
              }}
              className={ITEM}
            >
              <KeyRound aria-hidden className="size-4 text-muted-foreground" />
              Change password
            </button>
            <div className="my-1 h-px bg-border" />
            <form action={logout}>
              <button
                type="submit"
                role="menuitem"
                tabIndex={-1}
                className={cn(
                  ITEM,
                  "text-destructive hover:bg-destructive/10 focus-visible:bg-destructive/10",
                )}
              >
                <LogOut aria-hidden className="size-4" />
                Log out
              </button>
            </form>
          </div>
        )}
      </div>
    </>
  );
}
