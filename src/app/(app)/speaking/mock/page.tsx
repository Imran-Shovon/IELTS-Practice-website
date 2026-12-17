import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowLeft } from "lucide-react";
import { aiEnabled } from "@/lib/ai";
import { PageHeader } from "@/components/page-header";
import { ClientOnly } from "@/components/client-only";
import { MockTest } from "./mock-test";

export const metadata: Metadata = { title: "Mock speaking test" };

export default async function MockTestPage() {
  await connection();
  return (
    <>
      <Link href="/speaking" className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> Speaking
      </Link>
      <PageHeader
        title="Mock speaking test"
        description="A full Part 1–2–3 test with an AI examiner who talks to you."
      />
      <ClientOnly fallback={<div className="h-96 animate-pulse rounded-xl bg-muted" />}>
        <MockTest aiOn={aiEnabled()} />
      </ClientOnly>
    </>
  );
}
