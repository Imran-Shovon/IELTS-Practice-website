import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SIGNUP_ENABLED } from "@/lib/features";
import { AuthForm } from "../auth-form";

export const metadata: Metadata = { title: "Sign up" };

export default function SignupPage() {
  if (!SIGNUP_ENABLED) redirect("/login");
  return <AuthForm mode="signup" />;
}
