"use client";

import { useActionState } from "react";
import { updateSettings } from "@/app/actions/settings";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FieldError, NativeSelect } from "@/components/form";
import { CalendarClock, Check, Target, UserRound, type LucideIcon } from "lucide-react";

type Props = {
  name: string;
  examDate: string | null;
  targetBand: number;
  testType: "academic" | "general";
  dailyGoalMinutes: number;
  dailyNewWords: number;
};

const BANDS = Array.from({ length: 11 }, (_, i) => 4 + i * 0.5); // 4.0 … 9.0

export function SettingsForm(props: Props) {
  const [state, action, pending] = useActionState(updateSettings, undefined);
  const fe = state?.fieldErrors;

  return (
    <form action={action} className="@container flex flex-col">
      <Section
        icon={UserRound}
        title="Profile"
        description="Your name and which IELTS test you are taking."
      >
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" defaultValue={props.name} required />
          <FieldError errors={fe?.name} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="testType">Test type</Label>
          <NativeSelect id="testType" name="testType" defaultValue={props.testType}>
            <option value="academic">Academic</option>
            <option value="general">General Training</option>
          </NativeSelect>
        </div>
      </Section>

      <Section
        icon={Target}
        title="Exam goal"
        description="Drives the countdown and the targets on your dashboard."
      >
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="examDate">Exam date</Label>
          <Input id="examDate" name="examDate" type="date" defaultValue={props.examDate ?? ""} />
          <FieldError errors={fe?.examDate} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="targetBand">Target band</Label>
          <NativeSelect id="targetBand" name="targetBand" defaultValue={String(props.targetBand)}>
            {BANDS.map((b) => (
              <option key={b} value={b}>
                {b.toFixed(1)}
              </option>
            ))}
          </NativeSelect>
          <FieldError errors={fe?.targetBand} />
        </div>
      </Section>

      <Section
        icon={CalendarClock}
        title="Daily routine"
        description="How much you plan to study each day."
      >
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="dailyGoalMinutes">Daily study goal</Label>
          <div className="relative">
            <Input
              id="dailyGoalMinutes"
              name="dailyGoalMinutes"
              type="number"
              min={10}
              max={720}
              step={5}
              defaultValue={props.dailyGoalMinutes}
              className="pr-14"
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted-foreground">
              min
            </span>
          </div>
          <p className="text-xs text-muted-foreground">Between 10 and 720 minutes.</p>
          <FieldError errors={fe?.dailyGoalMinutes} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="dailyNewWords">New words per day</Label>
          <NativeSelect id="dailyNewWords" name="dailyNewWords" defaultValue={String(props.dailyNewWords)}>
            {[10, 15, 20].map((n) => (
              <option key={n} value={n}>
                {n} words
              </option>
            ))}
          </NativeSelect>
          <p className="text-xs text-muted-foreground">Applies from tomorrow&apos;s set.</p>
          <FieldError errors={fe?.dailyNewWords} />
        </div>
      </Section>

      <div className="flex flex-wrap items-center justify-end gap-3 border-t pt-5">
        {state?.ok && !pending && (
          <span role="status" className="flex items-center gap-1.5 text-sm text-success">
            <Check className="size-4" aria-hidden /> Saved
          </span>
        )}
        <Button type="submit" size="lg" disabled={pending} className="w-full @md:w-auto">
          {pending ? "Saving…" : "Save changes"}
        </Button>
      </div>
    </form>
  );
}

function Section({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="grid gap-4 border-b py-6 first:pt-0 @2xl:grid-cols-[15rem_minmax(0,1fr)] @2xl:gap-8">
      <legend className="sr-only">{title}</legend>
      <div className="flex items-start gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
          <Icon className="size-4" aria-hidden />
        </span>
        <div>
          <p aria-hidden className="font-semibold">{title}</p>
          <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      <div className="grid items-start gap-4 @md:grid-cols-2">{children}</div>
    </fieldset>
  );
}
