import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/dal";
import { DEFAULT_GEMINI_MODEL, aiModelLabel } from "@/lib/ai";
import { getAiConfig } from "@/lib/ai-config";
import Link from "next/link";
import { KeyRound, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { SettingsForm } from "./settings-form";
import { AiSettingsForm } from "./ai-settings-form";
import { ThemeToggle } from "@/components/theme-toggle";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage({ searchParams }: PageProps<"/settings">) {
  const user = await getCurrentUser();
  const { welcome } = await searchParams;

  return (
    <>
      <PageHeader
        title="Settings"
        description="Your exam details drive the countdown and targets on the dashboard."
      />
      {welcome && (
        <p className="mb-4 rounded-lg bg-muted px-3 py-2 text-sm">
          Welcome! Set your exam date and target band to get started.
        </p>
      )}
      <Card className="mb-5">
        <CardContent className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-semibold">Appearance</h2>
            <p className="mt-1 text-sm text-muted-foreground">Choose light, dark, or follow your device.</p>
          </div>
          <ThemeToggle showLabels />
        </CardContent>
      </Card>
      <Card className="mb-5">
        <CardContent className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-semibold">Password</h2>
            <p className="mt-1 text-sm text-muted-foreground">Signed in as {user.email}.</p>
          </div>
          <Link href="/change-password" className={buttonVariants({ variant: "outline" })}>
            <KeyRound /> Change password
          </Link>
        </CardContent>
      </Card>
      <Card>
        <CardContent>
          <SettingsForm
            name={user.name}
            examDate={user.examDate}
            targetBand={user.targetBand}
            testType={user.testType}
            dailyGoalMinutes={user.dailyGoalMinutes}
            dailyNewWords={user.dailyNewWords}
          />
        </CardContent>
      </Card>
      <AiStatus userId={user.id} savedProvider={user.aiProvider} savedHint={user.aiKeyHint} savedModel={user.aiModel} />
    </>
  );
}

async function AiStatus({
  userId,
  savedProvider,
  savedHint,
  savedModel,
}: {
  userId: number;
  savedProvider: "gemini" | "anthropic" | null;
  savedHint: string | null;
  savedModel: string | null;
}) {
  const cfg = await getAiConfig(userId);
  return (
    <Card className="mt-5" id="ai">
      <CardContent className="flex flex-col gap-4 text-sm">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 font-semibold">
              <Sparkles className="size-4 text-primary" /> AI feedback
            </h2>
            <p className="mt-1 text-muted-foreground">
              Band estimates and corrections for Writing, Speaking and the mock speaking test.
            </p>
          </div>
          <span
            className={
              cfg
                ? "rounded-full bg-success/12 px-2.5 py-0.5 text-xs font-medium text-success"
                : "rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
            }
          >
            {cfg ? `On · ${aiModelLabel(cfg)}` : "Off"}
          </span>
        </div>
        {cfg?.source === "server" && (
          <p className="rounded-lg bg-muted px-3 py-2 text-muted-foreground">
            Using a key set on the server. Save your own key below to use it instead.
          </p>
        )}
        <AiSettingsForm
          savedProvider={savedProvider}
          savedHint={savedHint}
          savedModel={savedModel}
          defaultGeminiModel={DEFAULT_GEMINI_MODEL}
        />
      </CardContent>
    </Card>
  );
}
