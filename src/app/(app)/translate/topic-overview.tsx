"use client";

import Link from "next/link";
import { ArrowRight, Check, History, Shuffle, type LucideIcon } from "lucide-react";
import type { TranslateLevel, TranslateProgress, TranslateTopic } from "@/lib/translate/types";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type TopicSummary = {
  key: TranslateTopic;
  title: string;
  bnTitle: string;
  blurb: string;
  level: TranslateLevel;
  ids: string[];
};

const LEVELS: { level: TranslateLevel; title: string; blurb: string }[] = [
  { level: "basic", title: "Basic", blurb: "Short everyday sentences: simple tenses and common words." },
  { level: "intermediate", title: "Intermediate", blurb: "Longer sentences with perfect tenses, modals, passives and conditionals." },
  { level: "advanced", title: "Band 7+", blurb: "Complex sentences on IELTS topics, for Speaking and Writing." },
];

export function TopicOverview({ progress, topics }: { progress: TranslateProgress; topics: TopicSummary[] }) {
  const count = (ids: string[], status: "right" | "missed") => ids.filter((id) => progress[id] === status).length;

  const all = topics.flatMap((t) => t.ids);
  const right = count(all, "right");
  const missed = count(all, "missed");
  // Next: the first topic that is started but not finished, else the first not finished.
  const started = (t: TopicSummary) => count(t.ids, "right") + count(t.ids, "missed") > 0;
  const finished = (t: TopicSummary) => count(t.ids, "right") === t.ids.length;
  const next = topics.find((t) => started(t) && !finished(t)) ?? topics.find((t) => !finished(t)) ?? topics[0];
  const nextRight = count(next.ids, "right");

  return (
    <div className="flex flex-col gap-8">
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-primary/75 p-6 text-primary-foreground shadow-sm md:p-7">
        <div className="relative flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0">
            <p className="text-sm font-medium opacity-85">{started(next) ? "Continue" : "Start here"}</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight">{next.title}</h2>
            <p className="mt-1 text-sm opacity-85">
              <span lang="bn">{next.bnTitle}</span> · {nextRight} of {next.ids.length} correct
            </p>
          </div>
          <Link
            href={`/translate/${next.key}`}
            className={cn(buttonVariants({ size: "lg", variant: "secondary" }), "shrink-0")}
          >
            {started(next) ? "Continue" : "Start"} <ArrowRight />
          </Link>
        </div>
        <div className="relative mt-6">
          <div className="flex justify-between text-xs opacity-85 tabular-nums">
            <span>Overall</span>
            <span>
              {right} / {all.length} sentences
            </span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-primary-foreground/20">
            <div className="h-full rounded-full bg-primary-foreground" style={{ width: `${(right / all.length) * 100}%` }} />
          </div>
        </div>
      </section>

      <div className="grid gap-3 sm:grid-cols-2">
        <Tile
          href="/translate/mix"
          icon={Shuffle}
          title="Mixed practice"
          text="10 sentences from every topic, at random."
        />
        <Tile
          href="/translate/review"
          icon={History}
          title="Review"
          text={missed ? "Sentences whose answer you revealed." : "Revealed answers come back here."}
          badge={missed || undefined}
        />
      </div>

      {LEVELS.map(({ level, title, blurb }) => (
        <section key={level} className="flex flex-col gap-3">
          <div>
            <h2 className="text-lg font-semibold">{title}</h2>
            <p className="text-sm text-muted-foreground">{blurb}</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {topics
              .filter((t) => t.level === level)
              .map((t) => {
                const r = count(t.ids, "right");
                const m = count(t.ids, "missed");
                const done = r === t.ids.length;
                return (
                  <li key={t.key}>
                    <Link
                      href={`/translate/${t.key}`}
                      className="group flex h-full flex-col gap-3 rounded-xl border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-muted/40"
                    >
                      <div className="min-w-0">
                        <p className="flex items-center gap-1.5 font-medium">
                          {t.title}
                          {done && <Check className="size-4 text-success" aria-label="All correct" />}
                        </p>
                        <p lang="bn" className="text-sm text-muted-foreground">
                          {t.bnTitle}
                        </p>
                        <p className="mt-1 text-sm text-muted-foreground">{t.blurb}</p>
                      </div>
                      <div className="mt-auto">
                        <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                          <div className="h-full rounded-full bg-success" style={{ width: `${(r / t.ids.length) * 100}%` }} />
                        </div>
                        <p className="mt-1.5 flex justify-between text-xs text-muted-foreground tabular-nums">
                          <span>
                            {r} / {t.ids.length} correct
                          </span>
                          {m > 0 && <span className="text-warning">{m} to review</span>}
                        </p>
                      </div>
                    </Link>
                  </li>
                );
              })}
          </ul>
        </section>
      ))}

      <p className="text-xs text-muted-foreground">
        Your progress is saved to your account. Answers are marked by matching them with several correct
        translations, so if yours is right but different, press “My answer was also correct”.
      </p>
    </div>
  );
}

function Tile({
  href,
  icon: Icon,
  title,
  text,
  badge,
}: {
  href: string;
  icon: LucideIcon;
  title: string;
  text: string;
  badge?: number;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-xl border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-muted/40"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2 font-medium">
          {title}
          {badge !== undefined && (
            <span className="rounded-full bg-warning/15 px-2 py-0.5 text-xs font-medium text-warning tabular-nums">
              {badge}
            </span>
          )}
        </span>
        <span className="block text-sm text-muted-foreground">{text}</span>
      </span>
      <ArrowRight className="size-4 text-muted-foreground" />
    </Link>
  );
}
