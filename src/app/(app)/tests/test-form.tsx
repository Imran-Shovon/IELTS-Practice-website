"use client";

import { useActionState, useState } from "react";
import { addPracticeTest } from "@/app/actions/tests";
import { BAND_OPTIONS, formatBand, rawNeededFor, rawToBand } from "@/lib/band";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FieldError, NativeSelect } from "@/components/form";
import { cn } from "@/lib/utils";

type TestSkill = "listening" | "reading" | "writing" | "speaking";

export function TestForm({
  today,
  testType,
  targetBand,
}: {
  today: string;
  testType: "academic" | "general";
  targetBand: number;
}) {
  const [state, action, pending] = useActionState(addPracticeTest, undefined);
  const [skill, setSkill] = useState<TestSkill>("listening");
  const [raw, setRaw] = useState("");
  const fe = state?.fieldErrors;
  const isObjective = skill === "listening" || skill === "reading";

  const rawNum = raw === "" ? null : Number(raw);
  const preview =
    isObjective && rawNum != null && rawNum >= 0 && rawNum <= 40
      ? rawToBand(skill, Math.floor(rawNum), testType)
      : null;
  const needed = isObjective ? rawNeededFor(skill, targetBand, testType) : null;

  return (
    <form
      action={async (fd) => {
        await action(fd);
        setRaw("");
      }}
      className="@container flex flex-col gap-6"
    >
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-xs font-medium tracking-wide text-muted-foreground uppercase">
          Result
        </legend>
        <div className="grid gap-4 @md:grid-cols-2 @3xl:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="t-date">Date</Label>
            <Input
              id="t-date"
              name="date"
              type="date"
              defaultValue={today}
              max={today}
              required
            />
            <FieldError errors={fe?.date} />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="t-skill">Skill</Label>
            <NativeSelect
              id="t-skill"
              name="skill"
              value={skill}
              onChange={(e) => setSkill(e.target.value as TestSkill)}
            >
              <option value="listening">Listening</option>
              <option value="reading">
                Reading ({testType === "academic" ? "Academic" : "General"})
              </option>
              <option value="writing">Writing</option>
              <option value="speaking">Speaking</option>
            </NativeSelect>
          </div>

          {isObjective ? (
            <div className="flex flex-col gap-1.5 @md:col-span-2 @3xl:col-span-1">
              <Label htmlFor="t-raw">Correct answers (out of 40)</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="t-raw"
                  name="rawScore"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={40}
                  required
                  value={raw}
                  onChange={(e) => setRaw(e.target.value)}
                  className="min-w-0 flex-1"
                />
                <span
                  aria-live="polite"
                  className={cn(
                    "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border px-3 text-sm",
                    preview == null
                      ? "text-muted-foreground"
                      : preview < targetBand
                        ? "border-destructive/30 bg-destructive/5 text-destructive"
                        : "border-primary/30 bg-primary/5 text-primary",
                  )}
                >
                  Band <strong className="tabular-nums">{formatBand(preview)}</strong>
                </span>
              </div>
              {needed != null && (
                <p className="text-xs text-muted-foreground">
                  You need {needed}/40 for band {formatBand(targetBand)}.
                </p>
              )}
              <FieldError errors={fe?.rawScore} />
            </div>
          ) : (
            <div className="flex flex-col gap-1.5 @md:col-span-2 @3xl:col-span-1">
              <Label htmlFor="t-band">Band</Label>
              <NativeSelect id="t-band" name="band" defaultValue="6" required>
                {BAND_OPTIONS.map((b) => (
                  <option key={b} value={b}>
                    {b.toFixed(1)}
                  </option>
                ))}
              </NativeSelect>
              <p className="text-xs text-muted-foreground">
                {skill === "writing"
                  ? "From a teacher, examiner or band-descriptor self-check."
                  : "From a teacher, speaking partner or self-assessment."}
              </p>
              <FieldError errors={fe?.band} />
            </div>
          )}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-3 border-t pt-2">
        <legend className="mb-3 text-xs font-medium tracking-wide text-muted-foreground uppercase">
          Details
        </legend>
        <div className="grid gap-4 @md:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="t-scope">Result covers</Label>
            <NativeSelect id="t-scope" name="scope">
              <option value="full">Full section</option>
              <option value="exercise">Single task, part or short exercise</option>
            </NativeSelect>
            <p className="text-xs text-muted-foreground">
              Full = both Writing tasks, or all Speaking parts.
            </p>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="t-assessment">Assessed by</Label>
            <NativeSelect id="t-assessment" name="assessment">
              <option value="practice">Answer key / self-assessment</option>
              <option value="teacher">Teacher or examiner</option>
              <option value="ai_partial">AI / incomplete assessment</option>
            </NativeSelect>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="t-source">
              Source <span className="font-normal text-muted-foreground">(optional)</span>
            </Label>
            <Input
              id="t-source"
              name="source"
              placeholder="e.g. Cambridge 18 Test 2"
              maxLength={500}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="t-notes">
              Notes <span className="font-normal text-muted-foreground">(optional)</span>
            </Label>
            <Input
              id="t-notes"
              name="notes"
              placeholder="e.g. Lost marks on Section 4"
              maxLength={500}
            />
          </div>
        </div>
      </fieldset>

      <div className="flex flex-wrap items-center gap-3 border-t pt-5">
        <Button type="submit" size="lg" disabled={pending} className="w-full @md:w-auto">
          {pending ? "Saving…" : "Add test"}
        </Button>
        {state?.ok && !pending && (
          <span role="status" className="text-sm text-muted-foreground">
            Added ✓
          </span>
        )}
      </div>
    </form>
  );
}
