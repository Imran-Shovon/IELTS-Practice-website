"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { login, signup } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FieldError, FormError } from "@/components/form";
import { SIGNUP_ENABLED } from "@/lib/features";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const isSignup = mode === "signup";
  const [state, action, pending] = useActionState(isSignup ? signup : login, undefined);
  const [showPassword, setShowPassword] = useState(false);
  const fe = state?.fieldErrors;

  return (
    <div className="flex flex-col gap-7">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{isSignup ? "Create your account" : "Welcome back"}</h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          {isSignup ? "Free and private. Set up your plan in a few minutes." : "Log in to pick up where you left off."}
        </p>
      </div>

      <form action={action} className="flex flex-col gap-4" noValidate={false}>
        <FormError message={state?.error} />
        {isSignup && (
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="name">Name</Label>
            <Input id="name" name="name" autoComplete="name" className="h-11" required aria-invalid={!!fe?.name} />
            <FieldError errors={fe?.name} />
          </div>
        )}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@example.com"
            className="h-11"
            required
            aria-invalid={!!fe?.email}
          />
          <FieldError errors={fe?.email} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete={isSignup ? "new-password" : "current-password"}
              minLength={isSignup ? 8 : undefined}
              className="h-11 pr-11"
              required
              aria-invalid={!!fe?.password}
              aria-describedby={isSignup ? "password-hint" : undefined}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-r-lg text-muted-foreground hover:text-foreground"
            >
              {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
          {isSignup && !fe?.password && (
            <p id="password-hint" className="text-xs text-muted-foreground">
              At least 8 characters.
            </p>
          )}
          <FieldError errors={fe?.password} />
        </div>
        <Button type="submit" size="lg" className="mt-2 w-full" disabled={pending}>
          {pending && <Loader2 className="animate-spin" />}
          {pending ? "Please wait…" : isSignup ? "Create account" : "Log in"}
        </Button>
      </form>

      {isSignup || SIGNUP_ENABLED ? (
        <p className="text-center text-sm text-muted-foreground">
          {isSignup ? "Already have an account? " : "New here? "}
          <Link href={isSignup ? "/login" : "/signup"} className="font-medium text-primary underline-offset-4 hover:underline">
            {isSignup ? "Log in" : "Create an account"}
          </Link>
        </p>
      ) : (
        <p className="rounded-lg bg-muted/60 px-4 py-3 text-center text-sm text-muted-foreground">
          No account yet? Accounts are created by the admin. Ask them for your email and temporary password.
        </p>
      )}
    </div>
  );
}
