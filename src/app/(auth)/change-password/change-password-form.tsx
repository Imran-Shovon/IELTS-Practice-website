"use client";

import Link from "next/link";
import { useActionState, useId, useState } from "react";
import { Check, Circle, Eye, EyeOff, Loader2 } from "lucide-react";
import { changePassword, logout } from "@/app/actions/auth";
import { PASSWORD_RULES } from "@/lib/password-rules";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FieldError, FormError } from "@/components/form";
import { cn } from "@/lib/utils";

export function ChangePasswordForm({ forced, name }: { forced: boolean; name: string }) {
  return (
    <div className="flex flex-col gap-7">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          {forced ? `Welcome${name ? `, ${name}` : ""}! Set your password` : "Change your password"}
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          {forced
            ? "Your account was created for you with a temporary password. Choose your own strong password to continue."
            : "Enter your current password, then choose a new strong one."}
        </p>
      </div>

      <PasswordFields forced={forced} />

      <div className="flex justify-center gap-4 text-sm text-muted-foreground">
        {!forced && (
          <Link href="/settings" className="font-medium text-primary underline-offset-4 hover:underline">
            Back to Settings
          </Link>
        )}
        <form action={logout}>
          <button type="submit" className="underline-offset-4 hover:text-foreground hover:underline">
            Log out
          </button>
        </form>
      </div>
    </div>
  );
}

/**
 * The password form itself. `inline` (used by the dialog) keeps the user on the
 * page after saving and calls `onSaved` instead of redirecting.
 */
export function PasswordFields({
  forced = false,
  inline = false,
  onDone,
}: {
  forced?: boolean;
  inline?: boolean;
  /** Dialog only: the "Done" button after a successful save. */
  onDone?: () => void;
}) {
  const [state, action, pending] = useActionState(changePassword, undefined);
  const uid = useId();
  const id = (n: string) => (inline ? `${uid}-${n}` : n);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const fe = state?.fieldErrors;
  const strong = PASSWORD_RULES.every((r) => r.test(password));
  const matches = confirm.length > 0 && confirm === password;

  if (inline && state?.ok) {
    return (
      <div role="status" className="flex flex-col items-center gap-3 py-4 text-center">
        <span className="grid size-12 place-items-center rounded-full bg-success/15 text-success">
          <Check className="size-6" aria-hidden />
        </span>
        <p className="font-semibold">Password changed</p>
        <p className="text-sm text-muted-foreground">Use your new password next time you log in.</p>
        <Button type="button" className="mt-2 w-full" onClick={onDone}>
          Done
        </Button>
      </div>
    );
  }

  return (
      <form action={action} className="flex flex-col gap-4">
        {inline && <input type="hidden" name="inline" value="1" />}
        <FormError message={state?.error} />
        {!forced && (
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={id("current")}>Current password</Label>
            <Input
              id={id("current")}
              name="current"
              type="password"
              autoComplete="current-password"
              className="h-11"
              required
              aria-invalid={!!fe?.current}
            />
            <FieldError errors={fe?.current} />
          </div>
        )}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={id("password")}>New password</Label>
          <div className="relative">
            <Input
              id={id("password")}
              name="password"
              type={show ? "text" : "password"}
              autoComplete="new-password"
              className="h-11 pr-11"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={!!fe?.password}
              aria-describedby={id("password-rules")}
            />
            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              aria-label={show ? "Hide password" : "Show password"}
              aria-pressed={show}
              className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-r-lg text-muted-foreground hover:text-foreground"
            >
              {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
          <ul id={id("password-rules")} className="mt-1 grid gap-1 text-xs sm:grid-cols-2" aria-label="Password rules">
            {PASSWORD_RULES.map((r) => {
              const ok = r.test(password);
              return (
                <li key={r.label} className={cn("flex items-center gap-1.5", ok ? "text-success" : "text-muted-foreground")}>
                  {ok ? <Check className="size-3.5" aria-hidden /> : <Circle className="size-3" aria-hidden />}
                  {r.label}
                  <span className="sr-only">{ok ? "(done)" : "(not yet)"}</span>
                </li>
              );
            })}
          </ul>
          <FieldError errors={fe?.password} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={id("confirm")}>Confirm new password</Label>
          <Input
            id={id("confirm")}
            name="confirm"
            type={show ? "text" : "password"}
            autoComplete="new-password"
            className="h-11"
            required
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            aria-invalid={!!fe?.confirm || (confirm.length > 0 && !matches)}
          />
          {confirm.length > 0 && !matches && !fe?.confirm && (
            <p className="text-xs text-destructive">The passwords do not match yet.</p>
          )}
          <FieldError errors={fe?.confirm} />
        </div>
        <Button type="submit" size="lg" className="mt-2 w-full" disabled={pending || !strong || !matches}>
          {pending && <Loader2 className="animate-spin" />}
          {pending ? "Saving…" : "Save new password"}
        </Button>
      </form>
  );
}
