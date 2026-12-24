import type { GrammarLesson } from "./types";

export const advancedLessonsA: GrammarLesson[] = [
  // ───────────────────────────── 1. Modal perfects ─────────────────────────────
  {
    slug: "modal-perfects",
    unit: 7,
    title: "Modal perfects: must have, might have, should have",
    summary: "Modal + have + past participle to guess about the past, criticise, and talk about regrets.",
    uses: [
      "Deduction about the past: must have (I'm sure it happened), can't / couldn't have (I'm sure it didn't), might / may / could have (perhaps it happened).",
      "Criticism and regret: should have / ought to have (it was the right thing, but it didn't happen); shouldn't have (it happened, but it was wrong).",
      "Unreal past ability: could have + past participle for something that was possible but did not happen.",
      "Needn't have + past participle: you did it, but it wasn't necessary. Didn't need to + verb: it wasn't necessary (usually you didn't do it).",
      "Builds on \"Modal verbs\": the modal keeps its meaning, and \"have + past participle\" moves it into the past.",
    ],
    form: [
      {
        label: "Certain (yes)",
        pattern: "must + have + past participle",
        example: "The bridge must have cost millions to build.",
      },
      {
        label: "Certain (no)",
        pattern: "can't / couldn't + have + past participle",
        example: "The survey can't have been accurate; only 20 people took part.",
      },
      {
        label: "Possible",
        pattern: "might / may / could + have + past participle",
        example: "The fall in sales may have been caused by the new tax.",
      },
      {
        label: "Criticism / regret",
        pattern: "should / ought to / shouldn't + have + past participle",
        example: "The government should have invested in rail decades ago.",
      },
      {
        label: "Unreal past ability",
        pattern: "could + have + past participle (+ but …)",
        example: "I could have studied abroad, but I chose to stay in Dhaka.",
      },
      {
        label: "Unnecessary action",
        pattern: "needn't + have + past participle  vs  didn't need to + base verb",
        example: "We needn't have hurried; the exam started late. / I didn't need to take a taxi, so I walked.",
      },
    ],
    bn: "অতীত সম্পর্কে অনুমান, সমালোচনা বা আফসোস বোঝাতে modal + have + past participle (V3) ব্যবহার হয়। must have = নিশ্চয়ই হয়েছিল, can't have = হতেই পারে না, might/may/could have = হয়তো হয়েছিল, should have = করা উচিত ছিল (কিন্তু করা হয়নি)। have-এর পরে সবসময় V3 বসে, কখনো V2 (went) বা had নয়।",
    examples: [
      "The sharp drop in 2009 must have been a result of the global financial crisis.",
      "Local authorities should have consulted residents before closing the park.",
      "The figures can't have been correct, because they add up to more than 100%.",
      "Some students may have misunderstood the question, which would explain the low scores.",
      "I could have taken a job in Chattogram, but I preferred to continue my studies.",
    ],
    mistakes: [
      {
        wrong: "They must have went home early.",
        right: "They must have gone home early.",
        why: "After \"have\" you need the past participle (gone), not the past simple (went).",
      },
      {
        wrong: "I should had done more practice tests.",
        right: "I should have done more practice tests.",
        why: "A modal is always followed by the base form \"have\", never \"had\".",
      },
      {
        wrong: "The data can have been wrong.",
        right: "The data could have been wrong. / The data can't have been right.",
        why: "For past possibility use could / might / may have; \"can have\" is only used in the negative (can't have).",
      },
      {
        wrong: "He mustn't have read the email.",
        right: "He can't have read the email.",
        why: "\"Mustn't\" means \"it is not allowed\"; for a negative deduction use can't / couldn't have.",
      },
    ],
    signals: ["I'm sure", "perhaps", "probably", "it was a mistake", "I regret", "it wasn't necessary"],
    ieltsTip:
      "In Speaking Part 3, modal perfects let you speculate about causes in the past: \"Older generations might have had fewer choices, so they must have valued stability more.\" In Writing Task 2, use \"should have\" to criticise past policy without sounding rude: \"Governments should have regulated plastic packaging much earlier.\" Examiners reward this accurate, flexible use of modals at band 7+.",
    exercises: [
      {
        kind: "choose",
        prompt: "Production fell sharply in March, the month the factory was closed. The closure ___ affected output.",
        options: ["must have", "can have", "needn't have", "ought to have"],
        answer: 0,
        explain: "The evidence makes us sure, so we use \"must have\" for a confident deduction.",
      },
      {
        kind: "gap",
        prompt: "He failed because he started revising the night before. He ___ (should / start) much earlier.",
        answers: ["should have started", "should've started"],
        explain: "Criticism of a past action that didn't happen takes should + have + past participle.",
      },
      {
        kind: "correct",
        prompt: "The government must have went through a difficult period in the 1990s.",
        answers: ["The government must have gone through a difficult period in the 1990s.", "The government must've gone through a difficult period in the 1990s."],
        explain: "After \"have\" use the past participle \"gone\", not \"went\".",
      },
      {
        kind: "order",
        words: ["The", "results", "can't", "have", "been", "accurate."],
        answers: ["The results can't have been accurate.", "The results cannot have been accurate."],
        explain: "\"Can't have + past participle\" means we are sure something was not true.",
      },
      {
        kind: "choose",
        prompt: "My friend offered me a lift, so I ___ book a taxi, and I didn't.",
        options: ["needn't have", "mustn't", "didn't need to", "couldn't have"],
        answer: 2,
        explain: "\"Didn't need to + base verb\" means it wasn't necessary, and here the person didn't do it.",
      },
      {
        kind: "gap",
        prompt: "We ___ (needn't / buy) so much food — half of it was thrown away.",
        answers: ["needn't have bought", "need not have bought"],
        explain: "They bought the food, but it wasn't necessary: needn't + have + past participle.",
      },
      {
        kind: "rewrite",
        prompt: "I'm sure the city council spent a lot of money on the new bridge.",
        instruction: "Rewrite with \"must have\", starting with \"The city council\".",
        answers: [
          "The city council must have spent a lot of money on the new bridge.",
          "The city council must've spent a lot of money on the new bridge.",
        ],
        explain: "\"I'm sure + past\" becomes must + have + past participle.",
      },
      {
        kind: "rewrite",
        prompt: "It was a mistake for them to ignore the warning signs.",
        instruction: "Begin with \"They\" and use \"should\".",
        answers: [
          "They shouldn't have ignored the warning signs.",
          "They should not have ignored the warning signs.",
        ],
        explain: "Criticism of something that did happen takes shouldn't + have + past participle.",
      },
      {
        kind: "correct",
        prompt: "She should had applied for the scholarship last year.",
        answers: [
          "She should have applied for the scholarship last year.",
          "She should've applied for the scholarship last year.",
        ],
        explain: "A modal is followed by \"have\", never \"had\".",
      },
      {
        kind: "choose",
        prompt: "I ___ got a higher score, but I ran out of time in the essay.",
        options: ["must have", "could have", "can have", "needn't have"],
        answer: 1,
        explain: "\"Could have + past participle\" shows a past possibility that did not happen.",
      },
      {
        kind: "correct",
        prompt: "He mustn't have seen the email, because he didn't reply.",
        answers: [
          "He can't have seen the email, because he didn't reply.",
          "He cannot have seen the email, because he didn't reply.",
          "He couldn't have seen the email, because he didn't reply.",
          "He could not have seen the email, because he didn't reply.",
          "He might not have seen the email, because he didn't reply.",
          "He may not have seen the email, because he didn't reply.",
        ],
        explain: "For a negative deduction use can't / couldn't have (or might / may not have if you are less sure), not mustn't.",
      },
      {
        kind: "order",
        words: ["The", "decline", "may", "have", "been", "caused", "by", "higher", "prices."],
        answers: ["The decline may have been caused by higher prices."],
        explain: "\"May have been + past participle\" is a careful, passive guess about a past cause.",
      },
    ],
  },

  // ───────────────────────────── 2. Hedging ─────────────────────────────
  {
    slug: "hedging",
    unit: 7,
    title: "Hedging and the impersonal passive",
    summary: "Sound careful and academic: It is believed that…, is said to…, tend to, is likely to.",
    uses: [
      "To report general opinion without naming who holds it: It is believed / thought / widely accepted / estimated that…",
      "To make a claim about a subject more formally: Subject + is said / thought / believed + to + base verb (present) or to have + past participle (past).",
      "To soften claims so they are not over-certain: tend to, appear to, seem to, is likely / unlikely to.",
      "To add caution with modal hedges (may, might, could) and adverbs (arguably, largely, to some extent).",
      "Builds on \"The passive voice\": the impersonal passive is a fixed academic pattern.",
    ],
    form: [
      {
        label: "It + passive + that",
        pattern: "It is believed / thought / estimated / widely accepted + that + clause",
        example: "It is estimated that 40% of the workforce is employed in agriculture.",
      },
      {
        label: "Subject + passive + to (present)",
        pattern: "Subject + is/are said / thought / believed + to + base verb",
        example: "Regular exercise is thought to improve memory.",
      },
      {
        label: "Subject + passive + to (past)",
        pattern: "Subject + is/are said / believed + to have + past participle",
        example: "The city is believed to have been founded in the 1600s.",
      },
      {
        label: "Tendency verbs",
        pattern: "Subject + tend / appear / seem + to + base verb",
        example: "Younger people tend to prefer online shopping.",
      },
      {
        label: "Likelihood",
        pattern: "Subject + is likely / unlikely + to + verb  |  It is likely that + clause",
        example: "Prices are likely to rise. / It is likely that prices will rise.",
      },
      {
        label: "Modal and adverb hedges",
        pattern: "may / might / could + verb; arguably, largely, to some extent",
        example: "This is arguably the most serious problem cities face.",
      },
    ],
    bn: "একাডেমিক লেখায় খুব নিশ্চিত দাবি (Everyone knows…) না করে সাবধানে বলতে hedging ব্যবহার করা হয়, যেমন It is believed that…, tend to, is likely to। \"It is said that + clause\" অথবা \"Subject + is said to + verb\" — এই দুই গঠন মিশিয়ে \"He is said that…\" লেখা ভুল।",
    examples: [
      "It is widely accepted that education is the key to reducing poverty.",
      "Online learning is thought to suit independent students better than others.",
      "Rural households tend to spend a larger share of their income on food.",
      "The number of international students is likely to increase over the next decade.",
      "Tourism has, to some extent, damaged the coastline near Cox's Bazar.",
    ],
    mistakes: [
      {
        wrong: "It is believed that people is spending more time online.",
        right: "It is believed that people are spending more time online.",
        why: "\"People\" is plural, so the verb after \"that\" must be plural too.",
      },
      {
        wrong: "He is said that he earns a lot.",
        right: "He is said to earn a lot. / It is said that he earns a lot.",
        why: "With a personal subject use \"is said to + verb\"; use \"that\" only after \"It is said\".",
      },
      {
        wrong: "Its believed that exercise reduces stress.",
        right: "It's believed that exercise reduces stress.",
        why: "\"It's\" (it is) needs an apostrophe; \"its\" means \"belonging to it\". In formal essays write \"It is\".",
      },
      {
        wrong: "Everyone knows that cities are more dangerous. / It is likely that to rise.",
        right: "It is widely accepted that some cities are more dangerous. / Prices are likely to rise.",
        why: "Avoid over-certain claims in essays, and do not mix \"likely that\" (+ clause) with \"likely to\" (+ verb).",
      },
    ],
    signals: ["it is believed", "it is estimated", "is said to", "tend to", "appear to", "likely", "arguably", "to some extent"],
    ieltsTip:
      "In Writing Task 2, hedging makes your position sound reasoned rather than absolute — examiners look for this at band 7+: write \"It is widely accepted that tourism creates jobs, but it is arguably the main cause of coastal pollution\" instead of \"Everyone knows tourism is bad\". In Task 1, use \"is likely to\" or \"is expected to\" for projections: \"Car ownership is likely to exceed 60% by 2030.\"",
    exercises: [
      {
        kind: "choose",
        prompt: "It ___ that around 30% of graduates in the country work abroad.",
        options: ["is estimated", "estimates", "is estimating", "estimated"],
        answer: 0,
        explain: "The impersonal pattern is It + is + past participle + that.",
      },
      {
        kind: "gap",
        prompt: "Social media is said ___ (have) a strong influence on young voters.",
        answers: ["to have", "to have had"],
        explain: "After \"is said\" with a personal subject, use \"to + base verb\" (or \"to have + past participle\" for the past).",
      },
      {
        kind: "correct",
        prompt: "It is believed that people is spending more time online than ever before.",
        answers: ["It is believed that people are spending more time online than ever before.", "It's believed that people are spending more time online than ever before."],
        explain: "\"People\" is plural, so the verb must be \"are\".",
      },
      {
        kind: "rewrite",
        prompt: "People believe that the new metro line will reduce traffic in Dhaka.",
        instruction: "Begin with \"It is believed that\".",
        answers: ["It is believed that the new metro line will reduce traffic in Dhaka."],
        explain: "\"People believe that\" becomes the impersonal \"It is believed that\".",
      },
      {
        kind: "order",
        words: ["Older", "people", "tend", "to", "use", "public", "transport", "more."],
        answers: ["Older people tend to use public transport more."],
        explain: "\"Tend to + base verb\" softens a general claim.",
      },
      {
        kind: "correct",
        prompt: "The company is said that it pays its staff well.",
        answers: [
          "The company is said to pay its staff well.",
          "It is said that the company pays its staff well.",
          "It's said that the company pays its staff well.",
        ],
        explain: "Use \"Subject + is said to + verb\" or \"It is said that + clause\", not a mix of both.",
      },
      {
        kind: "gap",
        prompt: "Remote work is ___ (not likely — one word) to disappear, as most firms plan to keep it.",
        answers: ["unlikely"],
        explain: "\"Unlikely to + verb\" is a careful way to predict that something will not happen.",
      },
      {
        kind: "choose",
        prompt: "The ancient settlement is thought ___ abandoned around the year 1200.",
        options: ["to be", "that it was", "to have been", "being"],
        answer: 2,
        explain: "For a past event after \"is thought\", use \"to have + past participle\".",
      },
      {
        kind: "rewrite",
        prompt: "People say that the factory closed in 2010.",
        instruction: "Begin with \"The factory is said\".",
        answers: ["The factory is said to have closed in 2010."],
        explain: "The closing happened in the past, so use \"is said to have + past participle\".",
      },
      {
        kind: "correct",
        prompt: "Its believed that regular exercise improves memory.",
        answers: ["It's believed that regular exercise improves memory.", "It is believed that regular exercise improves memory."],
        explain: "\"It is\" shortens to \"it's\" with an apostrophe; \"its\" shows possession.",
      },
      {
        kind: "choose",
        prompt: "Which sentence is most suitable for an academic essay?",
        options: [
          "Everyone knows that cities are dangerous.",
          "Cities are always dangerous.",
          "Cities are 100% more dangerous than villages.",
          "It is widely accepted that some urban areas have higher crime rates.",
        ],
        answer: 3,
        explain: "A hedged claim (\"It is widely accepted… some…\") avoids over-generalising.",
      },
      {
        kind: "order",
        words: ["It", "is", "likely", "that", "prices", "will", "rise."],
        answers: ["It is likely that prices will rise."],
        explain: "\"It is likely that\" is followed by a full clause (subject + verb).",
      },
    ],
  },

  // ───────────────────────────── 3. Wishes and regrets ─────────────────────────────
  {
    slug: "wishes-regrets",
    unit: 7,
    title: "Wishes and regrets: wish, if only, would rather, it's time",
    summary: "Talk about unreal wishes, past regrets and preferences with the right backshifted tense.",
    uses: [
      "Wish / if only + past simple: a wish about the present (\"I wish I had more time\").",
      "Wish / if only + past perfect: a regret about the past (\"I wish I had studied harder\").",
      "Wish + would: annoyance, or wanting someone else to change (\"I wish they would stop\"). Wish + could: a wish about ability.",
      "Would rather + base verb (your own preference); would rather + someone + past simple (what you want another person to do).",
      "It's (high) time + subject + past simple: something should happen now. Like \"Conditionals\", the past form shows an unreal idea.",
    ],
    form: [
      {
        label: "Present wish",
        pattern: "wish / if only + past simple (were/was)",
        example: "I wish public transport were more reliable.",
      },
      {
        label: "Past regret",
        pattern: "wish / if only + past perfect (had + past participle)",
        example: "If only I had started learning English earlier.",
      },
      {
        label: "Annoyance / change",
        pattern: "wish + someone + would + base verb",
        example: "I wish drivers would follow the traffic rules.",
      },
      {
        label: "Ability",
        pattern: "wish + could + base verb",
        example: "I wish I could speak French fluently.",
      },
      {
        label: "Preference",
        pattern: "would rather + base verb (than …)  |  would rather + someone + past simple",
        example: "I'd rather study at home. / I'd rather you didn't call after 10 pm.",
      },
      {
        label: "It's time",
        pattern: "It's (high / about) time + subject + past simple",
        example: "It's high time governments took climate change seriously.",
      },
    ],
    bn: "wish ও if only-এর পরে এক ধাপ পেছনের tense বসে: বর্তমানের ইচ্ছায় past simple (I wish I had…), আর অতীতের আফসোসে past perfect (I wish I had done…)। would rather-এর পরে to ছাড়া base verb বসে, আর It's time-এর পরে past simple (It's time we left)।",
    examples: [
      "I wish my city had more green spaces for children.",
      "Many workers wish they had saved more money before the pandemic.",
      "I wish people would stop throwing rubbish in the river.",
      "Most students would rather study online than travel for two hours every day.",
      "It's high time we invested more in renewable energy.",
    ],
    mistakes: [
      {
        wrong: "I wish I have more time.",
        right: "I wish I had more time.",
        why: "A wish about the present takes the past simple.",
      },
      {
        wrong: "I wish I would be taller.",
        right: "I wish I were taller. / I wish I was taller.",
        why: "Don't use \"wish + would\" about yourself or about states; use the past simple.",
      },
      {
        wrong: "If only I didn't eat so much yesterday.",
        right: "If only I hadn't eaten so much yesterday.",
        why: "A regret about the past needs the past perfect.",
      },
      {
        wrong: "It's time we go. / I would rather to stay.",
        right: "It's time we went. / I would rather stay.",
        why: "\"It's time + subject\" takes the past simple; \"would rather\" is followed by the base verb without \"to\".",
      },
    ],
    signals: ["wish", "if only", "would rather", "it's time", "it's high time", "regret", "it's a pity"],
    ieltsTip:
      "In Speaking Part 3, use \"It's high time\" to give a strong opinion: \"It's high time governments made public transport free for students.\" In Part 2, wishes and regrets add range when you describe a past experience: \"Looking back, I wish I had taken more photos.\" In Writing Task 2 avoid \"I wish\", but \"It is time + past simple\" works in a conclusion: \"It is time society recognised the value of carers.\"",
    exercises: [
      {
        kind: "choose",
        prompt: "I wish I ___ more time to prepare for the speaking test.",
        options: ["have", "had", "will have", "would have"],
        answer: 1,
        explain: "A wish about the present takes the past simple.",
      },
      {
        kind: "gap",
        prompt: "If only I ___ (take) an IELTS course last year — my writing would be much better now.",
        answers: ["had taken", "'d taken"],
        explain: "\"Last year\" is a past regret, so use the past perfect.",
      },
      {
        kind: "correct",
        prompt: "I wish I would be taller.",
        answers: ["I wish I were taller.", "I wish I was taller."],
        explain: "Use the past simple, not \"would\", for a wish about yourself or a state.",
      },
      {
        kind: "rewrite",
        prompt: "It's a pity I can't speak French.",
        instruction: "Begin with \"I wish\".",
        answers: [
          "I wish I could speak French.",
          "I wish I was able to speak French.",
          "I wish I were able to speak French.",
        ],
        explain: "A wish about present ability takes \"wish + could + base verb\".",
      },
      {
        kind: "order",
        words: ["It's", "high", "time", "the", "government", "invested", "in", "public", "transport."],
        answers: ["It's high time the government invested in public transport.", "It is high time the government invested in public transport."],
        explain: "\"It's high time + subject + past simple\" says something should happen now.",
      },
      {
        kind: "correct",
        prompt: "It's time we stop relying on fossil fuels.",
        answers: [
          "It's time we stopped relying on fossil fuels.",
          "It is time we stopped relying on fossil fuels.",
          "It's time for us to stop relying on fossil fuels.",
          "It is time for us to stop relying on fossil fuels.",
        ],
        explain: "\"It's time + subject\" takes the past simple (or use \"It's time for us to + verb\").",
      },
      {
        kind: "choose",
        prompt: "I'd rather you ___ smoke in the house.",
        options: ["don't", "not", "won't", "didn't"],
        answer: 3,
        explain: "\"Would rather + another person\" takes the past simple.",
      },
      {
        kind: "gap",
        prompt: "I'd rather ___ (stay) in Dhaka than move to another city.",
        answers: ["stay"],
        explain: "\"Would rather\" about yourself is followed by the base verb without \"to\".",
      },
      {
        kind: "correct",
        prompt: "I would rather to study at home than in a noisy library.",
        answers: [
          "I would rather study at home than in a noisy library.",
          "I'd rather study at home than in a noisy library.",
        ],
        explain: "\"Would rather\" is followed by the base verb, with no \"to\".",
      },
      {
        kind: "rewrite",
        prompt: "I regret not studying harder at university.",
        instruction: "Begin with \"I wish\".",
        answers: [
          "I wish I had studied harder at university.",
          "I wish I'd studied harder at university.",
        ],
        explain: "A regret about the past takes \"wish + past perfect\".",
      },
      {
        kind: "choose",
        prompt: "I wish my neighbours ___ playing loud music every night.",
        options: ["will stop", "would stop", "had stopped", "stop"],
        answer: 1,
        explain: "\"Wish + someone + would\" shows annoyance and a wish for another person to change.",
      },
      {
        kind: "order",
        words: ["If", "only", "I", "hadn't", "spent", "so", "much", "money."],
        answers: ["If only I hadn't spent so much money."],
        explain: "\"If only + past perfect\" expresses a strong regret about the past.",
      },
    ],
  },
];
