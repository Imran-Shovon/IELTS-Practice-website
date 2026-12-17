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

/**
 * Speaks `text` sentence by sentence (avoids Chrome cutting off long utterances).
 * Returns a promise that settles when finished, plus a `stop` that settles it early.
 */
export function speakText(text: string): { done: Promise<void>; stop: () => void } {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return { done: Promise.resolve(), stop: () => {} };
  }
  const synth = window.speechSynthesis;
  synth.cancel();
  const sentences = (text.match(/[^.!?]+[.!?]*/g) ?? [text]).map((s) => s.trim()).filter(Boolean);
  const voice = pickExaminerVoice();
  let stopped = false;
  let finish: () => void = () => {};
  let guard: ReturnType<typeof setTimeout> | undefined;

  const done = new Promise<void>((resolve) => {
    finish = () => {
      clearTimeout(guard);
      resolve();
    };
    let i = 0;
    const next = () => {
      clearTimeout(guard);
      if (stopped || i >= sentences.length) return finish();
      const sentence = sentences[i++];
      const index = i;
      // Advance only once per sentence, whichever of end / error / guard comes first.
      const advance = () => {
        if (index === i) next();
      };
      const u = new SpeechSynthesisUtterance(sentence);
      if (voice) u.voice = voice;
      u.lang = voice?.lang ?? "en-GB";
      u.rate = 0.95;
      u.onend = advance;
      u.onerror = advance;
      // Some browsers occasionally never fire onend — don't let the test hang.
      guard = setTimeout(advance, 4000 + sentence.split(/\s+/).length * 600);
      synth.speak(u);
    };
    next();
  });

  return {
    done,
    stop: () => {
      stopped = true;
      synth.cancel();
      finish();
    },
  };
}
