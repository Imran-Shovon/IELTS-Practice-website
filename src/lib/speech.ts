// Minimal Web Speech API typings (Chrome / Edge / Safari).
export type SpeechRecognitionResultEvent = {
  resultIndex: number;
  results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }>;
};
export type SpeechRecognitionLike = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: SpeechRecognitionResultEvent) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
};
export type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

export function getRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

// ---------- Text-to-speech (examiner voice) ----------

const VOICE_PREFERENCE = [
  /Sonia/i, // Edge "Microsoft Sonia Online (Natural) - English (United Kingdom)"
  /Libby/i,
  /Maisie/i,
  /Ryan/i,
  /Google UK English Female/i,
  /Natural.*United Kingdom/i,
];

export function pickExaminerVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const english = window.speechSynthesis
    .getVoices()
    .filter((v) => v.lang.replace("_", "-").toLowerCase().startsWith("en"));
  for (const re of VOICE_PREFERENCE) {
    const v = english.find((voice) => re.test(voice.name));
    if (v) return v;
  }
  return english.find((v) => /en-GB/i.test(v.lang.replace("_", "-"))) ?? english[0] ?? null;
}

type Chunk = { text: string; voice: SpeechSynthesisVoice | null; pitch: number };

export type Playback = {
  done: Promise<void>;
  stop: () => void;
  /** Pauses after cutting the current sentence; resume replays that sentence. */
  pause: () => void;
  resume: () => void;
};
type PlayOptions = { onProgress?: (spoken: number, total: number) => void };

const NOOP_PLAYBACK: Playback = { done: Promise.resolve(), stop: () => {}, pause: () => {}, resume: () => {} };

/**
 * Speaks `text` sentence by sentence (avoids Chrome cutting off long utterances).
 * Returns a promise that settles when finished, plus a `stop` that settles it early.
 */
export function speakText(text: string, opts: PlayOptions = {}): Playback {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return NOOP_PLAYBACK;
  const voice = pickExaminerVoice();
  return speakChunks(splitSentences(text).map((t) => ({ text: t, voice, pitch: 1 })), opts);
}

const SPEAKER_LABEL = /^\s*([A-Z][\w .'’-]{0,24}):\s+/;

/**
 * Speaks a listening script. Lines like "Tom: …" are read without the label,
 * and each speaker gets a different voice (or pitch, if only one voice exists).
 */
export function speakScript(text: string, opts: PlayOptions = {}): Playback {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return NOOP_PLAYBACK;
  const lines = text.split(/\n+/).map((l) => l.trim()).filter(Boolean);
  if (!lines.some((l) => SPEAKER_LABEL.test(l))) return speakText(text, opts);

  const voices = rankedVoices();
  const PITCHES = [1, 0.8, 1.2, 0.9];
  const speakers = new Map<string, number>();
  const chunks: Chunk[] = [];
  let current = "";
  for (const line of lines) {
    const m = SPEAKER_LABEL.exec(line);
    if (m) current = m[1].trim();
    if (!speakers.has(current)) speakers.set(current, speakers.size);
    const i = speakers.get(current)!;
    const voice = voices.length ? voices[i % voices.length] : null;
    const pitch = voices.length > i ? 1 : PITCHES[i % PITCHES.length];
    for (const t of splitSentences(m ? line.slice(m[0].length) : line)) chunks.push({ text: t, voice, pitch });
  }
  return speakChunks(chunks, opts);
}

/** English voices, preferred ones first, then British, then any other English. */
function rankedVoices(): SpeechSynthesisVoice[] {
  const english = window.speechSynthesis
    .getVoices()
    .filter((v) => v.lang.replace("_", "-").toLowerCase().startsWith("en"));
  const preferred = VOICE_PREFERENCE.flatMap((re) => english.filter((v) => re.test(v.name)));
  const british = english.filter((v) => /en-GB/i.test(v.lang.replace("_", "-")));
  return [...new Set([...preferred, ...british, ...english])];
}

function splitSentences(text: string) {
  return (text.match(/[^.!?]+[.!?]*/g) ?? [text]).map((s) => s.trim()).filter(Boolean);
}

function speakChunks(chunks: Chunk[], opts: PlayOptions = {}): Playback {
  const synth = window.speechSynthesis;
  synth.cancel();
  let stopped = false;
  let paused = false;
  let i = 0;
  let next: () => void = () => {};
  let finish: () => void = () => {};
  let guard: ReturnType<typeof setTimeout> | undefined;

  const done = new Promise<void>((resolve) => {
    finish = () => {
      clearTimeout(guard);
      resolve();
    };
    next = () => {
      clearTimeout(guard);
      if (paused) return;
      opts.onProgress?.(i, chunks.length);
      if (stopped || i >= chunks.length) return finish();
      const chunk = chunks[i++];
      const index = i;
      // Advance only once per sentence, whichever of end / error / guard comes first.
      const advance = () => {
        if (index === i) next();
      };
      const u = new SpeechSynthesisUtterance(chunk.text);
      if (chunk.voice) u.voice = chunk.voice;
      u.lang = chunk.voice?.lang ?? "en-GB";
      u.rate = 0.95;
      u.pitch = chunk.pitch;
      u.onend = advance;
      u.onerror = advance;
      // Some browsers occasionally never fire onend — don't let playback hang.
      guard = setTimeout(advance, 4000 + chunk.text.split(/\s+/).length * 600);
      synth.speak(u);
    };
    next();
  });

  return {
    done,
    stop: () => {
      stopped = true;
      paused = false;
      synth.cancel();
      finish();
    },
    pause: () => {
      if (paused || stopped) return;
      paused = true;
      clearTimeout(guard);
      synth.cancel();
      i = Math.max(0, i - 1); // replay the interrupted sentence on resume
    },
    resume: () => {
      if (!paused || stopped) return;
      paused = false;
      next();
    },
  };
}
