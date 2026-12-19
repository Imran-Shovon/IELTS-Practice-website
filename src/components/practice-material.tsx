"use client";
import { useEffect, useRef, useState } from "react";
import type { PublicExercise } from "@/lib/practice";
import { speakScript } from "@/lib/speech";
import { Button } from "./ui/button";
export function PracticeMaterial({ exercise }: { exercise: PublicExercise }) {
  const [localAudio, setLocalAudio] = useState("");
  const [speaking, setSpeaking] = useState(false);
  const stop = useRef<() => void>(() => {});
  useEffect(() => () => stop.current(), []);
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
          {(localAudio || exercise.content.audioUrl) && (
            <audio
              controls
              className="w-full"
              src={localAudio || exercise.content.audioUrl}
            />
          )}
          {exercise.content.syntheticAudio && (
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground">
                Synthetic voice drill. For authentic listening, use official
                recordings.
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  if (speaking) {
                    stop.current();
                    setSpeaking(false);
                    return;
                  }
                  const speech = speakScript(exercise.content.syntheticAudio!);
                  stop.current = speech.stop;
                  setSpeaking(true);
                  void speech.done.then(() => setSpeaking(false));
                }}
              >
                {speaking ? "Stop audio" : "Play practice audio"}
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
