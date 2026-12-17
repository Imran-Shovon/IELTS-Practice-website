import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/dal";
import { aiEnabled } from "@/lib/ai";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { SettingsForm } from "./settings-form";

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
      <Card>
        <CardContent>
          <SettingsForm
            name={user.name}
            examDate={user.examDate}
            targetBand={user.targetBand}
            testType={user.testType}
            dailyGoalMinutes={user.dailyGoalMinutes}
          />
        </CardContent>
      </Card>
      <p className="mt-4 text-sm text-muted-foreground">
        AI feedback for Writing &amp; Speaking:{" "}
        {aiEnabled() ? (
          <span className="font-medium text-emerald-700">on</span>
        ) : (
          <>
            <span className="font-medium text-foreground">off</span> — add <code className="rounded bg-muted px-1">ANTHROPIC_API_KEY</code> to{" "}
            <code className="rounded bg-muted px-1">.env.local</code> and restart.
          </>
        )}
      </p>
    </>
  );
}
