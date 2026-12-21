"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Headphones, Keyboard, Loader2, Mic, Play, RotateCcw, Send, SkipForward, Square, Volume2 } from "lucide-react";
import { respondMockTest, startMockTest, type ExaminerLine } from "@/app/actions/mock-test";
import { ANSWER_LIMITS, PART2_START } from "@/lib/mock-test";
import { getRecognitionCtor, speakText, type SpeechRecognitionLike } from "@/lib/speech";
import { formatClock } from "@/lib/dates";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Phase = "ready" | "examiner" | "prep" | "listening" | "thinking" | "error" | "finished";
type Part = 0 | 1 | 2 | 3;
type Bubble = { role: "examiner" | "candidate"; text: string };

const PART_LABELS: Record<Part, string> = { 0: "Introduction", 1: "Part 1", 2: "Part 2", 3: "Part 3" };
const PREP_SECONDS = 60;

export function MockTest({ aiOn, mockId }: { aiOn: boolean; mockId?: number }) {
  const router = useRouter();
  const [speechSupported] = useState(() => Boolean(getRecognitionCtor()));
  const [phase, setPhase] = useState<Phase>("ready");
  const [part, setPart] = useState<Part>(0);
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [cueCard, setCueCard] = useState<string | null>(null);
  const [prepLeft, setPrepLeft] = useState(PREP_SECONDS);
  const [live, setLive] = useState("");
  const [elapsed, setElapsed] = useState(0);
  const [typing, setTyping] = useState(!speechSupported);
  const [typed, setTyped] = useState("");
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);

  // Refs hold the live values the async turn loop reads.
  const testId = useRef<number | null>(null);
  const step = useRef(0);
  const partRef = useRef<Part>(0);
  const typingRef = useRef(typing);
  const typedRef = useRef("");
  const autoRef = useRef(true);
  const cancelled = useRef(false);
  const rec = useRef<SpeechRecognitionLike | null>(null);
  const listening = useRef(false);
  const finishing = useRef(false);
  const finalText = useRef("");
  const interimText = useRef("");
  const startedAt = useRef(0);
  const lastHeard = useRef(0);
  const heard = useRef(false);
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const stopSpeech = useRef<() => void>(() => {});
  const skipPrep = useRef<() => void>(() => {});
  const pending = useRef<{ answer: string; seconds: number } | null>(null);
  const bottom = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Voices load asynchronously in Chrome; ask early so the right one is ready.
    window.speechSynthesis?.getVoices();
    return () => {
      cancelled.current = true;
      clearInterval(timer.current);
      stopSpeech.current();
      stopRecognition();
    };
  }, []);

  useEffect(() => {
    bottom.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [bubbles, live, phase]);

  const addBubble = (b: Bubble) => setBubbles((list) => [...list, b]);

  async function speak(text: string) {
    const s = speakText(text);
    stopSpeech.current = s.stop;
    await s.done;
  }

  async function begin() {
    setNotice(null);
    cancelled.current = false;
    if (!typingRef.current) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((t) => t.stop());
      } catch {
        switchToTyping();
        setNotice("Microphone access was blocked, so you'll type your answers instead.");
      }
    }
    setPhase("thinking");
    try {
      const { id, line } = await startMockTest(mockId);
      testId.current = id;
      await play(line);
    } catch {
      setNotice("Couldn't start the test. Check your connection and try again.");
      setPhase("ready");
    }
  }

  async function play(line: ExaminerLine) {
    if (cancelled.current) return;
    step.current = line.step;
    partRef.current = line.part;
    setPart(line.part);
    addBubble({ role: "examiner", text: line.say });
    setPhase("examiner");
    await speak(line.say);
    if (cancelled.current) return;

    if (line.kind === "end") {
      setPhase("finished");
      setTimeout(() => router.push(`/speaking/mock/${testId.current}`), 1200);
      return;
    }
    if (line.kind === "cue" && line.cueCard) {
      setCueCard(line.cueCard);
      await prepare();
      if (cancelled.current) return;
      addBubble({ role: "examiner", text: PART2_START });
      setPhase("examiner");
      await speak(PART2_START);
      if (cancelled.current) return;
    }
    startListening();
  }

  function prepare() {
    setPrepLeft(PREP_SECONDS);
    setPhase("prep");
    return new Promise<void>((resolve) => {
      const end = Date.now() + PREP_SECONDS * 1000;
      const done = () => {
        clearInterval(timer.current);
        resolve();
      };
      skipPrep.current = done;
      timer.current = setInterval(() => {
        const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
        setPrepLeft(left);
        if (left === 0 || cancelled.current) done();
      }, 250);
    });
  }

  function startListening() {
    finishing.current = false;
    finalText.current = "";
    interimText.current = "";
    typedRef.current = "";
    heard.current = false;
    setLive("");
    setTyped("");
    setElapsed(0);
    startedAt.current = Date.now();
    lastHeard.current = Date.now();
    setPhase("listening");
    if (!typingRef.current) startRecognition();

    clearInterval(timer.current);
    timer.current = setInterval(() => {
      const now = Date.now();
      const secs = (now - startedAt.current) / 1000;
      setElapsed(Math.floor(secs));
      if (typingRef.current) return;
      const limit = ANSWER_LIMITS[partRef.current];
      if (secs >= limit.max) return void finishAnswer();
      if (autoRef.current && heard.current && (now - lastHeard.current) / 1000 >= limit.silence) {
        void finishAnswer();
      }
    }, 250);
  }

  function startRecognition() {
    const Ctor = getRecognitionCtor();
    if (!Ctor) return;
    const r = new Ctor();
    r.lang = "en-GB";
    r.continuous = true;
    r.interimResults = true;
    r.onresult = (e) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i];
        if (res.isFinal) finalText.current = `${finalText.current} ${res[0].transcript.trim()}`.trim();
        else interim += res[0].transcript;
      }
      interimText.current = interim.trim();
      heard.current = true;
      lastHeard.current = Date.now();
      setLive(`${finalText.current} ${interimText.current}`.trim());
    };
    r.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        switchToTyping();
        setNotice("Speech recognition isn't available here, so please type your answer.");
      }
    };
    // Browsers end recognition after a pause — restart while the answer is still open.
    r.onend = () => {
      if (listening.current && rec.current === r) {
        try {
          r.start();
        } catch {}
      }
    };
    rec.current = r;
    listening.current = true;
    try {
      r.start();
    } catch {}
  }

  function stopRecognition() {
    listening.current = false;
    const r = rec.current;
    rec.current = null;
    try {
      r?.stop();
    } catch {}
  }

  function switchToTyping() {
    typingRef.current = true;
    setTyping(true);
    stopRecognition();
    // Keep whatever was already recognised for this answer.
    const sofar = `${finalText.current} ${interimText.current}`.trim();
    if (sofar) {
      typedRef.current = sofar;
      setTyped(sofar);
    }
  }

  async function finishAnswer() {
    if (finishing.current) return;
    finishing.current = true;
    clearInterval(timer.current);
    stopRecognition();
    const answer = (typingRef.current ? typedRef.current : `${finalText.current} ${interimText.current}`).trim();
    const seconds = (Date.now() - startedAt.current) / 1000;
    addBubble({ role: "candidate", text: answer || "(no answer)" });
    setLive("");
    await send(answer, seconds);
  }

  async function send(answer: string, seconds: number) {
    if (testId.current == null) return;
    pending.current = { answer, seconds };
    setNotice(null);
    setPhase("thinking");
    try {
      const res = await respondMockTest(testId.current, step.current, answer, seconds);
      if ("error" in res) throw new Error(res.error);
      pending.current = null;
      await play(res);
    } catch {
      if (cancelled.current) return;
      setNotice("Lost connection to the examiner. Your answer is saved here — try sending it again.");
      setPhase("error");
    }
  }

  function retry() {
    if (pending.current) void send(pending.current.answer, pending.current.seconds);
  }

  // ---------- render ----------

  if (phase === "ready") {
    return (
      <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
        <Card>
          <CardHeader>
            <CardTitle>How it works</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 text-sm">
            <p>
              An AI examiner runs a full Speaking test out loud, the way the real exam is structured. It takes about{" "}
              <strong>12–15 minutes</strong>:
            </p>
            <ol className="ml-5 list-decimal space-y-1">
              <li>
                <strong>Introduction & Part 1</strong> — 5 short questions about you and a familiar topic.
              </li>
              <li>
                <strong>Part 2</strong> — a cue card, 1 minute to prepare, then speak for up to 2 minutes.
              </li>
              <li>
                <strong>Part 3</strong> — 4 discussion questions linked to the Part 2 topic.
              </li>
            </ol>
            <p className="text-muted-foreground">
              The examiner speaks, then listens. Your answer ends when you stop talking for a few seconds, or when you
              press <em>I&apos;m done</em>. Afterwards you get a transcript{aiOn ? " and an estimated band with feedback" : ""}.
            </p>
            {!aiOn && (
              <p className="rounded-lg bg-muted p-3 text-muted-foreground">
                AI is off, so the examiner uses the built-in question bank and no band is estimated. Add an API key in{" "}
                <a href="/settings#ai" className="font-medium text-primary hover:underline">
                  Settings
                </a>{" "}
                (Google Gemini has a free tier) to enable the AI examiner.
              </p>
            )}
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                className="size-4 accent-primary"
                checked={autoAdvance}
                onChange={(e) => {
                  setAutoAdvance(e.target.checked);
                  autoRef.current = e.target.checked;
                }}
                disabled={typing}
              />
              End my answer automatically when I stop talking
            </label>
            {notice && (
              <p className="text-sm text-destructive" role="alert">
                {notice}
              </p>
            )}
            <div>
              <Button size="lg" onClick={begin}>
                <Play />
                Start mock test
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card size="sm" className="h-fit">
          <CardContent className="flex flex-col gap-3 text-sm">
            <p className="flex items-center gap-2 font-medium">
              <Headphones className="size-4" /> Before you start
            </p>
            <ul className="ml-5 list-disc space-y-1 text-muted-foreground">
              <li>Use headphones so the mic doesn&apos;t pick up the examiner.</li>
              <li>Find a quiet room and allow microphone access.</li>
              <li>Works best in Chrome or Edge on a computer.</li>
              <li>Speak as you would in the exam — don&apos;t pause the test.</li>
            </ul>
            {!speechSupported && (
              <p className="text-destructive">
                This browser can&apos;t transcribe speech, so you&apos;ll type your answers.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  const limit = ANSWER_LIMITS[part];

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
      <Card className="min-h-[28rem]">
        <CardHeader className="flex flex-row items-center justify-between gap-2">
          <CardTitle>Speaking test</CardTitle>
          <ol className="flex gap-1 text-xs" aria-label="Test progress">
            {([0, 1, 2, 3] as Part[]).map((p) => (
              <li
                key={p}
                className={cn(
                  "rounded-full px-2 py-0.5",
                  p === part ? "bg-primary text-primary-foreground" : p < part ? "bg-muted" : "text-muted-foreground",
                )}
              >
                {PART_LABELS[p]}
              </li>
            ))}
          </ol>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <div className="flex max-h-[32rem] flex-col gap-3 overflow-y-auto pr-1" aria-live="polite">
            {bubbles.map((b, i) => (
              <div
                key={i}
                className={cn(
                  "max-w-[85%] rounded-2xl px-4 py-2 text-sm leading-relaxed whitespace-pre-wrap",
                  b.role === "examiner" ? "self-start bg-muted" : "self-end bg-primary text-primary-foreground",
                )}
              >
                {b.text}
              </div>
            ))}
            {phase === "listening" && !typing && (
              <div className="max-w-[85%] self-end rounded-2xl border border-dashed px-4 py-2 text-sm text-muted-foreground">
                {live || "Listening…"}
              </div>
            )}
            {phase === "thinking" && (
              <p className="flex items-center gap-2 self-start text-sm text-muted-foreground" role="status">
                <Loader2 className="size-4 animate-spin" /> Examiner is thinking…
              </p>
            )}
            <div ref={bottom} />
          </div>

          {notice && (
            <p className="text-sm text-destructive" role="alert">
              {notice}
            </p>
          )}

          {phase === "examiner" && (
            <div className="flex items-center gap-3 border-t pt-3 text-sm text-muted-foreground">
              <Volume2 className="size-4" /> Examiner is speaking…
              <Button variant="ghost" size="sm" className="ml-auto" onClick={() => stopSpeech.current()}>
                <SkipForward />
                Skip
              </Button>
            </div>
          )}

          {phase === "listening" &&
            (typing ? (
              <div className="flex flex-col gap-2 border-t pt-3">
                <textarea
                  autoFocus
                  rows={4}
                  placeholder="Type your answer as you would say it… (Ctrl+Enter to send)"
                  className="w-full rounded-xl border border-input bg-card p-3 text-sm leading-relaxed outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                  value={typed}
                  onChange={(e) => {
                    setTyped(e.target.value);
                    typedRef.current = e.target.value;
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) void finishAnswer();
                  }}
                />
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground tabular-nums">{formatClock(elapsed)}</span>
                  <Button className="ml-auto" onClick={() => void finishAnswer()}>
                    <Send />
                    Send answer
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-3 border-t pt-3">
                <span className="flex items-center gap-2 text-sm">
                  <span className="relative flex size-3">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-destructive/60" />
                    <span className="relative inline-flex size-3 rounded-full bg-destructive" />
                  </span>
                  <Mic className="size-4" /> Your turn
                </span>
                <span className="text-sm text-muted-foreground tabular-nums">
                  {formatClock(elapsed)} / {formatClock(limit.max)}
                </span>
                <Button variant="ghost" size="sm" onClick={switchToTyping}>
                  <Keyboard />
                  Type instead
                </Button>
                <Button className="ml-auto" onClick={() => void finishAnswer()}>
                  <Square />
                  I&apos;m done
                </Button>
              </div>
            ))}

          {phase === "error" && (
            <div className="border-t pt-3">
              <Button onClick={retry}>
                <RotateCcw />
                Send again
              </Button>
            </div>
          )}

          {phase === "finished" && (
            <p className="flex items-center gap-2 border-t pt-3 text-sm text-muted-foreground" role="status">
              <Loader2 className="size-4 animate-spin" /> Test complete — opening your results…
            </p>
          )}
        </CardContent>
      </Card>

      <div className="flex flex-col gap-4">
        {cueCard && part === 2 && (
          <Card size="sm">
            <CardHeader>
              <CardTitle>Cue card</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <p className="text-sm whitespace-pre-wrap">{cueCard}</p>
              {phase === "prep" && (
                <div className="flex flex-col gap-2 rounded-lg bg-muted p-3">
                  <p className="text-sm">Preparation time</p>
                  <p className="text-3xl font-semibold tabular-nums">{formatClock(prepLeft)}</p>
                  <p className="text-xs text-muted-foreground">Make notes on paper. The examiner will tell you when to start.</p>
                  <Button variant="outline" size="sm" onClick={() => skipPrep.current()}>
                    <SkipForward />
                    I&apos;m ready
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )}
        <Card size="sm">
          <CardContent className="text-sm text-muted-foreground">
            {part === 0 && "Introduction: just give your name naturally."}
            {part === 1 && "Part 1: answer directly, then add a reason or example (about 20–30 seconds)."}
            {part === 2 && "Part 2: cover every point on the card and keep talking until the examiner stops you (aim for 2 minutes)."}
            {part === 3 && "Part 3: give an opinion, explain why, add an example, and consider another view (45–60 seconds)."}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
