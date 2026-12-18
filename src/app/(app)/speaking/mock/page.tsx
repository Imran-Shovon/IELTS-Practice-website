import type { Metadata } from "next";
import { connection } from "next/server";
import { aiEnabled } from "@/lib/ai";
import { PageHeader } from "@/components/page-header";
import { ClientOnly } from "@/components/client-only";
import { MockTest } from "./mock-test";

export const metadata: Metadata = { title: "Mock speaking test" };

export default async function MockTestPage() {
  await connection();
  return (
    <>
      <PageHeader
        back={{ href: "/speaking", label: "Speaking" }}
        title="Mock speaking test"
        description="A full Part 1–2–3 test with an AI examiner who talks to you."
      />
      <ClientOnly fallback={<div className="h-96 animate-pulse rounded-xl bg-muted" />}>
        <MockTest aiOn={aiEnabled()} />
      </ClientOnly>
    </>
  );
}
