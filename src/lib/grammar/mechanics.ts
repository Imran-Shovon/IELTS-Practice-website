import type { GrammarLesson } from "./types";

export const mechanicsLessons: GrammarLesson[] = [
  // ─────────────────────────────── 1. Punctuation ───────────────────────────────
  {
    slug: "punctuation",
    unit: 6,
    title: "Punctuation: commas, apostrophes and full stops",
    summary: "Stop comma splices, use commas after linkers and in lists, and put apostrophes in the right place.",
    uses: [
      "A full stop ends a complete sentence. Two complete sentences cannot be joined with only a comma (a comma splice).",
      "Put a comma after an introductory phrase or linker: However, In 2020, On the other hand.",
      "Use commas between items in a list. The comma before \"and\" (the Oxford comma) is optional.",
      "Put commas around a non-defining clause (extra information): Dhaka, which is the capital, is crowded.",
      "Use an apostrophe for possession (the student's book, the students' results), not for plurals (1990s, students).",
    ],
    form: [
      {
        label: "Full stop, not comma splice",
        pattern: "sentence. Sentence.  /  sentence, so/but + sentence  /  sentence; sentence.",
        example: "The bus was late. I took a rickshaw. / The bus was late, so I took a rickshaw.",
      },
      {
        label: "Introductory phrase or linker",
        pattern: "Linker/phrase + comma + main sentence",
        example: "However, the cost is high. / In 2020, exports doubled.",
      },
      {
        label: "List",
        pattern: "A, B and C  (or A, B, and C)",
        example: "The survey covered Dhaka, Sylhet and Khulna.",
      },
      {
        label: "Non-defining clause",
        pattern: "noun + , which/who ... , + rest of sentence",
        example: "My sister, who lives in Chattogram, is a nurse.",
      },
      {
        label: "Apostrophe",
        pattern: "one owner: noun + 's  /  plural owner ending in -s: noun + '  /  plural or decade: no apostrophe",
        example: "the student's essay / the students' essays / in the 1990s",
      },
      {
        label: "Question mark and \"that\"",
        pattern: "direct question + ?  /  indirect question + .  /  no comma before \"that\"",
        example: "Is it expensive? / I wonder if it is expensive. / The data shows that sales rose.",
      },
    ],
    bn: "দুটি সম্পূর্ণ বাক্য শুধু কমা দিয়ে যুক্ত করা যায় না (comma splice); full stop, semicolon অথবা so/but/because ব্যবহার করুন। However, In 2020 এর মতো linker-এর পরে কমা দিন, কিন্তু \"that\"-এর আগে কমা দেবেন না। Apostrophe মালিকানা (possession) বোঝায়, বহুবচন (plural) নয়: students' results ঠিক, কিন্তু 1990's ভুল।",
    examples: [
      "The library closes at eight. Most students leave before then.",
      "However, many families in Dhaka still cannot afford private tuition.",
      "Online courses are cheap, flexible and easy to find.",
      "My manager, who has worked in Sylhet for ten years, speaks the local dialect.",
      "The students' scores rose steadily in the 2010s.",
    ],
    mistakes: [
      {
        wrong: "Traffic in Dhaka is terrible, people spend hours on the road.",
        right: "Traffic in Dhaka is terrible. People spend hours on the road.",
        why: "Two complete sentences need a full stop (or a linker like \"so\"), not just a comma.",
      },
      {
        wrong: "Many student's study abroad.",
        right: "Many students study abroad.",
        why: "A simple plural never takes an apostrophe.",
      },
      {
        wrong: "Car ownership grew fast in the 1990's.",
        right: "Car ownership grew fast in the 1990s.",
        why: "Decades are plurals, so they have no apostrophe.",
      },
      {
        wrong: "Research shows, that exercise improves memory.",
        right: "Research shows that exercise improves memory.",
        why: "Do not put a comma before \"that\" when it introduces what someone says, thinks or shows.",
      },
    ],
    signals: ["however", "moreover", "in addition", "on the other hand", "for example", "which", "who", "'s", "s'"],
    ieltsTip:
      "Grammatical Range and Accuracy in Writing Task 1 and Task 2 counts punctuation errors, and comma splices are one of the most common reasons a script stays at band 6. Check every comma: if both sides are complete sentences, change it to a full stop. Put a comma after linkers (\"However, some people disagree.\") and around non-defining clauses (\"Dhaka, which has over 20 million people, faces serious traffic problems.\"). In Task 1, write decades without an apostrophe: \"in the 1990s\".",
    exercises: [
      {
        kind: "choose",
        prompt: "Which sentence is punctuated correctly?",
        options: [
          "The report shows, that prices rose.",
          "The report shows that prices rose.",
          "The report shows that, prices rose.",
          "The report, shows that prices rose.",
        ],
        answer: 1,
        explain: "There is no comma before or after \"that\" when it introduces what the report shows.",
      },
      {
        kind: "correct",
        exact: true,
        prompt: "The library was full, I studied at home.",
        answers: [
          "The library was full. I studied at home.",
          "The library was full; I studied at home.",
          "The library was full, so I studied at home.",
          "The library was full so I studied at home.",
          "Because the library was full, I studied at home.",
          "As the library was full, I studied at home.",
          "I studied at home because the library was full.",
        ],
        explain: "Two complete sentences joined by only a comma is a comma splice; use a full stop, a semicolon or a linker.",
      },
      {
        kind: "gap",
        exact: true,
        prompt: "The ___ results were published online. (the results of many students)",
        answers: ["students'"],
        explain: "For a plural owner ending in -s, put the apostrophe after the s.",
      },
      {
        kind: "order",
        words: ["hand,", "rents", "On", "are", "the", "in", "high.", "other", "Dhaka"],
        answers: [
          "On the other hand, rents in Dhaka are high.",
          "On the other hand rents in Dhaka are high.",
          "Rents in Dhaka, on the other hand, are high.",
          "Rents in Dhaka on the other hand are high.",
        ],
        explain: "A linker at the start of a sentence is followed by a comma.",
      },
      {
        kind: "rewrite",
        exact: true,
        prompt: "My brother works in Sylhet. He is a doctor.",
        instruction: "Join the sentences with \"who\". You have only one brother, so the clause is extra information.",
        answers: [
          "My brother, who is a doctor, works in Sylhet.",
          "My brother, who works in Sylhet, is a doctor.",
        ],
        explain: "Extra (non-defining) information goes between two commas.",
      },
      {
        kind: "choose",
        prompt: "Which sentence is punctuated correctly?",
        options: [
          "I wonder whether online learning is effective?",
          "Do you think online learning is effective.",
          "I wonder whether online learning is effective.",
          "Do you think, online learning is effective?",
        ],
        answer: 2,
        explain: "An indirect question (I wonder whether ...) is a statement, so it ends with a full stop.",
      },
      {
        kind: "correct",
        exact: true,
        prompt: "Dhaka which is the capital of Bangladesh is very crowded.",
        answers: ["Dhaka, which is the capital of Bangladesh, is very crowded."],
        explain: "A non-defining clause needs a comma before and after it.",
      },
      {
        kind: "gap",
        exact: true,
        prompt: "Mobile phones became common in Bangladesh in the ___. (the decade from 1990 to 1999)",
        answers: ["1990s"],
        explain: "Decades are plurals, so they take no apostrophe.",
      },
      {
        kind: "rewrite",
        exact: true,
        prompt: "The price of rice rose. The price of oil fell.",
        instruction: "Add \"However\" at the start of the second sentence.",
        answers: [
          "The price of rice rose. However, the price of oil fell.",
          "The price of rice rose; however, the price of oil fell.",
        ],
        explain: "\"However\" at the start of a sentence is followed by a comma.",
      },
      {
        kind: "choose",
        prompt: "Which list is punctuated correctly?",
        options: [
          "I need, a pen, a notebook and a calculator.",
          "I need a pen a notebook and a calculator.",
          "I need a pen, a notebook, and, a calculator.",
          "I need a pen, a notebook and a calculator.",
        ],
        answer: 3,
        explain: "Commas separate list items; there is no comma after \"need\" or after \"and\".",
      },
      {
        kind: "correct",
        exact: true,
        prompt: "The course was cheap. However the results were disappointing.",
        answers: [
          "The course was cheap. However, the results were disappointing.",
          "The course was cheap; however, the results were disappointing.",
        ],
        explain: "Put a comma after a linker such as \"However\" at the start of a sentence.",
      },
      {
        kind: "order",
        words: ["results", "the", "2010s.", "The", "in", "improved", "students'"],
        answers: [
          "The students' results improved in the 2010s.",
          "In the 2010s the students' results improved.",
          "In the 2010s, the students' results improved.",
        ],
        explain: "\"Students'\" shows possession by many students; \"2010s\" is a plural with no apostrophe.",
      },
    ],
  },

  // ───────────────────────────── 2. Capital letters ─────────────────────────────
  {
    slug: "capital-letters",
    unit: 6,
    title: "Capital letters",
    summary: "Use capitals for names, places, days and \"I\" — and nowhere else.",
    uses: [
      "Start every sentence with a capital letter, and always write \"I\" as a capital.",
      "Use capitals for names of people, places, nationalities and languages: Sylhet, Bangladeshi, English.",
      "Use capitals for days and months (Monday, March), but not seasons (summer, winter).",
      "Use capitals for titles before names (Dr Rahman, Professor Ahmed) and for proper names of organisations.",
      "Do not use capitals for ordinary nouns in the middle of a sentence (education, government), and do not write your essay in ALL CAPS.",
    ],
    form: [
      {
        label: "Sentence start and \"I\"",
        pattern: "Capital + rest of sentence; \"I\" is always capital",
        example: "Yesterday I visited my aunt.",
      },
      {
        label: "Names, places, nationalities, languages",
        pattern: "Capital first letter",
        example: "Many Bangladeshi students in Khulna learn English and Japanese.",
      },
      {
        label: "Days and months (not seasons)",
        pattern: "Monday, March  /  summer, winter",
        example: "The exam is on Monday 1 March, at the end of winter.",
      },
      {
        label: "Titles",
        pattern: "Title + name: Dr, Mr, Ms, Professor",
        example: "The talk was given by Dr Karim.",
      },
      {
        label: "Ordinary nouns",
        pattern: "lower case in the middle of a sentence",
        example: "The government should spend more on education.",
      },
    ],
    bn: "বাক্যের শুরু, \"I\", মানুষের নাম, জায়গা, জাতীয়তা (nationality), ভাষা, দিন ও মাসের নামে capital letter লাগে, কিন্তু ঋতুর (season) নামে লাগে না। বাক্যের মাঝে education, government-এর মতো সাধারণ শব্দ ছোট হাতের অক্ষরে লিখুন। Writing পরীক্ষায় পুরো লেখা ALL CAPS-এ লিখবেন না।",
    examples: [
      "I moved from Sylhet to Dhaka in January.",
      "My cousin speaks Bangla, English and a little Arabic.",
      "Many Bangladeshi engineers work in the Middle East.",
      "The meeting with Dr Hossain is on Thursday afternoon.",
      "In summer, the government usually warns people about heat waves.",
    ],
    mistakes: [
      {
        wrong: "Every year i visit my grandparents.",
        right: "Every year I visit my grandparents.",
        why: "The pronoun \"I\" is always a capital letter.",
      },
      {
        wrong: "Education is the key to success, so the Government should make it free.",
        right: "Education is the key to success, so the government should make it free.",
        why: "Ordinary nouns like \"government\" are lower case in the middle of a sentence.",
      },
      {
        wrong: "My exam is in Winter.",
        right: "My exam is in winter.",
        why: "Seasons are not capitalised, though days and months are.",
      },
      {
        wrong: "many bangladeshi people speak english.",
        right: "Many Bangladeshi people speak English.",
        why: "Sentence starts, nationalities and languages all need capitals.",
      },
    ],
    signals: ["I", "Monday", "January", "English", "Bangladeshi", "Dr", "summer", "government"],
    ieltsTip:
      "On the Listening and Reading answer sheets you may write in capitals, but in Writing Task 1 and Task 2 you must write normally: capital letters only at sentence starts and for names. Essays in ALL CAPS or with random capitals (\"the Government should improve Education\") lose marks for accuracy. In Task 1, capitalise months and countries: \"In March, exports from Bangladesh reached their highest level.\" In Task 2, keep general nouns small: \"Governments should invest in public transport.\"",
    exercises: [
      {
        kind: "choose",
        prompt: "Which sentence uses capital letters correctly?",
        options: [
          "Last Winter I visited Sylhet.",
          "Last winter I visited sylhet.",
          "Last winter I visited Sylhet.",
          "last winter I visited Sylhet.",
        ],
        answer: 2,
        explain: "Places and sentence starts need capitals; seasons do not.",
      },
      {
        kind: "gap",
        exact: true,
        prompt: "My speaking test is on ___. (the day after Sunday)",
        answers: ["Monday"],
        explain: "Days of the week always start with a capital letter.",
      },
      {
        kind: "correct",
        exact: true,
        prompt: "Yesterday i met my new teacher.",
        answers: ["Yesterday I met my new teacher."],
        explain: "The pronoun \"I\" is always written as a capital.",
      },
      {
        kind: "order",
        words: ["in", "Chattogram", "I", "March", "moved", "2021.", "to"],
        answers: [
          "I moved to Chattogram in March 2021.",
          "In March 2021 I moved to Chattogram.",
          "In March 2021, I moved to Chattogram.",
        ],
        explain: "\"I\", place names and months all take capital letters.",
      },
      {
        kind: "rewrite",
        exact: true,
        prompt: "TECHNOLOGY HAS CHANGED THE WAY PEOPLE WORK.",
        instruction: "Rewrite it in normal sentence case, as you should in the Writing test.",
        answers: ["Technology has changed the way people work."],
        explain: "In Writing, use a capital only at the start of the sentence and for names.",
      },
      {
        kind: "gap",
        exact: true,
        prompt: "Most people in Bangladesh speak ___ at home. (the main language of Bangladesh)",
        answers: ["Bangla", "Bengali"],
        explain: "Names of languages always start with a capital letter.",
      },
      {
        kind: "correct",
        exact: true,
        prompt: "In my view, the Government should spend more on schools.",
        answers: ["In my view, the government should spend more on schools."],
        explain: "\"Government\" is an ordinary noun here, so it is lower case.",
      },
      {
        kind: "choose",
        prompt: "How should you write your answers in the IELTS Writing test?",
        options: [
          "All in capital letters, because they are easier to read",
          "In normal sentence case, with capitals only where they are needed",
          "With a capital letter for every important noun",
        ],
        answer: 1,
        explain: "ALL CAPS is allowed on the Listening and Reading answer sheets, but not in Writing.",
      },
      {
        kind: "gap",
        exact: true,
        prompt: "Electricity bills usually go up in the ___, when everyone uses fans. (the hottest season)",
        answers: ["summer"],
        explain: "Seasons are not capitalised.",
      },
      {
        kind: "correct",
        exact: true,
        prompt: "Many bangladeshi students study in Malaysia.",
        answers: ["Many Bangladeshi students study in Malaysia."],
        explain: "Nationality words always start with a capital letter.",
      },
      {
        kind: "rewrite",
        exact: true,
        prompt: "the report was written by dr rahman.",
        instruction: "Add the capital letters that are needed.",
        answers: [
          "The report was written by Dr Rahman.",
          "The report was written by Dr. Rahman.",
        ],
        explain: "The sentence start, the title \"Dr\" and the name all need capitals.",
      },
      {
        kind: "order",
        words: ["is", "Khulna.", "English", "My", "from", "teacher"],
        answers: ["My English teacher is from Khulna."],
        explain: "Languages and place names take capital letters even in the middle of a sentence.",
      },
    ],
  },
];
