import type { GrammarLesson } from "./types";

export const advancedLessonsB: GrammarLesson[] = [
  // ─────────────────────────── 1. Participle clauses ───────────────────────────
  {
    slug: "participle-clauses",
    unit: 7,
    title: "Participle clauses: Having finished…, Built in 1990…",
    summary: "Shorten clauses with -ing, having + past participle and past participles, without losing the subject.",
    uses: [
      "Present participle (-ing) for an action at the same time or for a reason: \"Living in Dhaka, I know the traffic well.\"",
      "Perfect participle (having + past participle) when one action finished before the next: \"Having finished the report, she sent it.\"",
      "Past participle for a passive meaning: \"Built in 1990, the bridge now needs repairs.\"",
      "Reduced relative clauses after a noun (see \"Relative clauses\"): \"students living abroad\", \"goods made locally\".",
      "After conjunctions: after / before / while / when / since + -ing: \"After graduating, he moved to Chattogram.\"",
    ],
    form: [
      {
        label: "Present participle",
        pattern: "Verb-ing ..., + subject + verb",
        example: "Living near the campus, I can walk to class.",
      },
      {
        label: "Perfect participle",
        pattern: "Having + past participle ..., + subject + verb",
        example: "Having analysed the data, the team published its findings.",
      },
      {
        label: "Past participle (passive)",
        pattern: "Past participle ..., + subject + verb",
        example: "Built in 1990, the bridge carries 50,000 vehicles a day.",
      },
      {
        label: "Reduced relative clause",
        pattern: "noun + verb-ing (active) / past participle (passive)",
        example: "The number of students studying abroad doubled. Goods made locally are cheaper.",
      },
      {
        label: "After a conjunction",
        pattern: "after / before / while / when + verb-ing, + subject + verb",
        example: "While working in Sylhet, she learned to drive.",
      },
    ],
    bn: "Participle clause দিয়ে দুটি clause-কে ছোট করে একটি বাক্যে আনা যায়: একই সময় বা কারণের জন্য -ing, আগে শেষ হওয়া কাজের জন্য having + V3, আর passive অর্থে শুধু V3 (Built in 1990)। সবচেয়ে গুরুত্বপূর্ণ নিয়ম: participle-এর কর্তা (subject) আর মূল clause-এর subject একই হতে হবে, নইলে বাক্যটি ভুল (dangling participle)।",
    examples: [
      "Having completed her degree in Khulna, she found a job at a software company.",
      "Located on the river, the new factory can transport goods by boat.",
      "The proportion of households owning a car rose from 12% to 30% between 2000 and 2020.",
      "Feeling nervous before the interview, I took a few deep breaths.",
      "Before moving to Dhaka, many students underestimate the cost of living.",
    ],
    mistakes: [
      {
        wrong: "Walking to work, the rain started.",
        right: "Walking to work, I got caught in the rain.",
        why: "The rain was not walking. The subject of the main clause must be the person doing the -ing action.",
      },
      {
        wrong: "Having finish the work, she went home.",
        right: "Having finished the work, she went home.",
        why: "After \"having\", use the past participle (finished), not the base form.",
      },
      {
        wrong: "Build in 1990, the bridge needs repairs.",
        right: "Built in 1990, the bridge needs repairs.",
        why: "The bridge was built (passive meaning), so use the past participle.",
      },
      {
        wrong: "After finished the course, he started work.",
        right: "After finishing the course, he started work.",
        why: "After a conjunction like after/before/while, use -ing (or a full clause: \"After he finished\").",
      },
    ],
    signals: ["having", "after", "before", "while", "when", "since", "-ing", "past participle"],
    ieltsTip:
      "Participle clauses make your sentences more complex without making them longer, which helps Grammatical Range and Accuracy. In Writing Task 1, use reduced clauses for data: \"The number of people using public transport rose by 20%.\" In Task 2, link cause and result: \"Having grown up in a village, many workers struggle to adapt to city life.\" Always check that the subject after the comma is the one doing the action, because examiners notice dangling participles.",
    exercises: [
      {
        kind: "choose",
        prompt: "___ the report, she sent it to her manager.",
        options: ["Having finished", "Finished", "Having finish", "Have finished"],
        answer: 0,
        explain: "The report was finished first, so use the perfect participle: having + past participle.",
      },
      {
        kind: "gap",
        prompt: "___ (build) in 1990, the bridge now needs major repairs.",
        answers: ["Built"],
        explain: "The bridge was built, so the meaning is passive and needs the past participle.",
      },
      {
        kind: "correct",
        prompt: "Having finish the survey, the researchers analysed the data.",
        answers: ["Having finished the survey, the researchers analysed the data."],
        explain: "After \"having\", use the past participle \"finished\".",
      },
      {
        kind: "order",
        words: ["abroad", "Students", "feel", "living", "homesick.", "often"],
        answers: [
          "Students living abroad often feel homesick.",
          "Often students living abroad feel homesick.",
          "Often, students living abroad feel homesick.",
        ],
        explain: "\"Living abroad\" is a reduced relative clause: students who live abroad.",
      },
      {
        kind: "rewrite",
        prompt: "Because she lives in Dhaka, she knows the traffic problems well.",
        instruction: "Start with a present participle (Living ...).",
        answers: ["Living in Dhaka, she knows the traffic problems well."],
        explain: "A present participle clause can replace a \"because\" clause when the subject is the same.",
      },
      {
        kind: "choose",
        prompt: "Which sentence is correct?",
        options: [
          "Walking to work, the rain started.",
          "Walking to work, it started to rain.",
          "Walking to work, I got caught in the rain.",
        ],
        answer: 2,
        explain: "Only \"I\" can be walking; the rain and \"it\" cannot, so the other two are dangling participles.",
      },
      {
        kind: "gap",
        prompt: "After ___ (complete) the course, most graduates find work within six months.",
        answers: ["completing", "having completed"],
        explain: "After a conjunction like \"after\", use the -ing form (or having + past participle).",
      },
      {
        kind: "correct",
        prompt: "Build in 1990, the stadium can hold 40,000 people.",
        answers: ["Built in 1990, the stadium can hold 40,000 people."],
        explain: "The stadium was built, so the passive meaning needs the past participle \"built\".",
      },
      {
        kind: "rewrite",
        prompt: "Goods which are made locally are cheaper than imports.",
        instruction: "Reduce the relative clause (remove \"which are\").",
        answers: [
          "Goods made locally are cheaper than imports.",
          "Locally made goods are cheaper than imports.",
        ],
        explain: "Drop \"which + be\" and keep the past participle: goods made locally.",
      },
      {
        kind: "gap",
        prompt: "The number of people ___ (use) public transport rose by 20% between 2010 and 2020.",
        answers: ["using"],
        explain: "A reduced relative clause with an active meaning uses -ing: people (who used) using public transport.",
      },
      {
        kind: "order",
        words: ["job,", "Having", "to", "lost", "he", "Khulna.", "moved", "his", "back"],
        answers: [
          "Having lost his job, he moved back to Khulna.",
          "He moved back to Khulna, having lost his job.",
        ],
        explain: "Having + past participle shows that losing the job happened first.",
      },
      {
        kind: "choose",
        prompt: "Before ___ to the UK, she took an IELTS preparation course.",
        options: ["move", "moved", "moving", "to move"],
        answer: 2,
        explain: "After \"before\" as a conjunction with no new subject, use the -ing form.",
      },
    ],
  },

  // ───────────────────────────── 2. Noun clauses ─────────────────────────────
  {
    slug: "noun-clauses",
    unit: 7,
    title: "Noun clauses: what, whether and that",
    summary: "Use whole clauses as subjects and objects: The fact that…, What surprised me was…, Whether it works…",
    uses: [
      "That-clauses as object or with \"it\": \"Research shows that…\", \"It is clear that…\".",
      "Wh-clauses as subject or object: \"What surprised me was the cost.\", \"I don't know what causes it.\"",
      "Whether/if for yes-no ideas; only \"whether\" works as the subject or after a preposition.",
      "Embedded questions keep statement word order, with no inversion (see \"Questions and negatives\").",
      "After a preposition, use \"the fact that\", not \"that\" alone: \"despite the fact that\".",
    ],
    form: [
      {
        label: "That-clause (object)",
        pattern: "subject + verb + that + subject + verb",
        example: "Recent studies suggest that remote work increases productivity.",
      },
      {
        label: "It + adjective + that",
        pattern: "It is clear / likely / true + that + clause",
        example: "It is clear that the city needs more green space.",
      },
      {
        label: "Wh-clause (subject)",
        pattern: "What / How / Why + subject + verb + is/was ...",
        example: "What surprised me was the low cost of living in Sylhet.",
      },
      {
        label: "Embedded question",
        pattern: "I wonder / I don't know + wh-/whether + subject + verb (no inversion)",
        example: "I don't know why prices are rising so fast.",
      },
      {
        label: "Whether as subject / after preposition",
        pattern: "Whether + clause + verb ...  /  preposition + whether + clause",
        example: "Whether the plan works depends on funding. There is debate about whether it is fair.",
      },
      {
        label: "The fact that",
        pattern: "despite / due to / in spite of + the fact that + clause",
        example: "Despite the fact that it was cheap, few people bought it.",
      },
    ],
    bn: "Noun clause হলো একটি পুরো clause যা বাক্যে noun-এর কাজ করে, যেমন subject বা object (What surprised me was..., I know that...)। প্রশ্নবোধক শব্দ বাক্যের ভেতরে এলে প্রশ্নের ক্রম থাকে না: I don't know what the reason is (what is the reason নয়)। Subject হিসেবে বা preposition-এর পরে if নয়, whether ব্যবহার করুন।",
    examples: [
      "The graph shows that car ownership more than doubled between 2005 and 2020.",
      "What worries many parents is the amount of time children spend online.",
      "Nobody knows whether the new metro line will reduce traffic in Dhaka.",
      "It is widely believed that university education should be free.",
      "Despite the fact that salaries have risen, many young people cannot afford a flat.",
    ],
    mistakes: [
      {
        wrong: "What the government should do it is invest in schools.",
        right: "What the government should do is invest in schools.",
        why: "The wh-clause is already the subject, so do not add \"it\".",
      },
      {
        wrong: "I don't know what is the reason.",
        right: "I don't know what the reason is.",
        why: "An embedded question uses statement order: subject (the reason) before the verb (is).",
      },
      {
        wrong: "Despite that it was cheap, few people bought it.",
        right: "Despite the fact that it was cheap, few people bought it.",
        why: "A preposition like \"despite\" cannot be followed by \"that\" alone; use \"the fact that\".",
      },
      {
        wrong: "If it works depends on funding.",
        right: "Whether it works depends on funding.",
        why: "Only \"whether\" can begin a clause used as the subject.",
      },
    ],
    signals: ["that", "the fact that", "what", "whether", "if", "how", "why", "it is clear that"],
    ieltsTip:
      "Noun clauses let you express complex ideas in one sentence. In Writing Task 1, introduce the overview with a that-clause: \"Overall, it is clear that energy use rose in every sector.\" In Task 2, use a wh-clause to focus your argument: \"What governments should prioritise is affordable housing.\" In Speaking Part 3, an embedded question buys thinking time: \"I'm not sure whether this trend will continue, but...\". Keep statement word order after \"I don't know what / why\".",
    exercises: [
      {
        kind: "choose",
        prompt: "I don't know what ___.",
        options: ["is the reason", "the reason is", "does the reason", "is reason"],
        answer: 1,
        explain: "An embedded question keeps statement order: subject + verb.",
      },
      {
        kind: "gap",
        prompt: "___ the policy will work depends on public support. (if / whether)",
        answers: ["Whether", "Whether or not"],
        explain: "Only \"whether\" can begin a noun clause used as the subject.",
      },
      {
        kind: "correct",
        prompt: "What the government should do it is invest in rural schools.",
        answers: [
          "What the government should do is invest in rural schools.",
          "What the government should do is to invest in rural schools.",
        ],
        explain: "The wh-clause is the subject, so the extra \"it\" must go.",
      },
      {
        kind: "order",
        words: ["clear", "that", "is", "It", "online", "learning", "here", "is", "to", "stay."],
        answers: ["It is clear that online learning is here to stay."],
        explain: "It + is + adjective + that-clause is the most natural way to state a conclusion.",
      },
      {
        kind: "rewrite",
        prompt: "Why are house prices rising so fast?",
        instruction: "Start with \"I wonder\".",
        answers: ["I wonder why house prices are rising so fast."],
        explain: "In an embedded question the subject (house prices) comes before the verb (are).",
      },
      {
        kind: "choose",
        prompt: "Despite ___ it was cheap, few people bought the new phone.",
        options: ["that", "of", "the fact that", "the fact"],
        answer: 2,
        explain: "After a preposition like \"despite\", a clause needs \"the fact that\".",
      },
      {
        kind: "gap",
        prompt: "___ surprised me most was the low cost of living in Sylhet. (wh- word)",
        answers: ["What"],
        explain: "\"What\" means \"the thing that\" and starts a noun clause used as the subject.",
      },
      {
        kind: "correct",
        prompt: "If the scheme succeeds depends on funding.",
        answers: [
          "Whether the scheme succeeds depends on funding.",
          "Whether or not the scheme succeeds depends on funding.",
          "Whether the scheme succeeds or not depends on funding.",
        ],
        explain: "A clause used as the subject must begin with \"whether\", not \"if\".",
      },
      {
        kind: "rewrite",
        prompt: "Many young people move abroad. This worries the government.",
        instruction: "Make one sentence starting with \"The fact that\".",
        answers: ["The fact that many young people move abroad worries the government."],
        explain: "\"The fact that\" + clause works as the subject of the sentence.",
      },
      {
        kind: "gap",
        prompt: "There is some debate about ___ social media harms teenagers. (if / whether / that)",
        answers: ["whether"],
        explain: "After a preposition (about), use \"whether\"; \"if\" and \"that\" are not possible.",
      },
      {
        kind: "order",
        words: ["need", "What", "is", "students", "practical", "more", "experience."],
        answers: ["What students need is more practical experience.", "More practical experience is what students need."],
        explain: "The wh-clause \"What students need\" is the subject, followed by \"is\".",
      },
      {
        kind: "choose",
        prompt: "Can you explain how ___?",
        options: ["does this machine work", "this machine works", "works this machine", "this machine work"],
        answer: 1,
        explain: "After \"explain how\", use statement order with normal agreement: this machine works.",
      },
    ],
  },

  // ─────────────────────────── 3. Cleft sentences ───────────────────────────
  {
    slug: "cleft-sentences",
    unit: 7,
    title: "Emphasis: cleft sentences",
    summary: "Split a sentence to put the focus on one idea: It was the cost that…, What I enjoy most is…",
    uses: [
      "It-clefts to focus on one part: \"It was the cost that worried people\" (not the design).",
      "Wh-clefts to build up to the main point: \"What I enjoy most is meeting new people.\"",
      "\"All + clause\" to mean \"the only thing\": \"All we need is more time.\"",
      "\"The reason why ... is that ...\" and \"The thing that ... is ...\" to give a clear explanation.",
    ],
    form: [
      {
        label: "It-cleft",
        pattern: "It is/was + focus + that/who + rest of clause",
        example: "It was the cost that worried most people.",
      },
      {
        label: "Wh-cleft",
        pattern: "What + subject + verb + is/was + focus",
        example: "What I enjoy most is meeting new people.",
      },
      {
        label: "Wh-cleft with do",
        pattern: "What + subject + need(s) to do + is + (to) + verb",
        example: "What the government needs to do is (to) invest in public transport.",
      },
      {
        label: "All-cleft",
        pattern: "All + subject + verb + is + focus",
        example: "All we need is a quiet place to study.",
      },
      {
        label: "Reason / thing",
        pattern: "The reason why ... is that ...  /  The thing that ... is ...",
        example: "The reason why prices rose is that demand increased.",
      },
    ],
    bn: "Cleft sentence দিয়ে বাক্যের একটি অংশকে আলাদা করে জোর দেওয়া হয়: It was the cost that... বা What I enjoy most is...। It-cleft-এ that/who ব্যবহার করুন, what নয়; আর অতীতের ঘটনায় It was লিখুন। \"The reason why ... is because\" না লিখে \"is that\" লিখুন।",
    examples: [
      "It was in 2010 that smartphone ownership began to rise sharply.",
      "What concerns me most is the lack of green space in Dhaka.",
      "It is young people who suffer most from high unemployment.",
      "The reason why many students choose Chattogram is that tuition fees are lower there.",
      "All most commuters want is a reliable bus service.",
    ],
    mistakes: [
      {
        wrong: "It was the cost what worried people.",
        right: "It was the cost that worried people.",
        why: "An it-cleft uses \"that\" (or \"who\" for people), never \"what\".",
      },
      {
        wrong: "What I like it is the friendly atmosphere.",
        right: "What I like is the friendly atmosphere.",
        why: "The wh-clause is already the subject, so do not add \"it\".",
      },
      {
        wrong: "The reason why prices rose is because demand increased.",
        right: "The reason why prices rose is that demand increased.",
        why: "\"The reason ... is\" already contains the idea of \"because\", so use \"that\".",
      },
      {
        wrong: "It is in 2010 that sales began to fall.",
        right: "It was in 2010 that sales began to fall.",
        why: "For a finished past time, the cleft verb should also be past: \"It was\".",
      },
    ],
    signals: ["It is/was ... that", "It is/was ... who", "What ... is", "All ... is", "The reason why ... is that"],
    ieltsTip:
      "Cleft sentences show the examiner you can control emphasis, a feature of band 8 writing and speaking. In Writing Task 1, highlight a key date: \"It was in 2015 that renewable energy overtook coal.\" In Task 2, sharpen your position: \"What governments need to do is invest in public transport.\" In Speaking Part 3, use a wh-cleft to sound fluent and organised: \"What I find worrying is that children spend so little time outdoors.\" Do not overuse them: one or two per essay is enough.",
    exercises: [
      {
        kind: "choose",
        prompt: "It was the cost ___ worried most people.",
        options: ["what", "that", "who", "it"],
        answer: 1,
        explain: "An it-cleft about a thing uses \"that\", never \"what\".",
      },
      {
        kind: "gap",
        prompt: "What the government needs to do ___ invest in public transport. (be, present)",
        answers: ["is", "is to"],
        explain: "After a wh-clause with \"do\", use \"is\" + verb, with or without \"to\".",
      },
      {
        kind: "correct",
        prompt: "The reason why prices rose is because demand increased.",
        answers: [
          "The reason why prices rose is that demand increased.",
          "The reason prices rose is that demand increased.",
        ],
        explain: "\"The reason ... is\" is followed by \"that\", not \"because\".",
      },
      {
        kind: "order",
        words: ["I", "most", "is", "new", "What", "enjoy", "people.", "meeting"],
        answers: [
          "What I enjoy most is meeting new people.",
          "What I most enjoy is meeting new people.",
          "Meeting new people is what I enjoy most.",
          "Meeting new people is what I most enjoy.",
        ],
        explain: "A wh-cleft puts \"What I enjoy most\" first and the focus after \"is\".",
      },
      {
        kind: "rewrite",
        prompt: "The rising cost of housing worries young people.",
        instruction: "Make an it-cleft that emphasises \"the rising cost of housing\".",
        answers: [
          "It is the rising cost of housing that worries young people.",
          "It's the rising cost of housing that worries young people.",
          "It is the rising cost of housing which worries young people.",
          "It's the rising cost of housing which worries young people.",
        ],
        explain: "It + is + focus + that + the rest of the sentence.",
      },
      {
        kind: "choose",
        prompt: "It ___ in 2010 that smartphone use began to rise sharply.",
        options: ["is", "was", "has been", "will be"],
        answer: 1,
        explain: "The event is in the finished past (2010), so the cleft uses \"It was\".",
      },
      {
        kind: "gap",
        prompt: "It was my parents ___ encouraged me to study abroad. (relative word)",
        answers: ["who", "that"],
        explain: "An it-cleft about people uses \"who\" or \"that\".",
      },
      {
        kind: "correct",
        prompt: "What I like it is the friendly atmosphere in my office.",
        answers: ["What I like is the friendly atmosphere in my office."],
        explain: "The wh-clause is the subject, so the extra \"it\" must be removed.",
      },
      {
        kind: "rewrite",
        prompt: "Young people leave villages because there are few jobs.",
        instruction: "Start with \"The reason why young people leave villages\".",
        answers: [
          "The reason why young people leave villages is that there are few jobs.",
          "The reason why young people leave villages is that there are few jobs there.",
        ],
        explain: "The reason why ... is that ... gives a clear, formal explanation.",
      },
      {
        kind: "gap",
        prompt: "___ I want is a quiet place to study. (one word meaning \"the only thing\")",
        answers: ["All"],
        explain: "\"All + clause + is\" means \"the only thing\".",
      },
      {
        kind: "order",
        words: ["in", "was", "It", "that", "2022", "the", "metro", "rail", "opened", "in", "Dhaka."],
        answers: [
          "It was in 2022 that the metro rail opened in Dhaka.",
          "It was in Dhaka that the metro rail opened in 2022.",
        ],
        explain: "It + was + focus (a time or place) + that + the rest of the clause.",
      },
      {
        kind: "choose",
        prompt: "___ surprised me was how quickly the city changed.",
        options: ["That", "It", "What", "Which"],
        answer: 2,
        explain: "A wh-cleft starts with \"What\" (the thing that).",
      },
    ],
  },
];
