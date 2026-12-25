import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { verifySession } from "@/lib/dal";
import { TOPIC_ORDER, TRANSLATE_ITEMS, TRANSLATE_TOPICS, getTranslateProgress, isTopic, itemsForTopic } from "@/lib/translate";
import { withPageSuspense } from "@/components/page-boundary";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { TranslatePractice } from "../translate-practice";

type Props = { params: Promise<{ topic: string }> };

const SPECIAL = {
  mix: { title: "Mixed practice", description: "Sentences from every topic, picked at random." },
  review: { title: "Review", description: "Sentences whose answer you revealed. Get them right to clear them." },
} as const;

const LEVEL_LABEL = { basic: "Basic", intermediate: "Intermediate", advanced: "Band 7+" } as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic } = await params;
  const title = isTopic(topic) ? TRANSLATE_TOPICS[topic].title : topic in SPECIAL ? SPECIAL[topic as keyof typeof SPECIAL].title : null;
  return { title: title ? `${title} · Bangla to English` : "Bangla to English" };
}

async function TranslateTopicPage({ params }: Props) {
  await connection();
  const { userId } = await verifySession();
  const { topic } = await params;
  const back = { href: "/translate", label: "Bangla to English" };
  const progress = await getTranslateProgress(userId);

  if (topic === "mix" || topic === "review") {
    const titles = Object.fromEntries(TOPIC_ORDER.map((t) => [t, TRANSLATE_TOPICS[t].title]));
    return (
      <>
        <PageHeader back={back} title={SPECIAL[topic].title} description={SPECIAL[topic].description} />
        <TranslatePractice initialProgress={progress} items={TRANSLATE_ITEMS} mode={topic} topicTitles={titles} />
      </>
    );
  }
  if (!isTopic(topic)) notFound();

  const meta = TRANSLATE_TOPICS[topic];
  return (
    <>
      <PageHeader
        back={back}
        title={meta.title}
        description={
          <>
            <span lang="bn">{meta.bnTitle}</span> · {meta.blurb}
          </>
        }
      >
        <Badge variant="secondary">{LEVEL_LABEL[meta.level]}</Badge>
      </PageHeader>
      <TranslatePractice key={topic} initialProgress={progress} items={itemsForTopic(topic)} mode="topic" />
    </>
  );
}

export default withPageSuspense(TranslateTopicPage);
