"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { Check, ChevronLeft, RotateCcw, Volume2, X } from "lucide-react";
import { markDailyWord, saveDailyQuiz } from "@/app/actions/daily-words";
import type { DailyWord } from "@/lib/daily-words";
import { TOPIC_LABELS } from "@/lib/word-bank/topics";
import { speakText } from "@/lib/speech";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

type Status = DailyWord["status"];
type Phase = "learn" | "quiz-intro" | "quiz" | "done";
type Question = {
  kind: "meaning" | "gap";
  word: DailyWord;
  prompt: string;
  options: string[];
  answer: string;
};

const QUIZ_SIZE = 10;

export function DailySession({
  words,
  quiz,
  stats,
}: {
  words: DailyWord[];
  quiz: { correct: number; total: number } | null;
  stats: { learning: number; known: number; bankSize: number };
}) {
  const [statuses, setStatuses] = useState<Record<string, Status>>(() =>
    Object.fromEntries(words.map((w) => [w.key, w.status])),
  );
  const firstNew = words.findIndex((w) => w.status === "new");
  const [index, setIndex] = useState(firstNew === -1 ? 0 : firstNew);
  const [phase, setPhase] = useState<Phase>(firstNew !== -1 ? "learn" : quiz ? "done" : "quiz-intro");
  const [score, setScore] = useState(quiz);
  const [, startTransition] = useTransition();

  if (words.length === 0) {
    return (
      <div className="rounded-2xl border p-10 text-center">
        <p className="text-lg font-semibold">You have met every word in the bank 🎉</p>
        <p className="mt-1 text-sm text-muted-foreground">Keep reviewing them, and add your own words from your reading.</p>
        <Link href="/vocabulary/review" className={buttonVariants({ className: "mt-4" })}>
          Review words
        </Link>
      </div>
    );
  }

  const choose = (status: "known" | "learning") => {
    const word = words[index];
    setStatuses((s) => ({ ...s, [word.key]: status }));
    startTransition(async () => {
      await markDailyWord(word.key, status);
    });
    const nextNew = words.findIndex((w, i) => i > index && statuses[w.key] === "new");
    if (nextNew !== -1) setIndex(nextNew);
    else if (index < words.length - 1) setIndex(index + 1);
    else setPhase(quiz ? "done" : "quiz-intro");
  };

  const answered = Object.values(statuses).filter((s) => s !== "new").length;
  const learningCount = Object.values(statuses).filter((s) => s === "learning").length;

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-4">
      {phase === "learn" && (
        <LearnCard
          word={words[index]}
          status={statuses[words[index].key]}
          position={index}
          total={words.length}
          answered={answered}
          onChoose={choose}
          onBack={index > 0 ? () => setIndex(index - 1) : undefined}
          onSkipToQuiz={answered === words.length ? () => setPhase(quiz ? "done" : "quiz-intro") : undefined}
        />
      )}

      {phase === "quiz-intro" && (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
            <p className="text-lg font-semibold">All {words.length} words seen</p>
            <p className="max-w-md text-sm text-muted-foreground">
              {learningCount} added to your review deck. Now a quick {Math.min(QUIZ_SIZE, words.length)}-question
              quiz to lock them in — it takes about two minutes.
            </p>
            <div className="mt-2 flex flex-wrap justify-center gap-2">
              <Button onClick={() => setPhase("quiz")}>Start the quiz</Button>
              <Button variant="outline" onClick={() => { setIndex(0); setPhase("learn"); }}>
                Look through the words again
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {phase === "quiz" && (
        <Quiz
          words={words}
          statuses={statuses}
          onFinish={(correct, total, seconds) => {
            setScore({ correct, total });
            startTransition(async () => {
              await saveDailyQuiz(correct, total, seconds);
            });
          }}
          onDone={() => setPhase("done")}
        />
      )}

      {phase === "done" && (
        <Summary
          words={words}
          statuses={statuses}
          score={score}
          stats={stats}
          onRetake={() => setPhase("quiz")}
          onOpen={(i) => { setIndex(i); setPhase("learn"); }}
        />
      )}
    </div>
  );
}

/* ---------------- Learn ---------------- */

function SpeakButton({ text, label }: { text: string; label: string }) {
  const stop = useRef<(() => void) | null>(null);
  useEffect(() => () => stop.current?.(), []);
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label={label}
      title={label}
      onClick={() => {
        stop.current?.();
        stop.current = speakText(text).stop;
      }}
    >
      <Volume2 />
    </Button>
  );
}

function LearnCard({
  word,
  status,
  position,
  total,
  answered,
  onChoose,
  onBack,
  onSkipToQuiz,
}: {
  word: DailyWord;
  status: Status;
  position: number;
  total: number;
  answered: number;
  onChoose: (s: "known" | "learning") => void;
  onBack?: () => void;
  onSkipToQuiz?: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || (e.target as HTMLElement)?.closest("input, textarea")) return;
      const k = e.key.toLowerCase();
      if (k === "k") onChoose("known");
      else if (k === "l") onChoose("learning");
      else if (k === "p") speakText(word.word);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onChoose, word.word]);

  return (
    <>
      <div className="flex items-center gap-3 text-sm text-muted-foreground">
        <Progress value={(answered / total) * 100} className="flex-1" aria-label="Words done" />
        <span className="tabular-nums">
          {position + 1} / {total}
        </span>
      </div>

      <Card>
        <CardContent className="flex flex-col gap-5 py-6">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <Badge variant="secondary">{TOPIC_LABELS[word.topic]}</Badge>
            {status === "known" && <Badge variant="outline">You know this</Badge>}
            {status === "learning" && <Badge>In your review deck</Badge>}
          </div>

          <div>
            <div className="flex items-center gap-1">
              <h2 className="text-3xl font-semibold tracking-tight" lang="en">{word.word}</h2>
              <SpeakButton text={word.word} label={`Pronounce "${word.word}"`} />
            </div>
            <p className="text-sm text-muted-foreground italic">{word.pos}</p>
          </div>

          <div>
            <p className="text-lg leading-snug">{word.meaning}</p>
            {word.bn && (
              <p lang="bn" className="mt-1 text-base text-muted-foreground">
                বাংলা: {word.bn}
              </p>
            )}
          </div>

          <div className="flex items-start gap-1 rounded-xl bg-muted/60 p-3">
            <p className="flex-1 text-[0.95rem]">
              <Highlight text={word.example} word={word.word} />
            </p>
            <SpeakButton text={word.example} label="Read the example aloud" />
          </div>

          <dl className="grid gap-3 text-sm sm:grid-cols-3">
            <Detail title="Use it with" items={word.collocations} />
            <Detail title="Word family" items={word.family} />
            <Detail title="Similar words" items={word.synonyms} />
          </dl>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-2">
        <Button variant="outline" size="lg" onClick={() => onChoose("known")}>
          <Check /> I know it <kbd className="ml-1 hidden text-xs text-muted-foreground sm:inline">K</kbd>
        </Button>
        <Button size="lg" onClick={() => onChoose("learning")}>
          Learn it <kbd className="ml-1 hidden text-xs opacity-70 sm:inline">L</kbd>
        </Button>
      </div>

      <div className="flex items-center justify-between text-sm">
        {onBack ? (
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ChevronLeft /> Previous
          </Button>
        ) : (
          <span />
        )}
        {onSkipToQuiz && (
          <Button variant="ghost" size="sm" onClick={onSkipToQuiz}>
            Finish
          </Button>
        )}
      </div>
      <p className="text-center text-xs text-muted-foreground">
        “Learn it” saves the word to your learning list and review deck. Not sure? Choose Learn it — it costs nothing.
      </p>
    </>
  );
}

function Detail({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <dt className="mb-1 text-xs font-medium text-muted-foreground">{title}</dt>
      <dd className="flex flex-col gap-0.5">
        {items.map((i) => (
          <span key={i}>{i}</span>
        ))}
      </dd>
    </div>
  );
}

/* ---------------- Word matching ---------------- */

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Finds the headword (or an inflected form of it) in a sentence. */
function findWord(text: string, word: string): RegExpExecArray | null {
  const base = word.replace(/^the\s+/i, "");
  const tries = [base];
  // reduce → reducing, apply → applied, emit → emitted
  if (base.length > 4) tries.push(base.slice(0, -1));
  if (base.length > 5) tries.push(base.slice(0, -2));
  for (const t of tries) {
    const parts = t.split(/\s+/).map(escape);
    // Allow an inflection on each word of a phrase ("carry out" → "carried out").
    const pattern = parts.map((p) => `${p}[\\w'’-]*`).join("\\s+");
    const m = new RegExp(`\\b${pattern}`, "i").exec(text);
    if (m) return m;
  }
  return null;
}

function Highlight({ text, word }: { text: string; word: string }) {
  const m = findWord(text, word);
  if (!m) return <>{text}</>;
  return (
    <>
      {text.slice(0, m.index)}
      <strong className="font-semibold text-primary">{m[0]}</strong>
      {text.slice(m.index + m[0].length)}
    </>
  );
}

/* ---------------- Quiz ---------------- */

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildQuiz(words: DailyWord[], statuses: Record<string, Status>): Question[] {
  // Words being learned first, then the rest.
  const pool = [
    ...shuffle(words.filter((w) => statuses[w.key] === "learning")),
    ...shuffle(words.filter((w) => statuses[w.key] !== "learning")),
  ].slice(0, QUIZ_SIZE);

  return shuffle(pool).map((word, i) => {
    const others = shuffle(words.filter((w) => w.key !== word.key));
    // Prefer distractors of the same part of speech.
    const distractors = [...others.filter((w) => w.pos === word.pos), ...others.filter((w) => w.pos !== word.pos)].slice(0, 3);
    const m = findWord(word.example, word.word);
    if (i % 2 === 1 && m) {
      return {
        kind: "gap",
        word,
        prompt: word.example.slice(0, m.index) + "_____" + word.example.slice(m.index + m[0].length),
        answer: word.word,
        options: shuffle([word.word, ...distractors.map((d) => d.word)]),
      };
    }
    return {
      kind: "meaning",
      word,
      prompt: word.word,
      answer: word.meaning,
      options: shuffle([word.meaning, ...distractors.map((d) => d.meaning)]),
    };
  });
}

function Quiz({
  words,
  statuses,
  onFinish,
  onDone,
}: {
  words: DailyWord[];
  statuses: Record<string, Status>;
  onFinish: (correct: number, total: number, seconds: number) => void;
  onDone: () => void;
}) {
  const [questions] = useState(() => buildQuiz(words, statuses));
  const [startedAt] = useState(() => Date.now());
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [results, setResults] = useState<boolean[]>([]);
  const q = questions[qi];
  const finished = results.length === questions.length;

  const pick = (option: string) => {
    if (picked !== null) return;
    setPicked(option);
    const next = [...results, option === q.answer];
    setResults(next);
    if (next.length === questions.length) {
      onFinish(next.filter(Boolean).length, questions.length, Math.round((Date.now() - startedAt) / 1000));
    }
  };

  const advance = () => {
    if (finished) onDone();
    else {
      setQi(qi + 1);
      setPicked(null);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const n = Number(e.key);
      if (picked === null && n >= 1 && n <= q.options.length) pick(q.options[n - 1]);
      else if (picked !== null && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        advance();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <>
      <div className="flex items-center gap-3 text-sm text-muted-foreground">
        <Progress value={(results.length / questions.length) * 100} className="flex-1" aria-label="Quiz progress" />
        <span className="tabular-nums">
          {Math.min(qi + 1, questions.length)} / {questions.length}
        </span>
      </div>
      <Card>
        <CardContent className="flex flex-col gap-4 py-6">
          <p className="text-xs font-medium text-muted-foreground">
            {q.kind === "meaning" ? "What does this mean?" : "Which word fits the gap?"}
          </p>
          {q.kind === "meaning" ? (
            <p className="text-2xl font-semibold">{q.prompt}</p>
          ) : (
            <p className="text-lg leading-snug">{q.prompt}</p>
          )}
          <div className="flex flex-col gap-2" role="group" aria-label="Answers">
            {q.options.map((o, i) => {
              const isAnswer = o === q.answer;
              const state = picked === null ? "idle" : isAnswer ? "right" : o === picked ? "wrong" : "idle";
              return (
                <button
                  key={o}
                  type="button"
                  onClick={() => pick(o)}
                  disabled={picked !== null}
                  className={cn(
                    "flex items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors",
                    picked === null && "hover:bg-accent",
                    state === "right" && "border-success bg-success/10",
                    state === "wrong" && "border-destructive bg-destructive/10",
                  )}
                >
                  <span className="mt-0.5 text-xs text-muted-foreground tabular-nums">{i + 1}</span>
                  <span className="flex-1">{o}</span>
                  {state === "right" && <Check className="size-4 text-success" aria-label="Correct" />}
                  {state === "wrong" && <X className="size-4 text-destructive" aria-label="Wrong" />}
                </button>
              );
            })}
          </div>
          {picked !== null && (
            <div className="flex flex-col gap-3 border-t pt-4">
              <p className="text-sm">
                <strong>{q.word.word}</strong>
                {q.word.bn && <span lang="bn" className="text-muted-foreground"> — {q.word.bn}</span>}
              </p>
              {q.kind === "gap" && <p className="text-sm text-muted-foreground">{q.word.meaning}</p>}
              {q.kind === "meaning" && (
                <p className="text-sm text-muted-foreground italic">
                  <Highlight text={q.word.example} word={q.word.word} />
                </p>
              )}
              <Button onClick={advance} className="self-end">
                {finished ? "See results" : "Next"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </>
  );
}

/* ---------------- Summary ---------------- */

function Summary({
  words,
  statuses,
  score,
  stats,
  onRetake,
  onOpen,
}: {
  words: DailyWord[];
  statuses: Record<string, Status>;
  score: { correct: number; total: number } | null;
  stats: { learning: number; known: number; bankSize: number };
  onRetake: () => void;
  onOpen: (i: number) => void;
}) {
  const learning = words.filter((w) => statuses[w.key] === "learning").length;
  // Server stats were read before this session's choices; adjust with today's.
  const todayBefore = words.filter((w) => w.status !== "new").length;
  const met = stats.learning + stats.known - todayBefore + words.filter((w) => statuses[w.key] !== "new").length;

  return (
    <>
      <Card>
        <CardContent className="flex flex-col items-center gap-2 py-8 text-center">
          <p className="text-lg font-semibold">Today&apos;s words are done ✅</p>
          {score && (
            <p className="text-3xl font-semibold tabular-nums">
              {score.correct}/{score.total}
            </p>
          )}
          <p className="text-sm text-muted-foreground">
            {learning} word{learning === 1 ? "" : "s"} added to your review deck · {met} of {stats.bankSize} bank words met so far
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            <Link href="/" className={buttonVariants()}>
              Back to Today
            </Link>
            <Link href="/vocabulary/learning" className={buttonVariants({ variant: "outline" })}>
              My learning list
            </Link>
            <Button variant="outline" onClick={onRetake}>
              <RotateCcw /> Retake quiz
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="py-4">
          <h2 className="mb-2 text-sm font-medium">Today&apos;s list</h2>
          <ul className="divide-y">
            {words.map((w, i) => (
              <li key={w.key}>
                <button
                  type="button"
                  onClick={() => onOpen(i)}
                  className="flex w-full items-baseline gap-3 py-2 text-left text-sm hover:text-primary"
                >
                  <span className="w-40 shrink-0 font-medium">{w.word}</span>
                  <span className="flex-1 truncate text-muted-foreground" lang={w.bn ? "bn" : undefined}>
                    {w.bn ?? w.meaning}
                  </span>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {statuses[w.key] === "learning" ? "learning" : statuses[w.key] === "known" ? "known" : ""}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </>
  );
}
