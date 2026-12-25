/** "right": translated correctly (or marked right). "missed": the answer was revealed. */
export type ItemStatus = "right" | "missed";
export type TranslateProgress = Record<string, ItemStatus>;

export type TranslateLevel = "basic" | "intermediate" | "advanced";

export type TranslateItem = {
  /** The Bangla sentence, in Bangla script. */
  bn: string;
  /**
   * Accepted English translations. The first is the model answer shown to the
   * student; the rest are other natural, correct ways to say it.
   * Contractions (don't / do not), case, spacing and final punctuation are
   * normalised by the checker, so they need not be listed twice.
   */
  en: string[];
  /** Optional short tip on the grammar or word choice (English, Bangla allowed). */
  tip?: string;
};

export type TranslateTopic =
  | "daily-life"
  | "family-home"
  | "food-shopping"
  | "travel-places"
  | "study"
  | "work-money"
  | "health-sport"
  | "technology"
  | "environment-cities"
  | "society"
  | "speaking"
  | "writing";

export const TRANSLATE_TOPICS: Record<
  TranslateTopic,
  { title: string; bnTitle: string; blurb: string; level: TranslateLevel }
> = {
  "daily-life": { title: "Daily life", bnTitle: "দৈনন্দিন জীবন", blurb: "Routines, time, weather and simple habits.", level: "basic" },
  "family-home": { title: "Family and home", bnTitle: "পরিবার ও বাড়ি", blurb: "People, rooms, chores and relationships.", level: "basic" },
  "food-shopping": { title: "Food and shopping", bnTitle: "খাবার ও কেনাকাটা", blurb: "Meals, markets, prices and restaurants.", level: "basic" },
  "travel-places": { title: "Travel and places", bnTitle: "ভ্রমণ ও জায়গা", blurb: "Transport, directions, holidays and cities.", level: "basic" },
  study: { title: "Study and education", bnTitle: "পড়াশোনা ও শিক্ষা", blurb: "School, university, exams and learning.", level: "intermediate" },
  "work-money": { title: "Work and money", bnTitle: "কাজ ও অর্থ", blurb: "Jobs, offices, salaries and saving.", level: "intermediate" },
  "health-sport": { title: "Health and sport", bnTitle: "স্বাস্থ্য ও খেলাধুলা", blurb: "Illness, fitness, food and doctors.", level: "intermediate" },
  technology: { title: "Technology and media", bnTitle: "প্রযুক্তি ও গণমাধ্যম", blurb: "Phones, the internet, news and social media.", level: "intermediate" },
  "environment-cities": { title: "Environment and cities", bnTitle: "পরিবেশ ও শহর", blurb: "Pollution, climate, traffic and housing.", level: "advanced" },
  society: { title: "Society and government", bnTitle: "সমাজ ও সরকার", blurb: "Crime, poverty, culture and public policy.", level: "advanced" },
  speaking: { title: "Speaking answers", bnTitle: "স্পিকিং উত্তর", blurb: "Natural sentences for Speaking Parts 1–3.", level: "advanced" },
  writing: { title: "Writing sentences", bnTitle: "রাইটিং বাক্য", blurb: "Essay and Task 1 sentences with formal grammar.", level: "advanced" },
};
