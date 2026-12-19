"use client";
import { useEffect, useRef, useState } from "react";
import type { PublicExercise } from "@/lib/practice";
import { speakScript, type Playback } from "@/lib/speech";
import { Pause, Play, Square } from "lucide-react";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";

type AudioState = "idle" | "playing" | "paused";
export function PracticeMaterial({ exercise }: { exercise: PublicExercise }) {
  const [localAudio, setLocalAudio] = useState("");
  const [audio, setAudio] = useState<AudioState>("idle");
  const [progress, setProgress] = useState(0);
  const playback = useRef<Playback | null>(null);
  useEffect(() => () => playback.current?.stop(), []);
  const script = exercise.content.syntheticAudio;
  const minutes = script ? Math.max(1, Math.round(script.split(/\s+/).length / 140)) : 0;
  const play = () => {
    const p = speakScript(script!, { onProgress: (n, total) => setProgress(total ? (n / total) * 100 : 0) });
    playback.current = p;
    setAudio("playing");
    void p.done.then(() => {
      if (playback.current === p) {
        setAudio("idle");
        playback.current = null;
      }
    });
  };
  useEffect(
    () => () => {
      if (localAudio) URL.revokeObjectURL(localAudio);
    },
    [localAudio],
  );
  return (
    <div className="space-y-4">
      <p className="whitespace-pre-wrap leading-relaxed">
        {exercise.content.passage}
      </p>
      {exercise.skill === "listening" && (
        <>
          {!script && (
          <label className="block text-sm">
            Choose local audio
            <input
              type="file"
              accept="audio/*"
              className="mt-2 block w-full text-sm"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setLocalAudio(URL.createObjectURL(file));
              }}
            />
          </label>
          )}
          {(localAudio || exercise.content.audioUrl) && (
            <audio
              controls
              className="w-full"
              src={localAudio || exercise.content.audioUrl}
            />
          )}
          {script && (
            <div className="space-y-3 rounded-xl border bg-muted/40 p-3">
              <div className="flex flex-wrap items-center gap-2">
                {audio === "idle" && (
                  <Button type="button" onClick={play}>
                    <Play /> {progress > 0 && progress < 100 ? "Play again from the start" : "Play audio"}
                  </Button>
                )}
                {audio === "playing" && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      playback.current?.pause();
                      setAudio("paused");
                    }}
                  >
                    <Pause /> Pause
                  </Button>
                )}
                {audio === "paused" && (
                  <Button
                    type="button"
                    onClick={() => {
                      playback.current?.resume();
                      setAudio("playing");
                    }}
                  >
                    <Play /> Resume
                  </Button>
                )}
                {audio !== "idle" && (
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => {
                      playback.current?.stop();
                      playback.current = null;
                      setAudio("idle");
                    }}
                  >
                    <Square /> Stop
                  </Button>
                )}
                <span className="ml-auto text-xs text-muted-foreground">About {minutes} min of audio</span>
              </div>
              <Progress value={progress} aria-label="Audio progress" />
              <p className="text-xs text-muted-foreground">
                Synthetic voice. In the real test you hear the recording once — try not to pause.
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
