import type { Metadata } from "next";
import { connection } from "next/server";
import { getAiConfig } from "@/lib/ai-config";
import { verifySession } from "@/lib/dal";
import { PageHeader } from "@/components/page-header";
import { ClientOnly } from "@/components/client-only";
import { MockTest } from "./mock-test";
import { getMockExam } from "@/lib/mock-exams";
import { notFound } from "next/navigation";

export const metadata: Metadata = { title: "Mock speaking test" };

export default async function MockTestPage({ searchParams }: {
  searchParams: Promise<{ mock?: string }>;
}) {
  await connection();
  const { userId } = await verifySession();
  const aiOn = Boolean(await getAiConfig(userId));
  const { mock } = await searchParams;
  const catalogMock = mock === undefined ? null : getMockExam(Number(mock), "academic");
  if (mock !== undefined && !catalogMock) notFound();
  return (
    <>
      <PageHeader
        back={{ href: catalogMock ? "/exam" : "/speaking", label: catalogMock ? "Mock tests" : "Speaking" }}
        title={catalogMock ? `${catalogMock.title}: Speaking` : "Mock speaking test"}
        description="A full Part 1–2–3 test with an AI examiner who talks to you."
      />
      <ClientOnly fallback={<div className="h-96 animate-pulse rounded-xl bg-muted" />}>
        <MockTest aiOn={aiOn} mockId={catalogMock?.id} />
      </ClientOnly>
    </>
  );
}
