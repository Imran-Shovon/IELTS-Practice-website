import type { Metadata } from "next";
import { connection } from "next/server";
import { verifySession } from "@/lib/dal";
import { TOPIC_ORDER, TRANSLATE_ITEMS, TRANSLATE_TOPICS, getTranslateProgress } from "@/lib/translate";
import { withPageSuspense } from "@/components/page-boundary";
import { PageHeader } from "@/components/page-header";
import { TopicOverview, type TopicSummary } from "./topic-overview";

export const metadata: Metadata = { title: "Bangla to English" };

async function TranslatePage() {
  await connection();
  const { userId } = await verifySession();
  const topics: TopicSummary[] = TOPIC_ORDER.map((key) => ({
    key,
    ...TRANSLATE_TOPICS[key],
    ids: TRANSLATE_ITEMS.filter((i) => i.topic === key).map((i) => i.id),
  }));
  const progress = await getTranslateProgress(userId);

  return (
    <>
      <PageHeader
        title="Bangla to English"
        description={`Translate ${TRANSLATE_ITEMS.length} Bangla sentences into English, from everyday basics to IELTS essay sentences. Each answer is checked straight away.`}
      />
      <TopicOverview progress={progress} topics={topics} />
    </>
  );
}

export default withPageSuspense(TranslatePage);
