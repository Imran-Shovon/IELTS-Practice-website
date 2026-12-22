import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { and, eq } from "drizzle-orm";
import { ArrowRight, Lightbulb, Search } from "lucide-react";
import { db } from "@/db";
import { vocabulary } from "@/db/schema";
import { verifySession } from "@/lib/dal";
import { LEARNED_INTERVAL } from "@/lib/srs";
import { IDIOMS, IDIOM_THEMES, THEME_ORDER, type IdiomTheme } from "@/lib/idioms";
import { withPageSuspense } from "@/components/page-boundary";
import { PageHeader, StatTile } from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ScrollActiveChip } from "./scroll-active";
import { IdiomCard } from "./idiom-card";

export const metadata: Metadata = { title: "Idioms & phrases" };

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

const USE_FILTERS = [
  { value: "", label: "All" },
  { value: "writing", label: "Safe in Writing" },
  { value: "speaking", label: "Speaking only" },
] as const;

async function IdiomsPage({ searchParams }: Props) {
  await connection();
  const { userId } = await verifySession();
  const sp = await searchParams;
  const theme =
    typeof sp.theme === "string" && sp.theme in IDIOM_THEMES ? (sp.theme as IdiomTheme) : null;
  const q = typeof sp.q === "string" ? sp.q.trim().toLowerCase().slice(0, 60) : "";
  const use = sp.use === "writing" || sp.use === "speaking" ? sp.use : "";
  const mineOnly = sp.mine === "1";

  const mine = await db
    .select({ word: vocabulary.word, interval: vocabulary.intervalDays })
    .from(vocabulary)
    .where(and(eq(vocabulary.userId, userId), eq(vocabulary.topic, "idioms")));
  const myCards = new Map(mine.map((m) => [m.word.trim().toLowerCase(), m.interval]));
  const inCards = IDIOMS.filter((i) => myCards.has(i.key));
  const learned = inCards.filter((i) => (myCards.get(i.key) ?? 0) >= LEARNED_INTERVAL).length;

  const browsing = !theme && !q && !use && !mineOnly;
  const shown = IDIOMS.filter(
    (i) =>
      (!theme || i.theme === theme) &&
      (!use || (use === "writing" ? i.use === "both" : i.use === "speaking")) &&
      (!mineOnly || myCards.has(i.key)) &&
      (!q || i.key.includes(q) || i.meaning.toLowerCase().includes(q) || i.bn.includes(q)),
  );

  const href = (patch: Record<string, string>) => {
    const params = new URLSearchParams();
    const next = { theme: theme ?? "", q, use, mine: mineOnly ? "1" : "", ...patch };
    for (const [k, v] of Object.entries(next)) if (v) params.set(k, v);
    const s = params.toString();
    return s ? `/idioms?${s}` : "/idioms";
  };
  const practiceHref = theme ? `/idioms/practice?theme=${theme}` : "/idioms/practice";

  return (
    <>
      <PageHeader
        title="Idioms & phrases"
        description={`${IDIOMS.length} natural idioms and fixed phrases in ${THEME_ORDER.length} themes, each with a Bangla meaning and an IELTS example. Add the ones you like to your flashcards.`}
      >
        <Link href={practiceHref} className={buttonVariants()}>
          Practise{theme ? `: ${IDIOM_THEMES[theme].title}` : ""} <ArrowRight />
        </Link>
      </PageHeader>

      <div className="mb-6 grid grid-cols-3 gap-3">
        <StatTile label="Idioms" value={IDIOMS.length} />
        <StatTile label="In my flashcards" value={inCards.length} />
        <StatTile label="Learned" value={learned} tone={learned ? "good" : "default"} />
      </div>

      {browsing && (
        <Card className="mb-6">
          <CardContent className="flex gap-3 text-sm">
            <Lightbulb className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
            <div className="flex flex-col gap-1.5">
              <p className="font-medium">How idioms help your band score</p>
              <ul className="list-disc space-y-1 pl-4 text-muted-foreground">
                <li>
                  <span className="text-foreground">Speaking:</span> band 7 Lexical Resource asks for “some less common
                  and idiomatic vocabulary”. One or two idioms per answer, used naturally, is enough.
                </li>
                <li>
                  <span className="text-foreground">Writing:</span> most idioms are too informal for an essay. Use only
                  those marked <em>Safe in Writing</em>.
                </li>
                <li>
                  Change <em>my</em> or <em>your</em> to fit your sentence: “I have butterflies in my stomach”, “she
                  had butterflies in her stomach”.
                </li>
                <li>
                  A wrong or forced idiom loses marks. Learn a few well, with their examples, rather than many
                  badly.
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="mb-4 flex flex-col gap-3">
        <form action="/idioms" className="flex gap-2" role="search">
          {theme && <input type="hidden" name="theme" value={theme} />}
          {use && <input type="hidden" name="use" value={use} />}
          <label className="relative flex-1">
            <span className="sr-only">Search idioms</span>
            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <input
              name="q"
              defaultValue={q}
              placeholder="Search an idiom or a meaning"
              className="h-10 w-full rounded-lg border border-input bg-card pr-3 pl-9 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm"
            />
          </label>
          <button type="submit" className={buttonVariants({ variant: "outline", className: "h-10" })}>
            Search
          </button>
        </form>
        <ScrollActiveChip selector="nav[data-chips]" />
      <nav data-chips aria-label="Themes" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          <FilterLink href={href({ theme: "" })} active={!theme}>
            All themes
          </FilterLink>
          {THEME_ORDER.map((t) => (
            <FilterLink key={t} href={href({ theme: t })} active={theme === t}>
              {IDIOM_THEMES[t].title}
            </FilterLink>
          ))}
        </nav>
        <div className="flex flex-wrap gap-2" aria-label="Filters">
          {USE_FILTERS.map((f) => (
            <FilterLink key={f.value} href={href({ use: f.value })} active={use === f.value}>
              {f.label}
            </FilterLink>
          ))}
          <FilterLink href={href({ mine: mineOnly ? "" : "1" })} active={mineOnly}>
            In my flashcards ({inCards.length})
          </FilterLink>
        </div>
      </div>

      {browsing ? (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {THEME_ORDER.map((t) => {
            const list = IDIOMS.filter((i) => i.theme === t);
            const added = list.filter((i) => myCards.has(i.key)).length;
            return (
              <li key={t}>
                <Link
                  href={`/idioms?theme=${t}`}
                  className="flex h-full flex-col gap-1 rounded-xl border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-accent/40"
                >
                  <span className="font-medium">{IDIOM_THEMES[t].title}</span>
                  <span className="text-sm text-muted-foreground">{IDIOM_THEMES[t].blurb}</span>
                  <span className="mt-auto pt-2 text-xs text-muted-foreground tabular-nums">
                    {list.length} idioms · {list.filter((i) => i.use === "both").length} safe in Writing
                    {added > 0 && ` · ${added} in flashcards`}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <>
          <p className="mb-3 text-sm text-muted-foreground" aria-live="polite">
            {shown.length} idiom{shown.length === 1 ? "" : "s"}
            {theme ? ` in ${IDIOM_THEMES[theme].title}` : ""}
            {q ? ` matching “${q}”` : ""}.
          </p>
          <ul className="grid gap-3 lg:grid-cols-2">
            {shown.map((i) => (
              <li key={i.key}>
                <IdiomCard
                  idiom={{
                    key: i.key,
                    phrase: i.phrase,
                    meaning: i.meaning,
                    bn: i.bn,
                    example: i.example,
                    use: i.use,
                    tip: i.tip,
                    theme: theme ? undefined : IDIOM_THEMES[i.theme].title,
                  }}
                  inFlashcards={myCards.has(i.key)}
                />
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

function FilterLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "shrink-0 rounded-full border px-3 py-1.5 text-sm whitespace-nowrap transition-colors",
        active ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-muted",
      )}
    >
      {children}
    </Link>
  );
}

export default withPageSuspense(IdiomsPage);
