"use client";

import { useActionState, useState, useTransition } from "react";
import { Check, Copy, Eye, EyeOff, KeyRound, Loader2, Trash2, UserPlus } from "lucide-react";
import { createAccount, deleteAccount } from "@/app/actions/admin";
import { PASSWORD_RULES } from "@/lib/password-rules";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FieldError, FormError } from "@/components/form";

/** A random 12-character password that meets every rule. */
function generatePassword() {
  const sets = ["ABCDEFGHJKLMNPQRSTUVWXYZ", "abcdefghijkmnopqrstuvwxyz", "23456789", "!@#$%&*?"];
  const all = sets.join("");
  const pick = (s: string) => s[crypto.getRandomValues(new Uint32Array(1))[0] % s.length];
  const chars = [...sets.map(pick), ...Array.from({ length: 8 }, () => pick(all))];
  for (let i = chars.length - 1; i > 0; i--) {
    const j = crypto.getRandomValues(new Uint32Array(1))[0] % (i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}

export function CreateAccountForm() {
  const [state, action, pending] = useActionState(createAccount, undefined);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  // Clear the fields once an account is created (adjusting state during render).
  const [handled, setHandled] = useState(state);
  if (state !== handled) {
    setHandled(state);
    if (state?.created) {
      setName("");
      setEmail("");
      setPassword("");
      setShow(false);
    }
  }
  const [copied, setCopied] = useState(false);
  const [lastShared, setLastShared] = useState<{ email: string; password: string } | null>(null);
  const fe = state?.fieldErrors;
  const missing = PASSWORD_RULES.filter((r) => !r.test(password));

  return (
    <div className="flex flex-col gap-4">
      {state?.created && lastShared?.email === state.created.email && (
        <div role="status" className="rounded-lg bg-success/10 p-3 text-sm">
          <p className="flex items-center gap-1.5 font-medium">
            <Check className="size-4 text-success" aria-hidden /> Account created for {state.created.name}
          </p>
          <p className="mt-1 text-muted-foreground">
            Email: <span className="font-medium text-foreground">{lastShared.email}</span>
            <br />
            Temporary password: <span className="font-mono font-medium text-foreground">{lastShared.password}</span>
          </p>
          <p className="mt-1 text-xs text-muted-foreground">Share these privately. They will be asked to change the password.</p>
        </div>
      )}

      <form
        action={(fd) => {
          setLastShared({ email: email.trim().toLowerCase(), password });
          action(fd);
        }}
        className="flex flex-col gap-3"
      >
        <FormError message={state?.error} />
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="new-name">Full name</Label>
          <Input
            id="new-name"
            name="name"
            autoComplete="off"
            required
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={!!fe?.name}
          />
          <FieldError errors={fe?.name} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="new-email">Email</Label>
          <Input
            id="new-email"
            name="email"
            type="email"
            autoComplete="off"
            inputMode="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!fe?.email}
          />
          <FieldError errors={fe?.email} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="new-password">Temporary password</Label>
          <div className="relative">
            <Input
              id="new-password"
              name="password"
              type={show ? "text" : "password"}
              autoComplete="new-password"
              required
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setCopied(false);
              }}
              className="pr-10 font-mono"
              aria-invalid={!!fe?.password}
              aria-describedby="new-password-help"
            />
            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              aria-label={show ? "Hide password" : "Show password"}
              aria-pressed={show}
              className="absolute inset-y-0 right-0 grid w-10 place-items-center text-muted-foreground hover:text-foreground"
            >
              {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setPassword(generatePassword());
                setShow(true);
                setCopied(false);
              }}
            >
              <KeyRound /> Generate
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={!password}
              onClick={async () => {
                await navigator.clipboard?.writeText(password).catch(() => {});
                setCopied(true);
              }}
            >
              {copied ? <Check /> : <Copy />} {copied ? "Copied" : "Copy"}
            </Button>
          </div>
          <p id="new-password-help" className="text-xs text-muted-foreground">
            {password && missing.length
              ? `Still needs: ${missing.map((m) => m.label.toLowerCase()).join(", ")}.`
              : "At least 8 characters with uppercase, lowercase, a number and a symbol."}
          </p>
          <FieldError errors={fe?.password} />
        </div>
        <Button type="submit" disabled={pending || missing.length > 0}>
          {pending ? <Loader2 className="animate-spin" /> : <UserPlus />}
          {pending ? "Creating…" : "Create account"}
        </Button>
      </form>
    </div>
  );
}

export function DeleteAccountButton({ id, name, email }: { id: number; name: string; email: string }) {
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();

  if (!confirming)
    return (
      <Button
        variant="ghost"
        size="sm"
        className="text-destructive hover:bg-destructive/10 hover:text-destructive"
        onClick={() => setConfirming(true)}
        aria-label={`Delete ${name} (${email})`}
      >
        <Trash2 /> Delete
      </Button>
    );

  return (
    <div
      role="alertdialog"
      aria-label={`Delete ${name}?`}
      className="flex w-full flex-col gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm"
    >
      <p>
        Delete <span className="font-medium">{name}</span> ({email}) and all of their tests, essays, recordings and
        progress? This can&apos;t be undone.
      </p>
      {error && <p className="text-destructive">{error}</p>}
      <div className="flex flex-wrap gap-2">
        <Button
          variant="destructive"
          size="sm"
          disabled={pending}
          autoFocus
          onClick={() =>
            start(async () => {
              const r = await deleteAccount(id);
              if ("error" in r) setError(r.error);
            })
          }
        >
          {pending ? <Loader2 className="animate-spin" /> : <Trash2 />} {pending ? "Deleting…" : "Yes, delete"}
        </Button>
        <Button variant="outline" size="sm" disabled={pending} onClick={() => setConfirming(false)}>
          Cancel
        </Button>
      </div>
    </div>
  );
}
