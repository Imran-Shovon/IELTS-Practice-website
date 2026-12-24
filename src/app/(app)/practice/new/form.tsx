"use client";

import { useActionState, useId, useState } from "react";
import {
  BookOpen,
  ClipboardPaste,
  Headphones,
  ListChecks,
  Loader2,
  Plus,
  Settings2,
  Trash2,
  type LucideIcon,
} from "lucide-react";
import { createExercise } from "@/app/actions/practice";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { FieldError, FormError, NativeSelect } from "@/components/form";
import { cn } from "@/lib/utils";

type Skill = "reading" | "listening";
type Question = { key: number; question: string; answers: string; explanation: string; type: string };

const MAX_QUESTIONS = 40;
const TYPES = [
  "Multiple choice",
  "True / False / Not Given",
  "Yes / No / Not Given",
  "Note completion",
  "Sentence completion",
  "Summary completion",
  "Form completion",
  "Table completion",
  "Matching information",
  "Matching features",
  "Matching sentence endings",
  "Matching",
  "Map labelling",
  "Plan labelling",
  "Short answer",
];

const TEXTAREA =
  "w-full rounded-lg border border-input bg-transparent px-3 py-2.5 text-sm leading-relaxed outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive dark:bg-input/30";

let nextKey = 1;
const blank = (type = "Short answer"): Question => ({ key: nextKey++, question: "", answers: "", explanation: "", type });

// The saved format is one line per question: question | answers | explanation | type.
// "|" and line breaks would break that, so they are flattened here.
const clean = (s: string) => s.replace(/[|\r\n]+/g, " ").trim();
const serialize = (qs: Question[]) =>
  qs
    .filter((q) => q.question.trim() || q.answers.trim())
    .map((q) => [clean(q.question), clean(q.answers), clean(q.explanation), clean(q.type)].join(" | "))
    .join("\n");

function parsePasted(text: string): Question[] {
  return text
    .split(/\r?\n/)
    .filter((l) => l.trim())
    .map((line) => {
      const [question = "", answers = "", explanation = "", type = ""] = line.split("|").map((v) => v.trim());
      return { ...blank(type || "Short answer"), question, answers, explanation };
    });
}

const words = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);

export function ExerciseForm() {
  const [state, action, pending] = useActionState(createExercise, undefined);
  const fe = state?.fieldErrors;
  // Everything is controlled so nothing typed is lost if saving fails.
  const [title, setTitle] = useState("");
  const [skill, setSkill] = useState<Skill>("reading");
  const [testType, setTestType] = useState("academic");
  const [minutes, setMinutes] = useState("20");
  const [passage, setPassage] = useState("");
  const [audioUrl, setAudioUrl] = useState("");
  const [questions, setQuestions] = useState<Question[]>(() => [blank()]);
  const [showPaste, setShowPaste] = useState(false);
  const [pasteText, setPasteText] = useState("");
  const [tried, setTried] = useState(false);

  const filled = questions.filter((q) => q.question.trim() || q.answers.trim());
  const incomplete = questions.findIndex((q) => (q.question.trim() || q.answers.trim()) && (!q.question.trim() || !q.answers.trim()));
  const problems = [
    title.trim().length < 3 && "Give it a title (at least 3 characters).",
    passage.trim().length < 10 && (skill === "reading" ? "Paste the reading passage." : "Add the listening instructions or transcript."),
    filled.length === 0 && "Add at least one question with its answer.",
    incomplete >= 0 && `Question ${incomplete + 1} needs both a question and an answer.`,
  ].filter(Boolean) as string[];

  const update = (key: number, patch: Partial<Question>) =>
    setQuestions((qs) => qs.map((q) => (q.key === key ? { ...q, ...patch } : q)));
  const add = () =>
    setQuestions((qs) => (qs.length >= MAX_QUESTIONS ? qs : [...qs, blank(qs.at(-1)?.type)]));
  const remove = (key: number) =>
    setQuestions((qs) => (qs.length === 1 ? [blank(qs[0].type)] : qs.filter((q) => q.key !== key)));

  function importPasted() {
    const parsed = parsePasted(pasteText);
    if (!parsed.length) return;
    setQuestions((qs) => {
      const kept = qs.filter((q) => q.question.trim() || q.answers.trim());
      return [...kept, ...parsed].slice(0, MAX_QUESTIONS);
    });
    setPasteText("");
    setShowPaste(false);
  }

  return (
    <form
      action={action}
      onSubmit={(e) => {
        setTried(true);
        if (problems.length) e.preventDefault();
      }}
      className="flex flex-col gap-6"
      noValidate
    >
      <input type="hidden" name="questions" value={serialize(questions)} />
      <input type="hidden" name="skill" value={skill} />
      {skill === "reading" && <input type="hidden" name="audioUrl" value="" />}

      {/* 1. Basics */}
      <Section icon={Settings2} step={1} title="Basics" description="What this material is and how long you get.">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            name="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={150}
            placeholder="e.g. Cambridge 18 Test 2, Passage 1"
            aria-invalid={(tried && title.trim().length < 3) || !!fe?.title}
          />
          <FieldError errors={fe?.title} />
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-sm font-medium" id="skill-label">
            Skill
          </span>
          <div role="radiogroup" aria-labelledby="skill-label" className="grid grid-cols-2 gap-2 sm:max-w-md">
            {(
              [
                ["reading", "Reading", BookOpen, "A passage to read"],
                ["listening", "Listening", Headphones, "Audio or a transcript"],
              ] as const
            ).map(([value, label, Icon, hint]) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={skill === value}
                onClick={() => setSkill(value)}
                className={cn(
                  "flex items-center gap-3 rounded-xl border p-3 text-left transition-colors hover:bg-muted/60",
                  skill === value && "border-primary bg-primary/5 hover:bg-primary/5",
                )}
              >
                <span
                  className={cn(
                    "grid size-9 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground",
                    skill === value && "bg-primary/10 text-primary",
                  )}
                >
                  <Icon className="size-4" aria-hidden />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-semibold">{label}</span>
                  <span className="block text-xs text-muted-foreground">{hint}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 sm:max-w-md">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="testType">Test type</Label>
            <NativeSelect id="testType" name="testType" value={testType} onChange={(e) => setTestType(e.target.value)}>
              <option value="academic">Academic</option>
              <option value="general">General Training</option>
            </NativeSelect>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="minutes">Time limit</Label>
            <div className="relative">
              <Input
                id="minutes"
                name="minutes"
                type="number"
                min={1}
                max={90}
                value={minutes}
                onChange={(e) => setMinutes(e.target.value)}
                className="pr-12"
              />
              <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted-foreground">
                min
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Real test: {skill === "reading" ? "20 min per passage" : "about 7–10 min per part"}.
            </p>
          </div>
        </div>
      </Section>

      {/* 2. Material */}
      <Section
        icon={skill === "reading" ? BookOpen : Headphones}
        step={2}
        title={skill === "reading" ? "Reading passage" : "Listening material"}
        description={
          skill === "reading"
            ? "Paste the full passage you will read during practice."
            : "Add the instructions or transcript, and the recording if you have one."
        }
      >
        <div className="flex flex-col gap-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <Label htmlFor="passage">{skill === "reading" ? "Passage" : "Instructions or transcript"}</Label>
            <span className="text-xs text-muted-foreground tabular-nums">{words(passage).toLocaleString()} words</span>
          </div>
          <textarea
            id="passage"
            name="passage"
            value={passage}
            onChange={(e) => setPassage(e.target.value)}
            maxLength={50000}
            rows={skill === "reading" ? 14 : 7}
            placeholder={
              skill === "reading"
                ? "Paste the passage here. Keep the paragraph letters (A, B, C…) if the questions refer to them."
                : "e.g. Section 1. You will hear a conversation between a student and a librarian…"
            }
            aria-invalid={(tried && passage.trim().length < 10) || !!fe?.passage}
            className={TEXTAREA}
          />
          <FieldError errors={fe?.passage} />
        </div>

        {skill === "listening" && (
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="audioUrl">
              Audio link <span className="font-normal text-muted-foreground">(optional)</span>
            </Label>
            <Input
              id="audioUrl"
              name="audioUrl"
              type="url"
              value={audioUrl}
              onChange={(e) => setAudioUrl(e.target.value)}
              placeholder="https://…/recording.mp3"
              aria-invalid={!!fe?.audioUrl}
            />
            <p className="text-xs text-muted-foreground">
              A direct HTTPS link to an audio file. No link? You can pick an audio file from your device when you
              practise; it stays on your device.
            </p>
            <FieldError errors={fe?.audioUrl} />
          </div>
        )}
      </Section>

      {/* 3. Questions */}
      <Section
        icon={ListChecks}
        step={3}
        title="Questions and answers"
        description="Add each question with the answers you accept. Explanations show after you submit."
        aside={
          <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium tabular-nums">
            {filled.length} / {MAX_QUESTIONS}
          </span>
        }
      >
        <ol className="flex flex-col gap-3">
          {questions.map((q, i) => (
            <QuestionRow
              key={q.key}
              n={i + 1}
              q={q}
              invalid={tried && i === incomplete}
              onChange={(patch) => update(q.key, patch)}
              onRemove={() => remove(q.key)}
            />
          ))}
        </ol>

        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" onClick={add} disabled={questions.length >= MAX_QUESTIONS}>
            <Plus /> Add question
          </Button>
          <Button type="button" variant="ghost" onClick={() => setShowPaste((v) => !v)} aria-expanded={showPaste}>
            <ClipboardPaste /> Paste many at once
          </Button>
        </div>

        {showPaste && (
          <div className="flex flex-col gap-2 rounded-xl border border-dashed p-4">
            <Label htmlFor="paste">Paste questions, one per line</Label>
            <p className="text-xs text-muted-foreground">
              Format: <code className="rounded bg-muted px-1">question | answer / alternative | explanation | type</code>.
              Only the question and answer are needed.
            </p>
            <textarea
              id="paste"
              value={pasteText}
              onChange={(e) => setPasteText(e.target.value)}
              rows={6}
              placeholder={"The library closes at ___ | 7 / seven | The speaker corrects six to seven. | Note completion\nThe writer supports the plan. | Not Given"}
              className={cn(TEXTAREA, "font-mono text-xs")}
            />
            <div className="flex gap-2">
              <Button type="button" size="sm" onClick={importPasted} disabled={!pasteText.trim()}>
                Add {parsePasted(pasteText).length || ""} question{parsePasted(pasteText).length === 1 ? "" : "s"}
              </Button>
              <Button type="button" size="sm" variant="ghost" onClick={() => setShowPaste(false)}>
                Cancel
              </Button>
            </div>
          </div>
        )}
        <FieldError errors={fe?.questions} />
      </Section>

      {/* Footer */}
      <div className="z-10 flex flex-col gap-3 rounded-2xl border bg-background/95 p-4 shadow-sm backdrop-blur sm:flex-row sm:items-center lg:sticky lg:bottom-4">
        <div className="min-w-0 flex-1 text-sm">
          {tried && problems.length > 0 ? (
            <ul role="alert" className="flex flex-col gap-0.5 text-destructive">
              {problems.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">
              {skill === "reading" ? "Reading" : "Listening"} · {minutes || "?"} min · {filled.length} question
              {filled.length === 1 ? "" : "s"}
            </p>
          )}
          <FormError message={state?.error} />
        </div>
        <Button type="submit" size="lg" disabled={pending} className="w-full sm:w-auto">
          {pending && <Loader2 className="animate-spin" />}
          {pending ? "Saving…" : "Save and start practice"}
        </Button>
      </div>
    </form>
  );
}

function Section({
  icon: Icon,
  step,
  title,
  description,
  aside,
  children,
}: {
  icon: LucideIcon;
  step: number;
  title: string;
  description: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="flex flex-col gap-5 rounded-2xl border bg-card p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
          <Icon className="size-5" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-muted-foreground">Step {step}</p>
          <h2 id={id} className="font-semibold">
            {title}
          </h2>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        {aside}
      </div>
      {children}
    </section>
  );
}

function QuestionRow({
  n,
  q,
  invalid,
  onChange,
  onRemove,
}: {
  n: number;
  q: Question;
  invalid: boolean;
  onChange: (patch: Partial<Question>) => void;
  onRemove: () => void;
}) {
  const id = useId();
  return (
    <li className={cn("rounded-xl border bg-background/50 p-3.5 sm:p-4", invalid && "border-destructive")}>
      <div className="mb-3 flex items-center gap-2">
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
          {n}
        </span>
        <NativeSelect
          aria-label={`Question ${n} type`}
          value={TYPES.includes(q.type) ? q.type : "Short answer"}
          onChange={(e) => onChange({ type: e.target.value })}
          className="h-8 w-auto min-w-0 flex-1 text-xs sm:max-w-60"
        >
          {TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </NativeSelect>
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove question ${n}`}
          title="Remove question"
          className="ml-auto grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
        >
          <Trash2 className="size-4" />
        </button>
      </div>
      <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_14rem]">
        <div className="flex flex-col gap-1">
          <Label htmlFor={`${id}-q`} className="text-xs">
            Question
          </Label>
          <Input
            id={`${id}-q`}
            value={q.question}
            onChange={(e) => onChange({ question: e.target.value })}
            placeholder="e.g. The library closes at ___"
            aria-invalid={invalid && !q.question.trim()}
          />
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor={`${id}-a`} className="text-xs">
            Correct answer
          </Label>
          <Input
            id={`${id}-a`}
            value={q.answers}
            onChange={(e) => onChange({ answers: e.target.value })}
            placeholder="e.g. 7 / seven"
            aria-invalid={invalid && !q.answers.trim()}
          />
        </div>
        <div className="flex flex-col gap-1 md:col-span-2">
          <Label htmlFor={`${id}-e`} className="text-xs">
            Explanation <span className="font-normal text-muted-foreground">(optional)</span>
          </Label>
          <Input
            id={`${id}-e`}
            value={q.explanation}
            onChange={(e) => onChange({ explanation: e.target.value })}
            placeholder="Why this is the answer, e.g. the speaker corrects six to seven"
          />
        </div>
      </div>
      {n === 1 && (
        <p className="mt-2 text-xs text-muted-foreground">
          Separate answers you&apos;d also accept with a slash: <code className="rounded bg-muted px-1">7 / seven</code>
        </p>
      )}
    </li>
  );
}
