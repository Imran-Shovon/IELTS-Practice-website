import { CheckCircle2, CircleArrowUp, PlusCircle } from "lucide-react";
import { formatBand } from "@/lib/band";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CorrectionTools, SavePhrase } from "./feedback-tools";

type Criterion = { band: number; comment: string };

export type FeedbackShape = {
  overallBand: number;
  criteria: Record<string, Criterion>;
  summary: string;
  strengths: string[];
  improvements: string[];
  corrections: { original: string; corrected: string; explanation: string }[];
  vocabularyUpgrades?: { instead: string; use: string }[];
  usefulPhrases?: string[];
  improvedAnswer?: string;
};

const CRITERIA_LABELS: Record<string, string> = {
  taskResponse: "Task Achievement / Response",
  coherenceCohesion: "Coherence & Cohesion",
  fluencyCoherence: "Fluency & Coherence",
  lexicalResource: "Lexical Resource",
  grammaticalRange: "Grammatical Range & Accuracy",
};

export function FeedbackView({
  feedback,
  band,
  targetBand,
  addToTests,
  note,
  skill = "writing",
}: {
  feedback: FeedbackShape;
  band: number | null;
  targetBand: number;
  addToTests?: () => Promise<void>;
  note?: string;
  skill?: "writing" | "speaking";
}) {
  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex flex-wrap items-baseline justify-between gap-2">
            <span>AI examiner feedback</span>
            <span className="text-sm font-normal text-muted-foreground">
              Estimated band{" "}
              <span
                className={cn(
                  "text-2xl font-semibold text-foreground",
                  band != null && band < targetBand && "text-destructive",
                )}
              >
                {formatBand(band)}
              </span>
            </span>
          </CardTitle>
          <CardDescription>{feedback.summary}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {Object.entries(feedback.criteria).map(([key, c]) => (
            <div
              key={key}
              className="flex gap-3 border-t pt-3 first:border-t-0 first:pt-0"
            >
              <span
                className={cn(
                  "w-10 shrink-0 text-lg font-semibold",
                  c.band < targetBand && "text-destructive",
                )}
              >
                {formatBand(c.band)}
              </span>
              <div className="text-sm">
                <p className="font-medium">{CRITERIA_LABELS[key] ?? key}</p>
                <p className="text-muted-foreground">{c.comment}</p>
              </div>
            </div>
          ))}
          {(addToTests || note) && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-3">
              {note && <p className="text-xs text-muted-foreground">{note}</p>}
              {addToTests && (
                <form action={addToTests}>
                  <Button type="submit" variant="outline" size="sm">
                    <PlusCircle />
                    Add band to Practice Tests
                  </Button>
                </form>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <ListCard
          title="Strengths"
          icon={<CheckCircle2 className="size-4 text-success" />}
          items={feedback.strengths}
        />
        <ListCard
          title="How to improve"
          icon={<CircleArrowUp className="size-4 text-warning" />}
          items={feedback.improvements}
          ordered
        />
      </div>

      {feedback.corrections.length > 0 && (
        <Card size="sm">
          <CardHeader>
            <CardTitle>Corrections</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col gap-3 text-sm">
              {feedback.corrections.map((c, i) => (
                <li
                  key={i}
                  className="border-t pt-3 first:border-t-0 first:pt-0"
                >
                  <p className="text-muted-foreground line-through decoration-destructive/60">
                    {c.original}
                  </p>
                  <p className="font-medium">{c.corrected}</p>
                  <p className="text-xs text-muted-foreground">
                    {c.explanation}
                  </p>
                  <CorrectionTools
                    skill={skill}
                    original={c.original}
                    corrected={c.corrected}
                    explanation={c.explanation}
                  />
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {feedback.vocabularyUpgrades &&
        feedback.vocabularyUpgrades.length > 0 && (
          <Card size="sm">
            <CardHeader>
              <CardTitle>Vocabulary upgrades</CardTitle>
              <CardDescription>
                Add the useful ones to your Vocabulary list.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="grid gap-2 text-sm sm:grid-cols-2">
                {feedback.vocabularyUpgrades.map((v, i) => (
                  <li key={i}>
                    <span className="text-muted-foreground">{v.instead}</span> →{" "}
                    <strong>{v.use}</strong>
                    <SavePhrase phrase={v.use} />
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

      {feedback.usefulPhrases && feedback.usefulPhrases.length > 0 && (
        <Card size="sm">
          <CardHeader>
            <CardTitle>Useful phrases for this topic</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc space-y-1 pl-5 text-sm">
              {feedback.usefulPhrases.map((p, i) => (
                <li key={i}>
                  {p}
                  <SavePhrase phrase={p} />
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {feedback.improvedAnswer && (
        <Card size="sm">
          <CardHeader>
            <CardTitle>A stronger answer</CardTitle>
            <CardDescription>
              Same ideas, higher-band language. Read it aloud, then try again.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm whitespace-pre-wrap">
              {feedback.improvedAnswer}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function ListCard({
  title,
  icon,
  items,
  ordered,
}: {
  title: string;
  icon: React.ReactNode;
  items: string[];
  ordered?: boolean;
}) {
  const List = ordered ? "ol" : "ul";
  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {icon}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <List
          className={cn(
            "space-y-1.5 pl-5 text-sm",
            ordered ? "list-decimal" : "list-disc",
          )}
        >
          {items.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </List>
      </CardContent>
    </Card>
  );
}

export function AiDisabledNote() {
  return (
    <div className="rounded-xl border border-dashed p-6 text-sm text-muted-foreground">
      <p className="font-medium text-foreground">AI feedback is off</p>
      <p className="mt-1">
        Add an API key in{" "}
        <a
          href="/settings#ai"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Settings
        </a>{" "}
        (Google Gemini has a free tier) to get an examiner-style band estimate
        and corrections. Meanwhile, self-check against the official band
        descriptors and log your band in Practice Tests.
      </p>
    </div>
  );
}
