import type { Metadata } from "next";
import { connection } from "next/server";
import { verifySession } from "@/lib/dal";
import { GRAMMAR_LESSONS, publicExercise } from "@/lib/grammar";
import { GRAMMAR_UNITS } from "@/lib/grammar/units";
import { withPageSuspense } from "@/components/page-boundary";
import { PageHeader } from "@/components/page-header";
import { PlacementCheck, type PlacementItem } from "./placement-check";

export const metadata: Metadata = { title: "Grammar check" };

async function GrammarCheckPage() {
  await connection();
  await verifySession();
  // One multiple-choice question per lesson: the second one, so the check
  // does not simply repeat the first question of each practice.
  const items: PlacementItem[] = GRAMMAR_LESSONS.flatMap((l) => {
    const chooseIdx = l.exercises.flatMap((e, i) => (e.kind === "choose" ? [i] : []));
    const index = chooseIdx[1] ?? chooseIdx[0];
    if (index == null) return [];
    const ex = publicExercise(l.exercises[index], index);
    if (ex.kind !== "choose") return [];
    return [
      {
        slug: l.slug,
        index,
        lesson: l.title,
        unit: `Unit ${l.unit} · ${GRAMMAR_UNITS[l.unit].title}`,
        prompt: ex.prompt,
        options: ex.options,
      },
    ];
  });

  return (
    <>
      <PageHeader
        back={{ href: "/grammar", label: "Grammar" }}
        title="Grammar check"
        description={`${items.length} quick questions, one from each lesson. About ${Math.ceil(items.length / 4)} minutes. Your answers are not saved; the result shows which lessons to study first.`}
      />
      <PlacementCheck items={items} />
    </>
  );
}

export default withPageSuspense(GrammarCheckPage);
