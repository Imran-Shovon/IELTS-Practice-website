import { BookOpen, ChartLine, Mic, PenLine } from "lucide-react";
import { Brand } from "@/components/brand";

const FEATURES = [
  { icon: Mic, title: "Mock speaking tests", text: "An AI examiner runs Parts 1–3 out loud and grades the transcript." },
  { icon: PenLine, title: "Writing feedback", text: "Band estimates and corrections for Task 1 and Task 2." },
  { icon: BookOpen, title: "Vocabulary that sticks", text: "Spaced-repetition flashcards, a few minutes a day." },
  { icon: ChartLine, title: "Progress you can see", text: "Band trends, study streaks and a daily plan." },
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="grid flex-1 lg:grid-cols-[1.05fr_1fr]">
      <section className="relative hidden overflow-hidden bg-gradient-to-br from-[oklch(0.52_0.2_280)] to-[oklch(0.38_0.18_300)] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div aria-hidden className="pointer-events-none absolute -top-32 -left-24 size-96 rounded-full bg-white/10 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -right-20 -bottom-40 size-[28rem] rounded-full bg-black/10 blur-3xl" />
        <p className="relative flex items-center gap-2.5 text-lg font-semibold">
          <span className="grid size-9 place-items-center rounded-xl bg-white/15 font-bold ring-1 ring-white/25">7</span>
          IELTS Prep
        </p>
        <div className="relative max-w-md">
          <h2 className="text-3xl leading-tight font-semibold tracking-tight">Your whole IELTS preparation, in one calm place.</h2>
          <ul className="mt-8 flex flex-col gap-5">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-3.5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/12 ring-1 ring-white/20">
                  <Icon className="size-5" />
                </span>
                <span>
                  <span className="block font-medium">{title}</span>
                  <span className="block text-sm opacity-80">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-xs opacity-70">Built for steady daily practice toward your target band.</p>
      </section>

      <section className="flex items-center justify-center p-5 sm:p-10">
        <div className="w-full max-w-sm">
          <Brand className="mb-8 lg:hidden" href="/login" />
          {children}
        </div>
      </section>
    </main>
  );
}
