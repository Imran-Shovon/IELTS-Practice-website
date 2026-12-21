import type { GrammarLesson } from "./types";

export const pastLessons: GrammarLesson[] = [
  // ───────────────────────────── Past simple ─────────────────────────────
  {
    slug: "past-simple",
    unit: 1,
    title: "Past simple",
    summary: "Finished actions at a finished time: worked, went, did you go?",
    uses: [
      "A finished action at a finished time: I called her yesterday.",
      "A series of past actions, one after another: I got up, had a shower and left.",
      "A past habit or state that is not true now: We lived in a village when I was a child.",
      "Past facts and figures, often with a year: In 1990, 40% of households owned a car.",
    ],
    form: [
      {
        label: "Positive",
        pattern: "subject + past form (regular: verb + -ed; irregular: learn it)",
        example: "She worked late. They went home.",
      },
      {
        label: "Negative",
        pattern: "subject + did not (didn't) + base verb",
        example: "She didn't work late. They did not go home.",
      },
      {
        label: "Question",
        pattern: "(Wh-word) + did + subject + base verb?",
        example: "Did she work late? Where did they go?",
      },
    ],
    timeline: {
      picture: "past ──●─────────── now\n     yesterday",
      caption: "One finished point in the past. It is over and has no link to now.",
    },
    bn: "অতীতে কোনো কাজ শুরু হয়ে শেষ হয়ে গেছে বোঝাতে Past simple ব্যবহার হয়, যেমন 'আমি গতকাল বাজারে গিয়েছিলাম' = I went to the market yesterday। Negative ও Question-এ did বসে, আর তখন মূল verb আবার base form-এ ফিরে যায় (did go, did went নয়)।",
    examples: [
      "We visited the old fort last weekend.",
      "My father stopped smoking ten years ago.",
      "I didn't understand the question, so I asked the teacher.",
      "Did you see the news last night?",
      "In 2005, the company sold 2 million phones.",
    ],
    mistakes: [
      {
        wrong: "I did not went to class.",
        right: "I did not go to class.",
        why: "After did / didn't, use the base verb. The word did already shows the past.",
      },
      {
        wrong: "Yesterday I go to the doctor.",
        right: "Yesterday I went to the doctor.",
        why: "Bangla often shows the time with a word only. In English the verb must change too.",
      },
      {
        wrong: "She studyed hard and stoped at nine.",
        right: "She studied hard and stopped at nine.",
        why: "Spelling: consonant + y → -ied; short verbs ending consonant-vowel-consonant double the last letter (stop → stopped).",
      },
      {
        wrong: "Where you went last night?",
        right: "Where did you go last night?",
        why: "Questions need did before the subject, and the verb goes back to the base form.",
      },
    ],
    signals: ["yesterday", "last week / month / year", "ago", "in 2010", "when I was a child", "then", "after that"],
    ieltsTip:
      "Writing Task 1: if the chart shows past years, report it in the past simple — \"In 1990, 40% of households owned a car, but this figure rose to 70% in 2010.\" Learn the irregular trend verbs: rise → rose, fall → fell, grow → grew. Speaking Part 2: most \"Describe a time when…\" topics are past stories, so keep your verbs in the past simple from start to finish.",
    exercises: [
      {
        kind: "gap",
        prompt: "Last summer we ___ (visit) my grandparents in the village.",
        answers: ["visited"],
        explain: "A finished action at a finished time (last summer) takes the past simple: visit → visited.",
      },
      {
        kind: "choose",
        prompt: "She ___ the bus yesterday morning, so she was late.",
        options: ["miss", "missed", "did missed", "was miss"],
        answer: 1,
        explain: "Regular verb in the positive: miss → missed.",
      },
      {
        kind: "correct",
        prompt: "I did not went to class yesterday.",
        answers: ["I did not go to class yesterday.", "I didn't go to class yesterday."],
        explain: "After did not, use the base verb: go, not went.",
      },
      {
        kind: "order",
        words: ["you", "weekend", "where", "last", "did", "go"],
        answers: ["Where did you go last weekend?"],
        explain: "Wh-word + did + subject + base verb.",
      },
      {
        kind: "gap",
        prompt: "They ___ (not / finish) the project on time.",
        answers: ["did not finish", "didn't finish"],
        explain: "Negative: did not / didn't + base verb.",
      },
      {
        kind: "rewrite",
        prompt: "He bought a new phone.",
        instruction: "Make the sentence negative.",
        answers: ["He did not buy a new phone.", "He didn't buy a new phone."],
        explain: "bought → did not buy: the verb goes back to the base form.",
      },
      {
        kind: "choose",
        prompt: "Yesterday I ___ to the market with my mother.",
        options: ["go", "goes", "went", "gone"],
        answer: 2,
        explain: "go is irregular: go → went (gone is the past participle).",
      },
      {
        kind: "correct",
        prompt: "Yesterday I go to the library.",
        answers: ["Yesterday I went to the library.", "Yesterday, I went to the library.", "I went to the library yesterday."],
        explain: "Yesterday needs a past verb: go → went.",
      },
      {
        kind: "gap",
        prompt: "The number of visitors ___ (fall) sharply in 2010.",
        answers: ["fell"],
        explain: "fall is irregular: fall → fell. Common in Task 1.",
      },
      {
        kind: "rewrite",
        prompt: "You studied for the test.",
        instruction: "Make it a question.",
        answers: ["Did you study for the test?"],
        explain: "Question: Did + subject + base verb (studied → study).",
      },
      {
        kind: "order",
        words: ["shop", "I", "after", "the", "at", "stopped", "work"],
        answers: [
          "I stopped at the shop after work.",
          "After work I stopped at the shop.",
          "After work, I stopped at the shop.",
        ],
        explain: "Subject + past verb + place + time (or the time phrase first).",
      },
      {
        kind: "choose",
        prompt: "___ she call you last night?",
        options: ["Did", "Does", "Was", "Has"],
        answer: 0,
        explain: "Last night is finished past time, so the question uses Did + base verb.",
      },
    ],
  },

  // ─────────────────────────── Past continuous ───────────────────────────
  {
    slug: "past-continuous",
    unit: 1,
    title: "Past continuous",
    summary: "Actions in progress in the past: I was reading when the phone rang.",
    uses: [
      "An action in progress at a time in the past: At 8 pm I was having dinner.",
      "A longer action interrupted by a short one: I was reading when the phone rang.",
      "Two actions in progress at the same time: While I was cooking, my brother was cleaning.",
      "Background to a story: The sun was shining and people were walking in the park.",
    ],
    form: [
      {
        label: "Positive",
        pattern: "I/he/she/it + was + verb-ing; you/we/they + were + verb-ing",
        example: "I was walking home. They were talking.",
      },
      {
        label: "Negative",
        pattern: "subject + was not (wasn't) / were not (weren't) + verb-ing",
        example: "She wasn't listening. We were not sleeping.",
      },
      {
        label: "Question",
        pattern: "(Wh-word) + was/were + subject + verb-ing?",
        example: "Were you sleeping? What was he doing?",
      },
    ],
    timeline: {
      picture: "past ──[=====●=====]──── now\n        was reading  ↑ phone rang",
      caption: "The long action (was reading) was in progress; the short action (rang) happened in the middle of it.",
    },
    bn: "অতীতের কোনো নির্দিষ্ট সময়ে কাজটি চলছিল বোঝাতে Past continuous (was/were + verb-ing) ব্যবহার হয়, যেমন 'আমি তখন পড়ছিলাম'। চলমান কাজের মাঝে হঠাৎ অন্য কাজ ঘটলে সেই ছোট কাজটি Past simple-এ বসে: I was reading when the phone rang.",
    examples: [
      "At ten o'clock last night, I was still working on my essay.",
      "It was raining when we left the house.",
      "While my mother was cooking, I was setting the table.",
      "He cut his finger while he was chopping onions.",
      "What were you doing when the lights went out?",
    ],
    mistakes: [
      {
        wrong: "He was go to the office when I saw him.",
        right: "He was going to the office when I saw him.",
        why: "was/were must be followed by verb-ing, not the base verb.",
      },
      {
        wrong: "They was playing cricket.",
        right: "They were playing cricket.",
        why: "Use were with you, we and they; was with I, he, she and it.",
      },
      {
        wrong: "While I was walking home, I was seeing an accident.",
        right: "While I was walking home, I saw an accident.",
        why: "The short, sudden action takes the past simple; only the long background action is continuous.",
      },
      {
        wrong: "I was knowing the answer.",
        right: "I knew the answer.",
        why: "State verbs (know, like, want, believe) are not normally used in continuous forms.",
      },
    ],
    signals: ["when", "while", "as", "at 8 pm yesterday", "at that moment", "all evening"],
    ieltsTip:
      "Speaking Part 2: start your story with the past continuous to set the scene, then use the past simple for the main event — \"I was waiting for a bus outside my college when an old man asked me for directions.\" This mix of tenses shows the examiner a range of grammar, which helps your Grammatical Range and Accuracy score.",
    exercises: [
      {
        kind: "choose",
        prompt: "I ___ dinner when the lights suddenly went out, so I finished it by candlelight.",
        options: ["cooked", "was cooking", "were cooking", "am cooking"],
        answer: 1,
        explain: "The long action in progress (I was cooking) is interrupted by a short one (went out).",
      },
      {
        kind: "gap",
        prompt: "At 9 pm last night, they ___ (watch) a film.",
        answers: ["were watching"],
        explain: "An action in progress at a past time: they + were + verb-ing.",
      },
      {
        kind: "correct",
        prompt: "He was go to work when it started to rain.",
        answers: ["He was going to work when it started to rain."],
        explain: "After was, use verb-ing: was going.",
      },
      {
        kind: "order",
        words: ["reading", "the", "she", "rang", "while", "phone", "was"],
        answers: [
          "The phone rang while she was reading.",
          "While she was reading the phone rang.",
          "While she was reading, the phone rang.",
        ],
        explain: "while + long action (past continuous); the short action is past simple.",
      },
      {
        kind: "rewrite",
        prompt: "I was walking home. I saw an accident.",
        instruction: "Join the two sentences with while.",
        answers: [
          "While I was walking home, I saw an accident.",
          "While I was walking home I saw an accident.",
          "I saw an accident while I was walking home.",
        ],
        explain: "while goes with the long action in the past continuous.",
      },
      {
        kind: "gap",
        prompt: "What ___ (you / do) at 8 o'clock yesterday evening?",
        answers: ["were you doing"],
        explain: "Question: Wh-word + were + subject + verb-ing.",
      },
      {
        kind: "choose",
        prompt: "While we ___ for the bus, it started to snow.",
        options: ["were waiting", "are waiting", "was waiting", "have waiting"],
        answer: 0,
        explain: "we takes were, and the story is in the past: were waiting.",
      },
      {
        kind: "correct",
        prompt: "When I arrived, they were have lunch.",
        answers: ["When I arrived, they were having lunch.", "When I arrived they were having lunch."],
        explain: "were + verb-ing: were having.",
      },
      {
        kind: "rewrite",
        prompt: "She was sleeping at midnight.",
        instruction: "Make the sentence negative.",
        answers: ["She was not sleeping at midnight.", "She wasn't sleeping at midnight."],
        explain: "Negative: was not / wasn't + verb-ing.",
      },
      {
        kind: "gap",
        prompt: "The children ___ (play) outside when it started to rain.",
        answers: ["were playing"],
        explain: "The longer action that was interrupted: were + verb-ing.",
      },
      {
        kind: "order",
        words: ["called", "he", "when", "driving", "was", "you"],
        answers: [
          "He was driving when you called.",
          "When you called he was driving.",
          "When you called, he was driving.",
        ],
        explain: "Long action (was driving) + when + short action (called).",
      },
      {
        kind: "choose",
        prompt: "Sorry, I didn't hear you. I ___ to music.",
        options: ["listened", "listen", "was listening", "were listening"],
        answer: 2,
        explain: "The action was in progress when you spoke: I was listening.",
      },
    ],
  },

  // ───────────────────────────── Past perfect ─────────────────────────────
  {
    slug: "past-perfect",
    unit: 1,
    title: "Past perfect",
    summary: "The earlier past: when I arrived, the train had left.",
    uses: [
      "An action that happened before another past action: When I arrived, the train had left.",
      "With by the time / by + a past year, for something complete before that point: By 2000, the figure had doubled.",
      "With before / after to make the order clear: After she had finished, she went home.",
      "To explain a past situation: He was nervous because he had never flown before.",
    ],
    form: [
      {
        label: "Positive",
        pattern: "subject + had ('d) + past participle",
        example: "She had finished. I'd seen it before.",
      },
      {
        label: "Negative",
        pattern: "subject + had not (hadn't) + past participle",
        example: "They hadn't eaten. He had not called.",
      },
      {
        label: "Question",
        pattern: "(Wh-word) + had + subject + past participle?",
        example: "Had you met him before? Where had they gone?",
      },
    ],
    timeline: {
      picture: "past ──●──────●──────── now\n     train left  I arrived\n     (had left)  (arrived)",
      caption: "Two past actions: the earlier one takes had + past participle.",
    },
    bn: "অতীতের দুটি কাজের মধ্যে যেটি আগে ঘটেছিল, সেটিতে Past perfect (had + past participle) বসে। যেমন 'আমি পৌঁছানোর আগেই ট্রেন ছেড়ে দিয়েছিল' = When I arrived, the train had left। শুধু একটি অতীত ঘটনা হলে Past simple-ই যথেষ্ট।",
    examples: [
      "When we got to the cinema, the film had already started.",
      "I couldn't pay because I had left my wallet at home.",
      "By the time she was 20, she had learned three languages.",
      "After he had checked the answers, he handed in the paper.",
      "By 2015, the number of mobile users had risen to 90 million.",
    ],
    mistakes: [
      {
        wrong: "I had met my cousin at the market yesterday.",
        right: "I met my cousin at the market yesterday.",
        why: "One simple past event does not need the past perfect. Use it only when you need to show an earlier past.",
      },
      {
        wrong: "When I reached the station, the train has left.",
        right: "When I reached the station, the train had left.",
        why: "The story is in the past, so the earlier action takes had, not has.",
      },
      {
        wrong: "She had went home before I called.",
        right: "She had gone home before I called.",
        why: "After had, use the past participle (gone), not the past simple (went).",
      },
      {
        wrong: "By 2010, sales have doubled.",
        right: "By 2010, sales had doubled.",
        why: "By + a past year looks back from a past point, so use had + past participle.",
      },
    ],
    signals: ["by the time", "by 2000", "before", "after", "already", "never … before", "when (= earlier action)"],
    ieltsTip:
      "Writing Task 1: use by + year with the past perfect to describe change up to a past point — \"By 2000, the figure had doubled.\" One or two such sentences in a past-data report show a wider grammar range. Do not overuse it: most Task 1 sentences stay in the past simple. Speaking Part 2: use it to give background — \"I had never seen the sea before that trip.\"",
    exercises: [
      {
        kind: "gap",
        prompt: "When we arrived at the cinema, the film ___ (already / start).",
        answers: ["had already started"],
        explain: "The film started before we arrived: had + already + past participle.",
      },
      {
        kind: "choose",
        prompt: "By the time the police came, the thief ___.",
        options: ["escaped", "had escaped", "has escaped", "was escaping"],
        answer: 1,
        explain: "By the time + past: the earlier, completed action takes the past perfect.",
      },
      {
        kind: "correct",
        prompt: "She had finish her homework before dinner.",
        answers: ["She had finished her homework before dinner.", "She'd finished her homework before dinner."],
        explain: "had + past participle: had finished.",
      },
      {
        kind: "order",
        words: ["doubled", "the", "2000", "had", "by", "figure"],
        answers: ["By 2000 the figure had doubled.", "By 2000, the figure had doubled.", "The figure had doubled by 2000."],
        explain: "By + past year + had + past participle.",
      },
      {
        kind: "rewrite",
        prompt: "I finished my work. Then I went to bed.",
        instruction: "Join the sentences with after. Use the past perfect for the earlier action.",
        answers: [
          "After I had finished my work, I went to bed.",
          "After I had finished my work I went to bed.",
          "After I'd finished my work, I went to bed.",
          "After I'd finished my work I went to bed.",
          "I went to bed after I had finished my work.",
          "I went to bed after I'd finished my work.",
        ],
        explain: "The earlier action (finished) takes had + past participle.",
      },
      {
        kind: "choose",
        prompt: "I didn't watch the film with them because I ___ it before.",
        options: ["saw", "have seen", "was seeing", "had seen"],
        answer: 3,
        explain: "Seeing the film happened before the past moment (didn't watch): had seen.",
      },
      {
        kind: "gap",
        prompt: "They ___ (not / eat) anything all day, so they were very hungry.",
        answers: ["had not eaten", "hadn't eaten"],
        explain: "Negative past perfect: had not / hadn't + past participle.",
      },
      {
        kind: "correct",
        prompt: "When I got to the station, the train has left.",
        answers: ["When I got to the station, the train had left.", "When I got to the station the train had left."],
        explain: "The story is in the past, so use had left, not has left.",
      },
      {
        kind: "rewrite",
        prompt: "He had visited London before.",
        instruction: "Make it a question.",
        answers: ["Had he visited London before?"],
        explain: "Question: Had + subject + past participle.",
      },
      {
        kind: "choose",
        prompt: "I ___ my cousin at the market yesterday. It was a nice surprise.",
        options: ["had met", "have met", "met", "had meet"],
        answer: 2,
        explain: "A single finished event with yesterday needs only the past simple.",
      },
      {
        kind: "gap",
        prompt: "By the time I was 18, I ___ (live) in three different cities.",
        answers: ["had lived"],
        explain: "By the time + past point: had + past participle.",
      },
      {
        kind: "order",
        words: ["that", "flown", "she", "before", "never", "trip", "had"],
        answers: [
          "She had never flown before that trip.",
          "Before that trip she had never flown.",
          "Before that trip, she had never flown.",
        ],
        explain: "had + never + past participle (fly → flown).",
      },
    ],
  },

  // ──────────────────────── Past perfect continuous ────────────────────────
  {
    slug: "past-perfect-continuous",
    unit: 1,
    title: "Past perfect continuous",
    summary: "How long something had been happening: we had been waiting for an hour.",
    uses: [
      "An action that continued for some time up to a point in the past: We had been waiting for an hour when the bus came.",
      "To explain a past result: Her eyes were red because she had been crying.",
      "With for / since and how long, to stress the duration before a past moment.",
      "For a trend that continued before a past change: Sales had been rising for years before they fell.",
    ],
    form: [
      {
        label: "Positive",
        pattern: "subject + had ('d) been + verb-ing",
        example: "I had been working. They'd been talking.",
      },
      {
        label: "Negative",
        pattern: "subject + had not (hadn't) been + verb-ing",
        example: "She hadn't been sleeping well.",
      },
      {
        label: "Question",
        pattern: "(How long) + had + subject + been + verb-ing?",
        example: "How long had you been waiting?",
      },
    ],
    timeline: {
      picture: "past ──[==========]●──────── now\n       had been waiting  bus came",
      caption: "A long action that continued right up to another past moment.",
    },
    bn: "অতীতের কোনো মুহূর্তের আগে থেকে একটি কাজ কিছুক্ষণ ধরে চলছিল বোঝাতে Past perfect continuous (had been + verb-ing) ব্যবহার হয়। যেমন 'বাস আসার আগে আমরা এক ঘণ্টা ধরে অপেক্ষা করছিলাম' = We had been waiting for an hour when the bus came।",
    examples: [
      "We had been waiting for an hour when the bus finally came.",
      "She was tired because she had been working all day.",
      "The ground was wet. It had been raining all night.",
      "How long had you been living there before you moved?",
      "Prices had been rising for five years before they started to fall in 2008.",
    ],
    mistakes: [
      {
        wrong: "I was waiting for two hours when he arrived.",
        right: "I had been waiting for two hours when he arrived.",
        why: "for + a period up to a past moment needs had been + verb-ing, not was + verb-ing.",
      },
      {
        wrong: "They had been play for an hour.",
        right: "They had been playing for an hour.",
        why: "After had been, use verb-ing.",
      },
      {
        wrong: "She had been knowing him for years.",
        right: "She had known him for years.",
        why: "State verbs (know, own, believe) take the past perfect simple, not the continuous.",
      },
      {
        wrong: "He have been working there since 2015 when I met him.",
        right: "He had been working there since 2015 when I met him.",
        why: "The point of view is in the past (when I met him), so use had, not have.",
      },
    ],
    signals: ["for", "since", "how long", "all day / all night", "before", "when", "by the time"],
    ieltsTip:
      "Speaking Part 2: use it to explain why something happened in your story — \"I was exhausted because I had been studying for twelve hours.\" Writing Task 1: it can show a trend that continued before a change — \"Sales had been rising steadily for a decade before they fell in 2008.\" One correct use is enough; do not force it into every answer.",
    exercises: [
      {
        kind: "gap",
        prompt: "She was tired because she ___ (work) all day.",
        answers: ["had been working"],
        explain: "A long activity up to a past moment explains a past result: had been + verb-ing.",
      },
      {
        kind: "choose",
        prompt: "By the time the bus came, we ___ for an hour.",
        options: ["had been waiting", "were waiting", "have been waiting", "waited"],
        answer: 0,
        explain: "for an hour up to a past moment (the bus came): had been waiting.",
      },
      {
        kind: "correct",
        prompt: "They had been play football for two hours when it started to rain.",
        answers: [
          "They had been playing football for two hours when it started to rain.",
          "They'd been playing football for two hours when it started to rain.",
        ],
        explain: "After had been, use verb-ing: playing.",
      },
      {
        kind: "order",
        words: ["English", "you", "had", "long", "studying", "been", "how"],
        answers: ["How long had you been studying English?"],
        explain: "How long + had + subject + been + verb-ing.",
      },
      {
        kind: "rewrite",
        prompt: "He had been sleeping well before the exam.",
        instruction: "Make the sentence negative.",
        answers: ["He had not been sleeping well before the exam.", "He hadn't been sleeping well before the exam."],
        explain: "Negative: had not / hadn't + been + verb-ing.",
      },
      {
        kind: "choose",
        prompt: "Her eyes were red and her face was wet. She ___.",
        options: ["cried", "has been crying", "had been crying", "was cry"],
        answer: 2,
        explain: "An activity before a past moment explains what we saw: had been crying.",
      },
      {
        kind: "gap",
        prompt: "How long ___ (you / wait) before the doctor saw you?",
        answers: ["had you been waiting", "had you waited"],
        explain: "How long + a period before a past moment: had you been waiting (had you waited is also fine).",
      },
      {
        kind: "correct",
        prompt: "I was waiting for two hours when he finally arrived.",
        answers: [
          "I had been waiting for two hours when he finally arrived.",
          "I'd been waiting for two hours when he finally arrived.",
        ],
        explain: "for two hours up to a past moment: had been waiting, not was waiting.",
      },
      {
        kind: "rewrite",
        prompt: "It rained all night. The roads were wet in the morning.",
        instruction: "Make one sentence with because. Use the past perfect continuous.",
        answers: [
          "The roads were wet in the morning because it had been raining all night.",
          "The roads were wet in the morning because it'd been raining all night.",
          "Because it had been raining all night, the roads were wet in the morning.",
          "Because it had been raining all night the roads were wet in the morning.",
        ],
        explain: "The long earlier activity (raining) explains the past result (wet roads).",
      },
      {
        kind: "gap",
        prompt: "Sales ___ (rise) steadily for five years before they fell in 2008.",
        answers: ["had been rising", "had risen"],
        explain: "A trend continuing before a past change: had been rising (had risen is also correct).",
      },
      {
        kind: "order",
        words: ["years", "living", "they", "ten", "been", "there", "for", "had"],
        answers: ["They had been living there for ten years."],
        explain: "subject + had been + verb-ing + for + period.",
      },
      {
        kind: "choose",
        prompt: "When I met him, he ___ in that company since 2015.",
        options: ["worked", "has been working", "was working", "had been working"],
        answer: 3,
        explain: "since 2015 up to a past moment (when I met him): had been working.",
      },
    ],
  },
];
