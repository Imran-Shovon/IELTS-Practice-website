import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { and, eq } from "drizzle-orm";
import { ArrowRight, Dumbbell, Lightbulb, Search } from "lucide-react";
import { db } from "@/db";
import { vocabulary } from "@/db/schema";
import { verifySession } from "@/lib/dal";
import { LEARNED_INTERVAL } from "@/lib/srs";
import { IDIOMS, IDIOM_THEMES, THEME_ORDER, type IdiomTheme } from "@/lib/idioms";
import { withPageSuspense } from "@/components/page-boundary";
import { PageHeader } from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ScrollActiveChip } from "./scroll-active";
import { IdiomCard } from "./idiom-card";
import { THEME_STYLE, tint } from "./theme-style";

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

  const searchForm = (
    <form action="/idioms" className="flex gap-2" role="search">
      {theme && <input type="hidden" name="theme" value={theme} />}
      {use && <input type="hidden" name="use" value={use} />}
      <label className="relative flex-1">
        <span className="sr-only">Search idioms</span>
        <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <input
          name="q"
          defaultValue={q}
          placeholder={theme ? `Search ${IDIOM_THEMES[theme].title.toLowerCase()}` : "Search 400 idioms or meanings"}
          className="h-10 w-full rounded-lg border border-input bg-card pr-3 pl-9 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm"
        />
      </label>
      <button type="submit" className={buttonVariants({ variant: "outline", className: "h-10" })}>
        Search
      </button>
    </form>
  );

  const tips = (
    <div className="h-full rounded-2xl border bg-card p-5">
      <h2 className="flex items-center gap-2 font-semibold">
        <Lightbulb className="size-4 text-primary" aria-hidden /> How idioms raise your band
      </h2>
      <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-3">
        <div>
          <dt className="font-medium">Speaking</dt>
          <dd className="text-muted-foreground">
            Band 7 asks for “less common and idiomatic vocabulary”. One or two per answer is enough.
          </dd>
        </div>
        <div>
          <dt className="font-medium">Writing</dt>
          <dd className="text-muted-foreground">
            Most idioms are too informal for essays. Use only the ones marked <em>Safe in Writing</em>.
          </dd>
        </div>
        <div>
          <dt className="font-medium">Use them well</dt>
          <dd className="text-muted-foreground">
            A forced idiom loses marks. Change <em>my/your</em> to fit your sentence.
          </dd>
        </div>
      </dl>
    </div>
  );

  // ---------- Home: the ten themes ----------
  if (browsing)
    return (
      <>
        <PageHeader
          title="Idioms & phrases"
          description="400 natural idioms in 10 themes, each with a Bangla meaning and an IELTS example. Pick a theme, add the idioms you like to your flashcards, then practise."
        >
          <Link href="/idioms/practice" className={buttonVariants()}>
            <Dumbbell /> Practise
          </Link>
        </PageHeader>

        <section className="mb-6 grid gap-4 lg:grid-cols-[1fr_20rem]">
          <div className="hidden lg:block">{tips}</div>
          <div className="grid grid-cols-3 content-center gap-2 rounded-2xl border bg-card p-5 lg:grid-cols-1 lg:gap-2">
            <Stat label="Idioms" value={IDIOMS.length} />
            <Stat label="In my flashcards" value={inCards.length} href={inCards.length ? "/idioms?mine=1" : undefined} />
            <Stat label="Learned" value={learned} />
          </div>
        </section>

        <div className="mb-5">{searchForm}</div>

        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {THEME_ORDER.map((t) => {
            const list = IDIOMS.filter((i) => i.theme === t);
            const added = list.filter((i) => myCards.has(i.key)).length;
            const { icon: Icon, color } = THEME_STYLE[t];
            return (
              <li key={t}>
                <Link
                  href={`/idioms?theme=${t}`}
                  className="group flex h-full gap-4 rounded-2xl border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-sm"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl" style={tint(color)}>
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="flex items-center justify-between gap-2 font-semibold">
                      {IDIOM_THEMES[t].title}
                      <ArrowRight
                        className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                        aria-hidden
                      />
                    </span>
                    <span className="text-sm text-muted-foreground">{IDIOM_THEMES[t].blurb}</span>
                    <span className="mt-auto flex items-center gap-2 pt-2 text-xs text-muted-foreground tabular-nums">
                      <span>{list.length} idioms</span>
                      <span aria-hidden>·</span>
                      <span>{list.filter((i) => i.use === "both").length} for Writing</span>
                      {added > 0 && (
                        <>
                          <span aria-hidden>·</span>
                          <span className="font-medium text-primary">{added} saved</span>
                        </>
                      )}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-6 lg:hidden">{tips}</div>
      </>
    );

  // ---------- A theme, a search or a filter ----------
  const style = theme ? THEME_STYLE[theme] : null;
  return (
    <>
      <PageHeader
        back={{ href: "/idioms", label: "All themes" }}
        title={theme ? IDIOM_THEMES[theme].title : mineOnly ? "My idioms" : "Search idioms"}
        description={
          theme
            ? `${IDIOM_THEMES[theme].blurb} 40 idioms, ${IDIOMS.filter((i) => i.theme === theme && i.use === "both").length} of them safe in Writing.`
            : mineOnly
              ? "The idioms you added to your flashcards. They come back in your Vocabulary reviews."
              : "Results from all ten themes."
        }
      >
        <Link href={mineOnly && !theme ? "/idioms/practice?mine=1" : practiceHref} className={buttonVariants()}>
          <Dumbbell /> Practise {theme ? "this theme" : mineOnly ? "these" : ""}
        </Link>
      </PageHeader>

      {theme && (
        <>
          <ScrollActiveChip selector="nav[data-chips]" />
          <nav
            data-chips
            aria-label="Themes"
            className="-mx-1 mb-4 flex gap-2 overflow-x-auto px-1 pb-1 sm:flex-wrap sm:overflow-visible"
          >
            {THEME_ORDER.map((t) => {
              const { icon: Icon, color } = THEME_STYLE[t];
              const active = theme === t;
              return (
                <Link
                  key={t}
                  href={href({ theme: t, q: "" })}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm whitespace-nowrap",
                    active ? "border-foreground/20 bg-foreground text-background" : "bg-card hover:bg-muted",
                  )}
                >
                  <Icon className="size-3.5" style={active ? undefined : { color }} aria-hidden />
                  {IDIOM_THEMES[t].title}
                </Link>
              );
            })}
          </nav>
        </>
      )}

      <div className="mb-4 flex flex-col gap-3 rounded-2xl border bg-card p-3 md:flex-row md:items-center">
        <div className="md:flex-1">{searchForm}</div>
        <div className="flex flex-wrap gap-1 rounded-lg bg-muted p-1" role="group" aria-label="Show">
          {USE_FILTERS.map((f) => (
            <Segment key={f.value} href={href({ use: f.value })} active={use === f.value}>
              {f.label}
            </Segment>
          ))}
          <Segment href={href({ mine: mineOnly ? "" : "1" })} active={mineOnly}>
            Saved ({inCards.length})
          </Segment>
        </div>
      </div>

      <p className="mb-3 flex items-center gap-2 text-sm text-muted-foreground" aria-live="polite">
        {style && <style.icon className="size-4" style={{ color: style.color }} aria-hidden />}
        {shown.length} idiom{shown.length === 1 ? "" : "s"}
        {q ? ` matching “${q}”` : ""}
        {use === "writing" ? " safe in Writing" : use === "speaking" ? " for Speaking" : ""}
        {mineOnly ? " in your flashcards" : ""}
      </p>

      {shown.length === 0 ? (
        <div className="rounded-2xl border border-dashed p-8 text-center text-sm text-muted-foreground">
          No idioms here yet.{" "}
          <Link href={href({ q: "", use: "", mine: "" })} className="font-medium text-primary hover:underline">
            Clear the filters
          </Link>
        </div>
      ) : (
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
      )}
    </>
  );
}

function Stat({ label, value, href }: { label: string; value: number; href?: string }) {
  const body = (
    <>
      <span className="block text-2xl font-semibold tabular-nums lg:inline lg:w-14 lg:text-xl">{value}</span>
      <span className="block text-xs text-muted-foreground lg:inline lg:text-sm">{label}</span>
    </>
  );
  return href ? (
    <Link href={href} className="rounded-lg hover:bg-muted lg:flex lg:items-baseline">
      {body}
    </Link>
  ) : (
    <div className="lg:flex lg:items-baseline">{body}</div>
  );
}

function Segment({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-md px-2.5 py-1.5 text-sm whitespace-nowrap transition-colors",
        active ? "bg-card font-medium shadow-sm" : "text-muted-foreground hover:text-foreground",
      )}
    >
      {children}
    </Link>
  );
}

export default withPageSuspense(IdiomsPage);
