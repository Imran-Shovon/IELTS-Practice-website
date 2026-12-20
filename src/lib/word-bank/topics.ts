export const TOPIC_LABELS = {
  argument: "Argument & linking",
  trends: "Task 1: trends & data",
  environment: "Environment",
  education: "Education",
  technology: "Technology",
  health: "Health",
  work: "Work & economy",
  society: "Society",
  government: "Government & law",
  cities: "Cities & transport",
  media: "Media",
  science: "Science",
  culture: "Culture & travel",
  food: "Food & farming",
  family: "Family & relationships",
  speaking: "Speaking: natural phrases",
} as const;
export type TopicKey = keyof typeof TOPIC_LABELS;
