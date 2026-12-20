"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { Mic, Shuffle, Square, Timer } from "lucide-react";
import { submitSpeaking } from "@/app/actions/speaking";
import {
  SPEAKING_PART1,
  SPEAKING_PART2,
  SPEAKING_PART3,
  pickRandom,
} from "@/lib/prompts";
import { countWords } from "@/lib/skills";
import { formatClock, useStopwatch } from "@/lib/use-stopwatch";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldError, FormError } from "@/components/form";
import { getRecognitionCtor, type SpeechRecognitionLike } from "@/lib/speech";
import { MAX_AUDIO_BYTES } from "@/lib/uploads";

type Part = 1 | 2 | 3;
const BANKS: Record<Part, string[]> = {
  1: SPEAKING_PART1,
  2: SPEAKING_PART2,
  3: SPEAKING_PART3,
};
const GUIDE: Record<Part, { target: number; hint: string }> = {
  1: { target: 30, hint: "Aim for 20–30 seconds: answer + reason + example." },
  2: {
    target: 120,
    hint: "1 minute to prepare, then speak for up to 2 minutes (stops automatically).",
  },
  3: {
    target: 60,
    hint: "Aim for 45–60 seconds: opinion, reasons, example, contrast.",
  },
};

export function SpeakingPractice({
  aiOn,
  original,
  donePrompts = [],
}: {
  aiOn: boolean;
  donePrompts?: string[];
  original?: { id: number; part: number; question: string };
}) {
  const [state, action, pending] = useActionState(submitSpeaking, undefined);
  // Prefer questions not practised yet; fall back to the whole bank.
  function pickFresh(list: readonly string[], current?: string) {
    const done = new Set(donePrompts);
    const fresh = list.filter((q) => !done.has(q) && q !== current);
    return fresh.length ? pickRandom(fresh) : pickRandom(list, current);
  }
  const [part, setPart] = useState<Part>((original?.part ?? 1) as Part);
  const [question, setQuestion] = useState(
    () => original?.question ?? pickFresh(SPEAKING_PART1),
  );
  const [transcript, setTranscript] = useState("");
  const [interim, setInterim] = useState("");
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [finishingAudio, setFinishingAudio] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [speechSupported] = useState(() => Boolean(getRecognitionCtor()));
  const [prepLeft, setPrepLeft] = useState<number | null>(null);
  const watch = useStopwatch();

  const recRef = useRef<SpeechRecognitionLike | null>(null);
  const mediaRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recordingRef = useRef(false);
  const generation = useRef(0);
  useEffect(
    () => () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    },
    [audioUrl],
  );

  // Stop the microphone when leaving the page.
  useEffect(() => {
    return () => stopAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Part 2 preparation countdown
  useEffect(() => {
    if (prepLeft == null || prepLeft <= 0) return;
    const id = setTimeout(
      () => setPrepLeft((s) => (s == null ? s : s - 1)),
      1000,
    );
    return () => clearTimeout(id);
  }, [prepLeft]);

  // Auto-stop Part 2 at 2 minutes
  useEffect(() => {
    if (recording && part === 2 && watch.seconds >= 120) stopAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [watch.seconds, recording, part]);

  function reset(p: Part = part, q?: string) {
    stopAll();
    generation.current++;
    setPart(p);
    setQuestion(q ?? pickFresh(BANKS[p], question));
    setTranscript("");
    setInterim("");
    setAudioUrl(null);
    setAudioBlob(null);
    setFinishingAudio(false);
    setPrepLeft(null);
    watch.reset();
  }

  async function startRecording() {
    setMicError(null);
    setPrepLeft(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      watch.reset();
      setTranscript("");
      setAudioBlob(null);
      const currentGeneration = ++generation.current;
      streamRef.current = stream;
      const chunks: Blob[] = [];
      const mr = new MediaRecorder(stream);
      mr.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      mr.onstop = () => {
        if (currentGeneration !== generation.current) return;
        const blob = new Blob(chunks, { type: mr.mimeType });
        setAudioUrl(URL.createObjectURL(blob));
        setAudioBlob(blob.size <= MAX_AUDIO_BYTES ? blob : null);
        if (blob.size > MAX_AUDIO_BYTES)
          setMicError(
            "Recording exceeds 2.5 MB. Download it below; your transcript can still be saved.",
          );
        setFinishingAudio(false);
      };
      mr.start();
      mediaRef.current = mr;
    } catch {
      setMicError(
        "Microphone access was blocked. Allow it in the browser, or type your answer below.",
      );
      return;
    }

    const Ctor = getRecognitionCtor();
    if (Ctor) {
      const rec = new Ctor();
      rec.lang = "en-GB";
      rec.continuous = true;
      rec.interimResults = true;
      rec.onresult = (e) => {
        let finalText = "";
        let interimText = "";
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const r = e.results[i];
          if (r.isFinal) finalText += r[0].transcript;
          else interimText += r[0].transcript;
        }
        if (finalText)
          setTranscript((t) =>
            t ? `${t} ${finalText.trim()}` : finalText.trim(),
          );
        setInterim(interimText);
      };
      rec.onerror = (e) => {
        if (e.error === "not-allowed")
          setMicError("Speech recognition was blocked by the browser.");
      };
      // Browsers stop recognition after silence — restart while still recording.
      rec.onend = () => {
        if (recordingRef.current) {
          try {
            rec.start();
          } catch {}
        }
      };
      rec.start();
      recRef.current = rec;
    }

    recordingRef.current = true;
    setRecording(true);
    setAudioUrl(null);
    watch.start();
  }

  function stopAll() {
    recordingRef.current = false;
    recRef.current?.stop();
    recRef.current = null;
    if (mediaRef.current?.state === "recording") {
      setFinishingAudio(true);
      mediaRef.current.stop();
    }
    mediaRef.current = null;
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setInterim("");
    setRecording(false);
    watch.pause();
  }

  const guide = GUIDE[part];
  const words = countWords(transcript);

  return (
    <form
      action={(fd) => {
        stopAll();
        if (audioBlob)
          fd.set(
            "audio",
            new File([audioBlob], "speaking-recording", {
              type: audioBlob.type,
            }),
          );
        return action(fd);
      }}
      className="flex flex-col gap-4"
    >
      <input type="hidden" name="part" value={part} />
      <input type="hidden" name="retryOf" value={original?.id ?? 0} />
      {original && (
        <p className="rounded-lg bg-accent p-3 text-sm">
          Retrying answer #{original.id}. Record a fresh response to compare it
          with your previous attempt.
        </p>
      )}
      <input type="hidden" name="question" value={question} />
      <input type="hidden" name="durationSeconds" value={watch.seconds} />

      <Card>
        <CardHeader>
          <CardTitle className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1 rounded-lg bg-muted p-0.5">
              {([1, 2, 3] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  disabled={Boolean(original) || recording}
                  aria-pressed={part === p}
                  onClick={() => reset(p)}
                  className={cn(
                    "rounded-md px-3 py-1 text-sm",
                    part === p
                      ? "bg-background font-medium shadow-sm"
                      : "text-muted-foreground",
                  )}
                >
                  Part {p}
                </button>
              ))}
            </div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => reset()}
              disabled={recording || Boolean(original)}
            >
              <Shuffle />
              New question
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <p className="text-base whitespace-pre-wrap">{question}</p>
          <p className="text-xs text-muted-foreground">{guide.hint}</p>
        </CardContent>
      </Card>

      <div className="flex flex-wrap items-center gap-3 rounded-xl border px-4 py-3">
        {part === 2 &&
          !recording &&
          watch.seconds === 0 &&
          prepLeft == null && (
            <Button
              type="button"
              variant="outline"
              onClick={() => setPrepLeft(60)}
            >
              <Timer />
              Start 1-minute preparation
            </Button>
          )}
        {prepLeft != null && (
          <span
            className={cn(
              "font-mono text-xl tabular-nums",
              prepLeft === 0 && "text-success",
            )}
          >
            Prep {formatClock(prepLeft)} {prepLeft === 0 && "— start speaking!"}
          </span>
        )}
        {recording ? (
          <Button type="button" variant="destructive" onClick={stopAll}>
            <Square />
            Stop
          </Button>
        ) : (
          <Button type="button" onClick={startRecording}>
            <Mic />
            {watch.seconds ? "Record a fresh answer" : "Start speaking"}
          </Button>
        )}
        <span
          className="font-mono text-xl tabular-nums"
          aria-label="Speaking time"
        >
          {formatClock(watch.seconds)}
        </span>
        {recording && (
          <span className="flex items-center gap-1.5 text-sm text-destructive">
            <span className="size-2 animate-pulse rounded-full bg-destructive" />{" "}
            Recording
          </span>
        )}
        <span className="ml-auto text-xs text-muted-foreground">
          target ≈ {formatClock(guide.target)}
        </span>
      </div>

      {micError && <FormError message={micError} />}
      {!speechSupported && (
        <p className="rounded-lg bg-muted px-3 py-2 text-sm">
          Live transcription isn&apos;t supported in this browser (use Chrome or
          Edge). You can still record and play back, then type what you said
          below.
        </p>
      )}

      {audioUrl && (
        <div className="flex flex-col gap-1">
          <p className="text-xs text-muted-foreground">
            Listen back. Recordings under 2.5 MB are saved privately with your
            answer.
          </p>
          <audio controls src={audioUrl} className="w-full" />
          <a
            href={audioUrl}
            download="speaking-recording"
            className="text-sm text-primary underline"
          >
            Download recording
          </a>
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <div className="flex justify-between text-sm">
          <label htmlFor="transcript" className="font-medium">
            Transcript
          </label>
          <span className="text-muted-foreground">{words} words</span>
        </div>
        <textarea
          id="transcript"
          name="transcript"
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          rows={8}
          placeholder="Your words appear here as you speak. Fix any obvious recognition errors before submitting."
          className="w-full rounded-xl border border-input bg-card p-4 text-base leading-relaxed outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        />
        {interim && (
          <p className="text-sm text-muted-foreground italic">{interim}</p>
        )}
        <FieldError errors={state?.fieldErrors?.transcript} />
      </div>
      <FormError message={state?.error} />

      <div>
        <Button
          type="submit"
          size="lg"
          disabled={pending || recording || finishingAudio || words < 5}
        >
          {pending ? "Saving…" : aiOn ? "Submit for feedback" : "Save answer"}
        </Button>
      </div>
    </form>
  );
}
