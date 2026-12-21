import type { GrammarLesson } from "./types";

export const verbLessonsA: GrammarLesson[] = [
  // ───────────────────────────── 1. Modal verbs ─────────────────────────────
  {
    slug: "modals",
    unit: 4,
    title: "Modal verbs",
    summary: "Use can, could, may, might, must, should and have to for ability, possibility, advice and obligation.",
    uses: [
      "Ability: can / could (\"She can speak three languages.\").",
      "Possibility: may / might / could (\"It might rain later.\").",
      "Advice and opinion: should (\"Governments should invest in schools.\").",
      "Obligation: must (the speaker's rule or a strong rule) and have to (an outside rule or situation).",
      "No obligation: don't have to; prohibition: mustn't.",
    ],
    form: [
      {
        label: "Positive",
        pattern: "subject + modal + base verb (no \"to\", no -s)",
        example: "He can drive. / Students should read more.",
      },
      {
        label: "Negative",
        pattern: "subject + modal + not + base verb",
        example: "You mustn't park here. / It may not work.",
      },
      {
        label: "Question",
        pattern: "modal + subject + base verb?",
        example: "Can you help me? / Should we leave now?",
      },
      {
        label: "Have to",
        pattern: "have/has to + base verb; don't/doesn't have to + base verb",
        example: "She has to work on Fridays. / You don't have to pay.",
      },
    ],
    bn: "Modal verb (can, may, must, should) এর পরে সবসময় verb-এর মূল রূপ (base form) বসে — \"to\" বা -s যোগ হয় না: \"He can speak\", \"He can speaks\" নয়। দুটি modal একসাথে বসে না, তাই \"should can\" না লিখে \"should be able to\" লিখুন। \"Mustn't\" মানে নিষেধ, কিন্তু \"don't have to\" মানে প্রয়োজন নেই।",
    examples: [
      "I can type quickly, but I can't use a spreadsheet well.",
      "You must show your ID card at the exam hall.",
      "Traffic in Dhaka may get worse if more cars are sold.",
      "Students don't have to wear a uniform at my university.",
      "Governments should provide free internet in rural areas.",
    ],
    mistakes: [
      {
        wrong: "He can speaks English well.",
        right: "He can speak English well.",
        why: "A modal is followed by the base verb, with no -s, even after he/she/it.",
      },
      {
        wrong: "You must to go to the office today.",
        right: "You must go to the office today.",
        why: "Modals do not take \"to\" before the verb (but \"have to\" does).",
      },
      {
        wrong: "People should can use public transport cheaply.",
        right: "People should be able to use public transport cheaply.",
        why: "Two modals cannot go together; use \"be able to\" after the first modal.",
      },
      {
        wrong: "You mustn't bring food, but you can if you want.",
        right: "You don't have to bring food, but you can if you want.",
        why: "\"Mustn't\" means it is not allowed; \"don't have to\" means it is not necessary.",
      },
    ],
    signals: ["can", "could", "may", "might", "must", "should", "have to", "be able to"],
    ieltsTip:
      "In Writing Task 2, modals help you hedge and give opinions, which raises your Grammatical Range score. Use may/might/could for possible results (\"This may lead to higher unemployment\") so your claims are not too strong, and should for recommendations (\"Governments should invest more in public transport\"). In Speaking, \"I might…\" and \"I'd probably…\" sound natural when you talk about future plans.",
    exercises: [
      {
        kind: "choose",
        prompt: "You ___ wear a seatbelt in a car. It is the law.",
        options: ["can", "must", "might", "would"],
        answer: 1,
        explain: "A law is a strong obligation, so we use \"must\" (or \"have to\").",
      },
      {
        kind: "gap",
        prompt: "My sister can ___ (speak) three languages.",
        answers: ["speak"],
        explain: "After a modal, use the base verb with no -s.",
      },
      {
        kind: "correct",
        prompt: "He can speaks English very well.",
        answers: ["He can speak English very well."],
        explain: "A modal is followed by the base verb, so \"speaks\" becomes \"speak\".",
      },
      {
        kind: "order",
        words: ["Governments", "should", "invest", "more", "in", "public", "transport."],
        answers: ["Governments should invest more in public transport."],
        explain: "Subject + should + base verb gives a clear recommendation.",
      },
      {
        kind: "choose",
        prompt: "It is cloudy. It ___ rain later, but I'm not sure.",
        options: ["must", "has to", "might", "should to"],
        answer: 2,
        explain: "\"Might\" shows a possibility that is not certain.",
      },
      {
        kind: "correct",
        prompt: "You must to finish the report by Friday.",
        answers: ["You must finish the report by Friday.", "You have to finish the report by Friday."],
        explain: "\"Must\" is followed by the base verb without \"to\".",
      },
      {
        kind: "rewrite",
        prompt: "It is necessary for students to bring their ID cards.",
        instruction: "Rewrite the sentence with \"must\", starting with \"Students\".",
        answers: ["Students must bring their ID cards."],
        explain: "Must + base verb expresses a strong rule.",
      },
      {
        kind: "gap",
        prompt: "Students ___ (not / need to) pay for the library. It is free.",
        answers: ["don't have to", "do not have to", "don't need to", "do not need to", "needn't"],
        explain: "\"Don't have to\" means something is not necessary.",
      },
      {
        kind: "choose",
        prompt: "You ___ smoke inside the hospital. It is not allowed.",
        options: ["don't have to", "mustn't", "needn't", "might not"],
        answer: 1,
        explain: "\"Mustn't\" means it is not allowed; \"don't have to\" only means it is not necessary.",
      },
      {
        kind: "correct",
        prompt: "Students should can use the library at night.",
        answers: [
          "Students should be able to use the library at night.",
          "Students can use the library at night.",
        ],
        explain: "Two modals cannot go together; use \"should be able to\".",
      },
      {
        kind: "rewrite",
        prompt: "Perhaps online learning will replace classrooms.",
        instruction: "Rewrite with \"may\" or \"might\" instead of \"perhaps … will\".",
        answers: ["Online learning may replace classrooms.", "Online learning might replace classrooms."],
        explain: "May/might + base verb shows a possible future result, which is good hedging.",
      },
      {
        kind: "order",
        words: ["This", "may", "lead", "to", "higher", "unemployment."],
        answers: ["This may lead to higher unemployment."],
        explain: "\"May lead to\" is a useful hedged phrase for consequences in Task 2.",
      },
    ],
  },

  // ───────────────────────────── 2. The passive voice ─────────────────────────────
  {
    slug: "passive",
    unit: 4,
    title: "The passive voice",
    summary: "Form the passive with be + past participle and use it for processes and formal writing.",
    uses: [
      "When the action is more important than the person who does it (\"The leaves are dried in the sun.\").",
      "When we don't know, or don't need to say, who did it (\"My bike has been stolen.\").",
      "To describe processes and how things are made, especially in Task 1 diagrams.",
      "To sound formal and objective in academic writing (\"It is believed that…\").",
      "Add \"by + agent\" only when the doer is important or new information.",
    ],
    form: [
      {
        label: "Present simple",
        pattern: "am/is/are + past participle",
        example: "Tea is grown in Sylhet.",
      },
      {
        label: "Present continuous",
        pattern: "am/is/are being + past participle",
        example: "A new metro line is being built.",
      },
      {
        label: "Past simple",
        pattern: "was/were + past participle",
        example: "The road was built in 2020.",
      },
      {
        label: "Present perfect",
        pattern: "have/has been + past participle",
        example: "Many trees have been cut down.",
      },
      {
        label: "Future / modal",
        pattern: "will be / can be / must be + past participle",
        example: "The results will be announced next week.",
      },
      {
        label: "By-agent",
        pattern: "passive verb + by + doer",
        example: "The letters were sent by the manager.",
      },
    ],
    bn: "Passive voice তৈরি হয় be + past participle (V3) দিয়ে: \"The bridge was built\", \"was build\" নয়। কাজটি কে করেছে তার চেয়ে কাজটি বেশি গুরুত্বপূর্ণ হলে passive ব্যবহার করুন। Happen, rise, arrive-এর মতো intransitive verb-এর passive হয় না।",
    examples: [
      "English is spoken in many countries.",
      "The tea leaves are picked by hand and then dried in the sun.",
      "Hundreds of new flats are being built in Dhaka.",
      "The exam results will be published online.",
      "My laptop has been repaired, so I can work again.",
    ],
    mistakes: [
      {
        wrong: "The bridge was build in 2022.",
        right: "The bridge was built in 2022.",
        why: "The passive needs the past participle (built), not the base verb.",
      },
      {
        wrong: "The accident was happened at night.",
        right: "The accident happened at night.",
        why: "\"Happen\" is intransitive (it has no object), so it cannot be passive.",
      },
      {
        wrong: "The number of students was increased sharply in 2020.",
        right: "The number of students increased sharply in 2020.",
        why: "In Task 1, increase, rise and fall describe trends with no doer, so use the active form.",
      },
      {
        wrong: "The leaves dried in the sun by the workers.",
        right: "The leaves are dried in the sun by the workers.",
        why: "The passive needs a form of \"be\" before the past participle.",
      },
    ],
    signals: ["by", "is made", "was built", "has been", "is being", "will be"],
    ieltsTip:
      "In Writing Task 1 process diagrams, the passive is expected: \"First, the leaves are picked. Then they are dried and packed.\" Use the present simple passive and sequencers. In Task 2, the passive makes your writing more formal and objective: \"It is often argued that…\" or \"More money should be spent on education.\" But keep trend verbs active: \"Sales rose\", not \"Sales were risen\".",
    exercises: [
      {
        kind: "gap",
        prompt: "English ___ (speak) in many countries.",
        answers: ["is spoken"],
        explain: "A general fact in the passive: is + past participle.",
      },
      {
        kind: "choose",
        prompt: "The new bridge ___ in 2022.",
        options: ["was build", "was built", "built", "has build"],
        answer: 1,
        explain: "The past simple passive is was/were + past participle (built).",
      },
      {
        kind: "correct",
        prompt: "The new road was build last year.",
        answers: ["The new road was built last year."],
        explain: "The passive needs the past participle \"built\", not the base verb.",
      },
      {
        kind: "order",
        words: ["The", "leaves", "are", "dried", "in", "the", "sun."],
        answers: ["The leaves are dried in the sun.", "In the sun the leaves are dried.", "In the sun, the leaves are dried."],
        explain: "Process steps use the present simple passive: are + past participle.",
      },
      {
        kind: "rewrite",
        prompt: "Workers pick the tea leaves by hand.",
        instruction: "Make it passive, starting with \"The tea leaves\".",
        answers: [
          "The tea leaves are picked by hand.",
          "The tea leaves are picked by hand by workers.",
          "The tea leaves are picked by workers by hand.",
          "The tea leaves are picked by the workers by hand.",
          "The tea leaves are picked by hand by the workers.",
        ],
        explain: "Present simple passive: are + picked. The agent \"workers\" can be left out.",
      },
      {
        kind: "correct",
        prompt: "The accident was happened at night.",
        answers: ["The accident happened at night."],
        explain: "\"Happen\" is intransitive, so it cannot be made passive.",
      },
      {
        kind: "choose",
        prompt: "Hundreds of new flats ___ in Dhaka at the moment.",
        options: ["are building", "are being built", "have built", "build"],
        answer: 1,
        explain: "Present continuous passive: are being + past participle.",
      },
      {
        kind: "gap",
        prompt: "The exam results ___ (announce) next week.",
        answers: ["will be announced", "are going to be announced", "are being announced"],
        explain: "Future passive: will be + past participle.",
      },
      {
        kind: "rewrite",
        prompt: "Someone has stolen my bike.",
        instruction: "Make it passive. Do not use a by-agent.",
        answers: ["My bike has been stolen.", "My bike's been stolen."],
        explain: "Present perfect passive: has been + past participle; \"someone\" is not needed.",
      },
      {
        kind: "correct",
        prompt: "The price of rice was risen in 2023.",
        answers: ["The price of rice rose in 2023.", "The price of rice was raised in 2023."],
        explain: "\"Rise\" has no object, so it cannot be passive; use \"rose\" (or the transitive verb \"raise\").",
      },
      {
        kind: "order",
        words: ["The", "letters", "were", "sent", "by", "the", "manager."],
        answers: ["The letters were sent by the manager."],
        explain: "Use \"by\" to name the doer when this information matters.",
      },
      {
        kind: "choose",
        prompt: "Which sentence is correct?",
        options: ["The problem was disappeared.", "The problem disappeared.", "The problem was disappear."],
        answer: 1,
        explain: "\"Disappear\" is intransitive, so it stays active.",
      },
    ],
  },

  // ───────────────────────────── 3. Conditionals ─────────────────────────────
  {
    slug: "conditionals",
    unit: 4,
    title: "Conditionals: zero, first, second, third and mixed",
    summary: "Talk about facts, real possibilities, imagined situations and past regrets with if-clauses.",
    uses: [
      "Zero: general facts and things that are always true (\"If you heat ice, it melts.\").",
      "First: real possibilities in the future (\"If it rains, we will stay home.\").",
      "Second: imagined or unlikely situations now or in the future (\"If I had a car, I would drive.\").",
      "Third: imagined past situations and regrets (\"If I had studied, I would have passed.\").",
      "Mixed: a past condition with a present result (\"If I had taken that job, I would be rich now.\").",
    ],
    form: [
      {
        label: "Zero",
        pattern: "If + present simple, present simple",
        example: "If you heat water to 100°C, it boils.",
      },
      {
        label: "First",
        pattern: "If + present simple, will + base verb",
        example: "If it rains tomorrow, we will stay at home.",
      },
      {
        label: "Second",
        pattern: "If + past simple, would + base verb",
        example: "If I had more time, I would travel.",
      },
      {
        label: "Third",
        pattern: "If + had + past participle, would have + past participle",
        example: "If I had studied harder, I would have passed.",
      },
      {
        label: "Mixed",
        pattern: "If + had + past participle, would + base verb (now)",
        example: "If I had taken the job, I would live in Chattogram now.",
      },
      {
        label: "Unless",
        pattern: "unless = if … not",
        example: "You won't improve unless you practise.",
      },
    ],
    bn: "If-clause-এ কখনো will বা would বসে না: \"If I will go\" নয়, \"If I go\"; \"If I would have known\" নয়, \"If I had known\"। Will/would শুধু ফলাফলের অংশে (result clause) বসে। \"Unless\" মানে \"if … not\", তাই unless-এর পরে আবার not লাগে না।",
    examples: [
      "If you mix blue and yellow, you get green.",
      "If I get band 7, I will apply to a university in Canada.",
      "If I lived in Sylhet, I would visit the tea gardens every weekend.",
      "If we had left earlier, we would not have missed the train.",
      "Unless the city builds more roads, traffic will get worse.",
    ],
    mistakes: [
      {
        wrong: "If I will get a scholarship, I will study abroad.",
        right: "If I get a scholarship, I will study abroad.",
        why: "The if-clause uses the present simple, not will, in the first conditional.",
      },
      {
        wrong: "If I would have known, I would have helped you.",
        right: "If I had known, I would have helped you.",
        why: "The if-clause of the third conditional takes had + past participle, not would have.",
      },
      {
        wrong: "If I would be rich, I would buy a house.",
        right: "If I were rich, I would buy a house.",
        why: "The second conditional if-clause uses the past simple (were/was), not would.",
      },
      {
        wrong: "Unless you don't hurry, you will be late.",
        right: "Unless you hurry, you will be late.",
        why: "\"Unless\" already means \"if not\", so do not add another \"not\".",
      },
    ],
    signals: ["if", "unless", "provided that", "as long as", "would", "would have"],
    ieltsTip:
      "In Writing Task 2, conditionals are a quick way to show complex grammar and explain consequences: \"If governments invested more in public transport, traffic would fall.\" Use the first conditional for likely results and the second for proposals or hypothetical ideas. In Speaking Part 3, \"If I were in charge, I would…\" is a natural way to give an opinion.",
    exercises: [
      {
        kind: "choose",
        prompt: "If you heat ice, it ___.",
        options: ["melts", "will melted", "would melt", "melted"],
        answer: 0,
        explain: "A general fact uses the zero conditional: present simple in both parts.",
      },
      {
        kind: "gap",
        prompt: "If it ___ (rain) tomorrow, we will stay at home.",
        answers: ["rains"],
        explain: "The first conditional if-clause uses the present simple, not will.",
      },
      {
        kind: "correct",
        prompt: "If I will get band 7, I will study in Canada.",
        answers: ["If I get band 7, I will study in Canada.", "If I get band 7, I'll study in Canada."],
        explain: "Do not use will in the if-clause; use the present simple.",
      },
      {
        kind: "order",
        words: ["If", "I", "had", "more", "time,", "I", "would", "travel."],
        answers: ["If I had more time, I would travel.", "I would travel if I had more time."],
        explain: "Second conditional: if + past simple, would + base verb.",
      },
      {
        kind: "rewrite",
        prompt: "I don't have a car, so I don't drive to work.",
        instruction: "Rewrite as a second conditional starting with \"If\".",
        answers: ["If I had a car, I would drive to work.", "If I had a car, I'd drive to work."],
        explain: "An imagined present situation takes if + past simple, would + base verb.",
      },
      {
        kind: "choose",
        prompt: "If I ___ harder, I would have passed the exam.",
        options: ["studied", "would study", "had studied", "have studied"],
        answer: 2,
        explain: "Third conditional: if + had + past participle.",
      },
      {
        kind: "correct",
        prompt: "If I would have known, I would have helped you.",
        answers: [
          "If I had known, I would have helped you.",
          "If I'd known, I would have helped you.",
          "If I had known, I'd have helped you.",
          "If I'd known, I'd have helped you.",
        ],
        explain: "The third conditional if-clause takes had + past participle, not would have.",
      },
      {
        kind: "gap",
        prompt: "If governments ___ (invest) more in public transport, traffic would fall.",
        answers: ["invested", "were to invest"],
        explain: "\"Would fall\" shows a second conditional, so the if-clause takes the past simple.",
      },
      {
        kind: "rewrite",
        prompt: "You won't improve if you don't practise.",
        instruction: "Rewrite with \"unless\".",
        answers: [
          "You won't improve unless you practise.",
          "You will not improve unless you practise.",
          "Unless you practise, you won't improve.",
          "Unless you practise, you will not improve.",
          "You won't improve unless you practice.",
          "You will not improve unless you practice.",
          "Unless you practice, you won't improve.",
          "Unless you practice, you will not improve.",
        ],
        explain: "\"Unless\" means \"if … not\", so the negative \"don't\" disappears.",
      },
      {
        kind: "choose",
        prompt: "If I had accepted the job in Chattogram, I ___ rich now.",
        options: ["will be", "would be", "would have been", "am"],
        answer: 1,
        explain: "A mixed conditional: a past condition (had accepted) with a present result (would be … now).",
      },
      {
        kind: "order",
        words: ["We", "will", "miss", "the", "bus", "unless", "we", "hurry."],
        answers: ["We will miss the bus unless we hurry.", "Unless we hurry, we will miss the bus.", "Unless we hurry we will miss the bus."],
        explain: "\"Unless we hurry\" means \"if we don't hurry\".",
      },
      {
        kind: "correct",
        prompt: "If she had left earlier, she would catch the train.",
        answers: [
          "If she had left earlier, she would have caught the train.",
          "If she'd left earlier, she would have caught the train.",
          "If she had left earlier, she'd have caught the train.",
          "If she'd left earlier, she'd have caught the train.",
        ],
        explain: "A past result in the third conditional needs would have + past participle.",
      },
    ],
  },
];
