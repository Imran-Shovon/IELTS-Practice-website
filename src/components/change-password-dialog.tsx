"use client";

import { useEffect, useId, useRef, useState } from "react";
import { KeyRound, X } from "lucide-react";
import { PasswordFields } from "@/app/(auth)/change-password/change-password-form";
import { Button } from "@/components/ui/button";

/** Change-password form in a modal over the current page. */
export function ChangePasswordDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        // A click on the backdrop (the dialog element itself) closes it.
        if (e.target === e.currentTarget) onClose();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border bg-popover p-0 text-popover-foreground shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm open:animate-in open:fade-in-0 open:zoom-in-95"
    >
      {open && (
        <div className="flex max-h-[calc(100svh-2rem)] flex-col overflow-y-auto p-6">
          <div className="mb-5 flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
              <KeyRound className="size-5" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <h2 id={titleId} className="text-lg font-semibold">
                Change password
              </h2>
              <p className="text-sm text-muted-foreground">Enter your current password, then a new strong one.</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="-mt-1 -mr-2 grid size-9 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          </div>
          <PasswordFields inline onDone={onClose} />
        </div>
      )}
    </dialog>
  );
}

/** A button that opens the dialog (used on the Settings page). */
export function ChangePasswordButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" variant="outline" onClick={() => setOpen(true)}>
        <KeyRound /> Change password
      </Button>
      <ChangePasswordDialog open={open} onClose={() => setOpen(false)} />
    </>
  );
}
