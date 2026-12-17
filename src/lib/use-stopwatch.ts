"use client";

import { useEffect, useRef, useState } from "react";

/** Simple stopwatch (seconds) with start / pause / reset. */
export function useStopwatch() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const startedAt = useRef<number | null>(null);
  const base = useRef(0);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      if (startedAt.current != null) {
        setSeconds(base.current + Math.floor((Date.now() - startedAt.current) / 1000));
      }
    }, 250);
    return () => clearInterval(id);
  }, [running]);

  return {
    seconds,
    running,
    start() {
      if (running) return;
      startedAt.current = Date.now();
      setRunning(true);
    },
    pause() {
      if (!running) return;
      base.current += Math.floor((Date.now() - (startedAt.current ?? Date.now())) / 1000);
      startedAt.current = null;
      setSeconds(base.current);
      setRunning(false);
    },
    reset() {
      base.current = 0;
      startedAt.current = null;
      setRunning(false);
      setSeconds(0);
    },
  };
}

export { formatClock } from "./dates";
