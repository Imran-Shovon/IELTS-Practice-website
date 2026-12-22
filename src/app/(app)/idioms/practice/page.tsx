import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { vocabulary } from "@/db/schema";
import { verifySession } from "@/lib/dal";
import { IDIOMS, IDIOM_THEMES, THEME_ORDER, type IdiomEntry, type IdiomTheme } from "@/lib/idioms";
import { withPageSuspense } from "@/components/page-boundary";
import { PageHeader } from "@/components/page-header";
import { cn } from "@/lib/utils";
import { ScrollActiveChip } from "../scroll-active";
import { IdiomQuiz, type QuizQuestion } from "./idiom-quiz";

export const metadata: Metadata = { title: "Idioms practice" };

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

const QUESTIONS = 10;

function shuffle<T>(list: T[]): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function makeQuestion(i: IdiomEntry, n: number, myCards: Set<string>): QuizQuestion {
  // Distractors come from the same theme, so they are plausible.
  const others = shuffle(IDIOMS.filter((o) => o.theme === i.theme && o.key !== i.key)).slice(0, 3);
  const canGap = new RegExp(escape(i.phrase), "i").test(i.example);
  const type = canGap && n % 2 === 1 ? "gap" : "meaning";
  const options = shuffle([i, ...others]);
  return {
    key: i.key,
    type,
    prompt: type === "gap" ? i.example.replace(new RegExp(escape(i.phrase), "i"), "_____") : i.phrase,
    options: options.map((o) => (type === "gap" ? o.phrase : o.meaning)),
    answer: options.indexOf(i),
    phrase: i.phrase,
    meaning: i.meaning,
    bn: i.bn,
    example: i.example,
    use: i.use,
    inFlashcards: myCards.has(i.key),
  };
}

async function IdiomPracticePage({ searchParams }: Props) {
  await connection();
  const { userId } = await verifySession();
  const sp = await searchParams;
  const theme = typeof sp.theme === "string" && sp.theme in IDIOM_THEMES ? (sp.theme as IdiomTheme) : null;
  const mineOnly = sp.mine === "1";

  const mine = await db
    .select({ word: vocabulary.word })
    .from(vocabulary)
    .where(and(eq(vocabulary.userId, userId), eq(vocabulary.topic, "idioms")));
  const myCards = new Set(mine.map((m) => m.word.trim().toLowerCase()));

  let pool = IDIOMS.filter((i) => (!theme || i.theme === theme) && (!mineOnly || myCards.has(i.key)));
  if (pool.length < 4) pool = IDIOMS.filter((i) => !theme || i.theme === theme);
  const picked = shuffle(pool).slice(0, QUESTIONS);
  const questions = picked.map((i, n) => makeQuestion(i, n, myCards));
  const seed = questions.map((q) => `${q.key}:${q.answer}`).join("|");

  const chip = (label: string, href: string, active: boolean) => (
    <Link
      key={href}
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "shrink-0 rounded-full border px-3 py-1.5 text-sm whitespace-nowrap transition-colors",
        active ? "border-foreground/20 bg-foreground text-background" : "bg-card hover:bg-muted",
      )}
    >
      {label}
    </Link>
  );

  return (
    <>
      <PageHeader
        back={{ href: theme ? `/idioms?theme=${theme}` : "/idioms", label: "Idioms & phrases" }}
        title="Idioms practice"
        description={`${questions.length} quick questions${theme ? ` from ${IDIOM_THEMES[theme].title}` : mineOnly ? " from your flashcards" : " from all themes"}: choose the meaning, or the idiom that fits the sentence.`}
      />
      <ScrollActiveChip selector="nav[data-chips]" />
      <nav data-chips aria-label="Choose questions from" className="-mx-1 mb-4 flex gap-2 overflow-x-auto px-1 pb-1 sm:flex-wrap sm:overflow-visible">
        {chip("All themes", "/idioms/practice", !theme && !mineOnly)}
        {myCards.size >= 4 && chip(`My flashcards (${myCards.size})`, "/idioms/practice?mine=1", mineOnly)}
        {THEME_ORDER.map((t) => chip(IDIOM_THEMES[t].title, `/idioms/practice?theme=${t}`, theme === t))}
      </nav>
      <IdiomQuiz key={seed} questions={questions} />
    </>
  );
}

export default withPageSuspense(IdiomPracticePage);
