import type { Metadata } from "next";
import { connection } from "next/server";
import { aiEnabled } from "@/lib/ai";
import { PageHeader } from "@/components/page-header";
import { ClientOnly } from "@/components/client-only";
import { SpeakingPractice } from "./speaking-practice";

export const metadata: Metadata = { title: "Speaking practice" };

export default async function NewSpeakingPage() {
  await connection();
  return (
    <>
      <PageHeader
        title="Speaking practice"
        description="Answer out loud. Your words are transcribed live so they can be assessed."
      />
      <ClientOnly fallback={<div className="h-96 animate-pulse rounded-xl bg-muted" />}>
        <SpeakingPractice aiOn={aiEnabled()} />
      </ClientOnly>
    </>
  );
}
