import type { Metadata } from "next";
import { connection } from "next/server";
import { aiEnabled } from "@/lib/ai";
import { PageHeader } from "@/components/page-header";
import { ClientOnly } from "@/components/client-only";
import { WritingPractice } from "./writing-practice";

export const metadata: Metadata = { title: "Writing practice" };

export default async function NewWritingPage() {
  await connection(); // read env at request time
  return (
    <>
      <PageHeader
        title="Writing practice"
        description="Write under exam conditions: timed, no spell-check."
      />
      <ClientOnly fallback={<div className="h-96 animate-pulse rounded-xl bg-muted" />}>
        <WritingPractice aiOn={aiEnabled()} />
      </ClientOnly>
    </>
  );
}
