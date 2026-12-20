// Original practice prompts written in the IELTS Academic style.

export const WRITING_TASK1 = [
  `The table below shows the percentage of households with internet access in four countries in 2005, 2012 and 2020.

| Country | 2005 | 2012 | 2020 |
|---|---|---|---|
| Canada | 64% | 83% | 94% |
| Brazil | 13% | 40% | 71% |
| Japan | 57% | 86% | 91% |
| India | 2% | 10% | 43% |

Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.`,
  `The line graph describes the average number of daily passengers (in thousands) using three forms of public transport in a city between 2000 and 2020.

- Bus: 120 (2000), 110 (2005), 95 (2010), 90 (2015), 70 (2020)
- Metro: 40 (2000), 65 (2005), 100 (2010), 140 (2015), 150 (2020)
- Tram: 30 (2000), 28 (2005), 35 (2010), 45 (2015), 60 (2020)

Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.`,
  `The bar chart shows how adults in one country spent their leisure time on an average weekday in 1990 and 2020 (hours per day).

- Watching TV: 2.8 (1990), 1.6 (2020)
- Using smartphones/online: 0 (1990), 2.9 (2020)
- Reading: 0.9 (1990), 0.4 (2020)
- Exercise and sport: 0.4 (1990), 0.6 (2020)
- Socialising in person: 1.5 (1990), 0.8 (2020)

Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.`,
  `The pie charts show the sources of electricity generation in a country in 2000 and 2022.

2000 — Coal 52%, Natural gas 21%, Nuclear 18%, Hydro 7%, Wind & solar 2%
2022 — Coal 19%, Natural gas 34%, Nuclear 15%, Hydro 8%, Wind & solar 24%

Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.`,
  `The diagram describes the process of recycling glass bottles.

Stages: 1) Used bottles are collected from homes and collection points → 2) Taken by truck to a recycling plant → 3) Sorted by colour (clear, green, brown) → 4) Washed to remove labels and dirt → 5) Crushed into small pieces called "cullet" → 6) Melted in a furnace at about 1,500°C → 7) Moulded into new bottles → 8) Filled and delivered to shops.

Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.`,
  `The two maps show a coastal village in 1995 and today.

1995: a small fishing harbour, a row of fishermen's cottages along the beach, farmland to the north, one road connecting to the main highway, a forest to the east.
Today: the harbour has become a marina for yachts; the cottages have been replaced by hotels and restaurants; the farmland is now a golf course and car park; a second road and a roundabout have been added; half of the forest has been cleared for holiday apartments.

Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.`,
];

import { CUE_CARDS_MORE } from "./speaking/cue-cards";
import { PART1_MORE, PART3_MORE } from "./speaking/part1-3";
import { task2A } from "./task2/prompts-a";
import { task2B } from "./task2/prompts-b";

const T2_SUFFIX = "\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.";

export const WRITING_TASK2 = [
  `Some people believe that university education should be free for all students, while others think students should pay for their own studies.

Discuss both views and give your own opinion.`,
  `In many countries, people are spending more time working from home.

Do the advantages of this trend outweigh the disadvantages?`,
  `Some people think that governments should invest more in public transport, while others believe building more roads is a better solution to traffic congestion.

Discuss both views and give your own opinion.`,
  `Children today spend a large amount of time on smartphones and tablets.

What problems does this cause? What can be done to solve these problems?`,
  `Many people believe that international tourism has a negative effect on local cultures and the environment.

To what extent do you agree or disagree?`,
  `Some people say that the best way to reduce crime is to give longer prison sentences. Others believe there are better ways.

Discuss both views and give your own opinion.`,
  `In some countries, the number of people choosing to live alone is increasing.

Why is this happening? Is this a positive or negative development?`,
  `Scientific research should be carried out and controlled by governments rather than private companies.

To what extent do you agree or disagree?`,
  `It is more important for schools to teach practical skills such as cooking and managing money than academic subjects like history and literature.

To what extent do you agree or disagree?`,
  `Advertising encourages people to buy things they do not really need.

To what extent do you agree or disagree?`,
  `Some people believe that wealthy nations should share their wealth with poorer countries by providing financial aid. Others think the money should be spent at home.

Discuss both views and give your own opinion.`,
  `Climate change is now a serious problem. Some people think individuals can do little about it and only governments and large companies can make a difference.

To what extent do you agree or disagree?`,
  ...task2A.map((t) => t.prompt),
  ...task2B.map((t) => t.prompt),
].map((p) => p + T2_SUFFIX);

const TYPE_LABEL = {
  opinion: "Opinion essay",
  discussion: "Discuss both views",
  advantages: "Advantages & disadvantages",
  problem: "Problem & solution",
  "two-part": "Two-part question",
} as const;

/** Essay type for the newer prompts, keyed by full prompt text. */
export const TASK2_TYPE = new Map<string, string>(
  [...task2A, ...task2B].map((t) => [t.prompt + T2_SUFFIX, TYPE_LABEL[t.type]]),
);

export const SPEAKING_PART1 = [
  "Do you work or are you a student? What do you like most about it?",
  "Where is your hometown? What is special about it?",
  "Do you live in a house or an apartment? Which room do you like most?",
  "How often do you use public transport? Why?",
  "What kind of music do you like? Has your taste changed since you were a child?",
  "Do you like cooking? What do you usually cook?",
  "How do you usually spend your weekends?",
  "Do you prefer reading books or watching films? Why?",
  "How often do you go shopping? Do you prefer shopping online or in stores?",
  "Do you like the weather where you live? Why or why not?",
  "What do you usually do to relax?",
  "Did you enjoy studying science at school?",
  "How important is your mobile phone to you?",
  "Do you like spending time outdoors? What do you do?",
  "Have you ever learned to play a musical instrument?",
  "Do you prefer mornings or evenings? Why?",
  ...PART1_MORE,
];

export const SPEAKING_PART2 = [
  `Describe a skill you learned that you think is very useful.
You should say:
• what the skill is
• when and how you learned it
• how often you use it
and explain why you think it is useful.`,
  `Describe a place you visited that you would like to go back to.
You should say:
• where it is
• when you went there and who you went with
• what you did there
and explain why you would like to go back.`,
  `Describe a person who has had an important influence on your life.
You should say:
• who this person is
• how you know them
• what they have done
and explain why they have influenced you so much.`,
  `Describe a time when you had to make a difficult decision.
You should say:
• what the decision was
• when you made it
• what options you had
and explain how you felt about the result.`,
  `Describe a book or film that made you think deeply.
You should say:
• what it was
• when you read or watched it
• what it was about
and explain why it made you think.`,
  `Describe a piece of technology you find difficult to live without.
You should say:
• what it is
• how long you have had it
• what you use it for
and explain why it is so important to you.`,
  `Describe a festival or celebration that is important in your country.
You should say:
• what it is and when it happens
• how people prepare for it
• what people do during it
and explain why it is important.`,
  `Describe a goal you hope to achieve in the future.
You should say:
• what the goal is
• when you decided on it
• what you are doing to achieve it
and explain why this goal matters to you.`,
  ...CUE_CARDS_MORE,
];

export const SPEAKING_PART3 = [
  "Why do you think some people find it hard to learn new skills as adults?",
  "Do you think schools prepare young people well enough for working life?",
  "How has technology changed the way people communicate with each other?",
  "Should governments do more to protect historic buildings? Why?",
  "Why do people in cities often feel lonely, even though they are surrounded by others?",
  "What are the advantages and disadvantages of tourism for local communities?",
  "Do you think people today have a better work–life balance than in the past?",
  "How important is it for children to read books rather than use digital media?",
  "Who should be responsible for protecting the environment: individuals or governments?",
  "Why do some traditional festivals become less popular over time?",
  "Is it better to make important decisions alone or with advice from others?",
  "How might the way people shop change in the next twenty years?",
  ...PART3_MORE,
];

export const MISTAKE_QUESTION_TYPES: Record<string, string[]> = {
  listening: [
    "Form / note completion",
    "Multiple choice",
    "Map / plan labelling",
    "Matching",
    "Sentence completion",
    "Spelling / numbers",
  ],
  reading: [
    "True / False / Not Given",
    "Yes / No / Not Given",
    "Matching headings",
    "Matching information",
    "Multiple choice",
    "Sentence / summary completion",
    "Short answer",
    "Time management",
  ],
  writing: [
    "Task 1 overview",
    "Task 1 data accuracy",
    "Task 2 task response",
    "Paragraphing / cohesion",
    "Grammar",
    "Vocabulary / spelling",
    "Word count / timing",
  ],
  speaking: ["Fluency / hesitation", "Grammar", "Vocabulary range", "Pronunciation", "Answer too short"],
  vocabulary: ["Collocation", "Word form", "Spelling", "Meaning confusion"],
};

export function pickRandom<T>(list: readonly T[], exclude?: T): T {
  const pool = list.length > 1 && exclude !== undefined ? list.filter((x) => x !== exclude) : list;
  return pool[Math.floor(Math.random() * pool.length)];
}
