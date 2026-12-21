import type { GrammarLesson } from "./types";

/** For exact-marked items: accept each sentence with and without its final full stop. */
function stops(...sentences: string[]): string[] {
  return sentences.flatMap((s) => [s, s.replace(/\.$/, "")]);
}

export const connectingLessons: GrammarLesson[] = [
  // ───────────────────────────── 1. Comparatives and superlatives ─────────────────────────────
  {
    slug: "comparatives-superlatives",
    unit: 5,
    title: "Comparatives and superlatives",
    summary: "Compare two things (bigger, more expensive) or pick the top one (the biggest) — essential for Task 1 data.",
    uses: [
      "Comparative (-er / more + adjective + than) to compare two things: \"Dhaka is bigger than Sylhet.\"",
      "Superlative (the + -est / the most) to pick one from three or more: \"the largest proportion\".",
      "As + adjective + as for equal things; not as … as for less: \"Khulna is not as crowded as Dhaka.\"",
      "Twice / three times as … as, and slightly / much / far + comparative, to describe the size of a difference in data.",
    ],
    form: [
      {
        label: "Short adjectives (1 syllable)",
        pattern: "adjective + -er / the + adjective + -est",
        example: "cheap → cheaper → the cheapest; big → bigger → the biggest",
      },
      {
        label: "Adjectives ending in -y",
        pattern: "-y → -ier / the -iest",
        example: "easy → easier → the easiest; busy → busier → the busiest",
      },
      {
        label: "Long adjectives (2+ syllables)",
        pattern: "more / the most + adjective",
        example: "expensive → more expensive → the most expensive",
      },
      {
        label: "Irregular",
        pattern: "good → better → the best; bad → worse → the worst; far → further → the furthest",
        example: "Her score was better than mine, but Tanvir's was the best.",
      },
      {
        label: "Equal / not equal",
        pattern: "as + adjective + as / not as + adjective + as",
        example: "The bus is as fast as the train. The bus is not as comfortable as the train.",
      },
      {
        label: "Data comparisons",
        pattern: "twice as many/much … as; slightly / much / far + comparative + than",
        example: "Twice as many students chose science as arts. Sales were slightly higher in May.",
      },
    ],
    bn: "দুটি জিনিসের তুলনা করতে comparative (-er / more + adjective + than) এবং তিন বা তার বেশি জিনিসের মধ্যে সবচেয়ে বেশি বোঝাতে superlative (the + -est / the most) ব্যবহার করুন। একই শব্দে more আর -er একসাথে বসে না, তাই \"more better\" বা \"the most biggest\" ভুল।",
    examples: [
      "Living in Dhaka is more expensive than living in Khulna.",
      "This is the easiest way to learn new vocabulary.",
      "Laptops are not as cheap as they were five years ago.",
      "Twice as many people used mobile banking in 2020 as in 2015.",
      "Agriculture accounted for the largest proportion of jobs in the region.",
    ],
    mistakes: [
      {
        wrong: "My English is more better now.",
        right: "My English is better now.",
        why: "\"Better\" is already comparative, so do not add \"more\".",
      },
      {
        wrong: "Dhaka is the most biggest city in Bangladesh.",
        right: "Dhaka is the biggest city in Bangladesh.",
        why: "Use either -est or \"the most\", never both.",
      },
      {
        wrong: "Rice is more cheaper than meat.",
        right: "Rice is cheaper than meat.",
        why: "Short adjectives take -er alone; \"more\" is only for long adjectives.",
      },
      {
        wrong: "Sylhet is greener then Dhaka.",
        right: "Sylhet is greener than Dhaka.",
        why: "Comparisons use \"than\"; \"then\" means \"after that\".",
      },
    ],
    signals: ["than", "as … as", "the most", "the least", "twice as", "slightly", "much", "far"],
    ieltsTip:
      "Task 1 charts are all about comparison, and accurate forms raise your Grammatical Range and Accuracy score. Go beyond \"more than\": write \"Twice as many women as men used the library\", \"Spending on food was slightly higher than spending on rent\" and \"Transport made up the largest proportion of the budget\". In Speaking, a quick comparison (\"Sylhet is far quieter than Dhaka\") shows range.",
    exercises: [
      {
        kind: "gap",
        prompt: "Dhaka is ___ (big) than Sylhet.",
        answers: ["bigger", "much bigger", "far bigger", "a lot bigger"],
        explain: "One-syllable adjectives ending consonant-vowel-consonant double the last letter: big → bigger.",
      },
      {
        kind: "choose",
        prompt: "This is ___ book I have ever read.",
        options: ["the most interesting", "the more interesting", "most interesting", "the interestingest"],
        answer: 0,
        explain: "A long adjective takes \"the most\" in the superlative.",
      },
      {
        kind: "correct",
        prompt: "My new phone is more better than my old one.",
        answers: [
          "My new phone is better than my old one.",
          "My new phone is much better than my old one.",
          "My new phone is far better than my old one.",
        ],
        explain: "\"Better\" is already the comparative of \"good\", so \"more\" must go.",
      },
      {
        kind: "order",
        words: ["Twice", "as", "many", "students", "chose", "science", "as", "arts."],
        answers: ["Twice as many students chose science as arts.", "Twice as many students chose arts as science."],
        explain: "\"Twice as many + plural noun + as\" compares the size of two groups.",
      },
      {
        kind: "gap",
        prompt: "Rent in Dhaka is twice ___ (expensive) rent in Khulna.",
        answers: ["as expensive as"],
        explain: "Multiples use \"twice / three times + as + adjective + as\".",
      },
      {
        kind: "choose",
        prompt: "Of the four cities, Chattogram had ___ proportion of factory workers.",
        options: ["the larger", "the most large", "the largest", "larger"],
        answer: 2,
        explain: "Comparing four cities needs the superlative, and \"large\" takes -est.",
      },
      {
        kind: "rewrite",
        prompt: "Khulna is smaller than Dhaka.",
        instruction: "Keep the meaning. Start with \"Khulna\" and use \"not as … as\".",
        answers: [
          "Khulna is not as big as Dhaka.",
          "Khulna isn't as big as Dhaka.",
          "Khulna is not as large as Dhaka.",
          "Khulna isn't as large as Dhaka.",
          "Khulna is not so big as Dhaka.",
          "Khulna isn't so big as Dhaka.",
        ],
        explain: "\"Not as + adjective + as\" means less than the other thing.",
      },
      {
        kind: "correct",
        prompt: "This laptop is more cheaper than that one.",
        answers: ["This laptop is cheaper than that one.", "This laptop is much cheaper than that one."],
        explain: "\"Cheap\" is a short adjective, so it takes -er without \"more\".",
      },
      {
        kind: "gap",
        prompt: "Today is ___ (hot) day of the year so far.",
        answers: ["the hottest"],
        explain: "One day out of the whole year needs \"the\" + superlative; hot → hottest.",
      },
      {
        kind: "choose",
        prompt: "My English is getting ___ every month.",
        options: ["good", "more good", "best", "better"],
        answer: 3,
        explain: "\"Good\" has the irregular comparative \"better\".",
      },
      {
        kind: "rewrite",
        prompt: "No other building in our town is as tall as the new hospital.",
        instruction: "Rewrite with a superlative. Start with \"The new hospital\".",
        answers: [
          "The new hospital is the tallest building in our town.",
          "The new hospital is the tallest building in town.",
          "The new hospital is the tallest in our town.",
        ],
        explain: "\"No other … as tall as\" has the same meaning as \"the tallest\".",
      },
      {
        kind: "order",
        words: ["Sales", "were", "slightly", "higher", "in", "May", "than", "in", "April."],
        answers: [
          "Sales were slightly higher in May than in April.",
          "In May sales were slightly higher than in April.",
          "In May, sales were slightly higher than in April.",
        ],
        explain: "\"Slightly\" before a comparative shows a small difference — useful in Task 1.",
      },
    ],
  },

  // ───────────────────────────── 2. Relative clauses ─────────────────────────────
  {
    slug: "relative-clauses",
    unit: 5,
    title: "Relative clauses",
    summary: "Use who, which, that, whose and where to add information and join short sentences.",
    uses: [
      "Who (or that) for people, which (or that) for things, whose for possession, where for places.",
      "Defining clauses tell us WHICH person or thing: no commas, and \"that\" is fine.",
      "Non-defining clauses add extra information: put commas around them and never use \"that\".",
      "Reduced clauses drop who/which + be: \"the students (who are) sitting at the back\".",
    ],
    form: [
      {
        label: "Defining (no commas)",
        pattern: "noun + who / which / that + clause",
        example: "The teacher who helped me is from Sylhet.",
      },
      {
        label: "Non-defining (commas)",
        pattern: "noun, + who / which + clause, (no \"that\")",
        example: "My father, who is a doctor, works in Khulna.",
      },
      {
        label: "Possession",
        pattern: "noun + whose + noun + verb",
        example: "The student whose phone was lost reported it.",
      },
      {
        label: "Place",
        pattern: "place + where + subject + verb (no \"in\" at the end)",
        example: "This is the office where I work.",
      },
      {
        label: "Object pronoun dropped",
        pattern: "noun + (that/which/who) + subject + verb",
        example: "The book (that) I bought was cheap.",
      },
      {
        label: "Reduced clause",
        pattern: "noun + verb-ing / past participle",
        example: "People living in cities pay more rent. Goods made in China are cheap.",
      },
    ],
    bn: "Relative clause একটি noun সম্পর্কে বাড়তি তথ্য দেয়: মানুষের জন্য who, জিনিসের জন্য which/that, মালিকানার জন্য whose, আর জায়গার জন্য where। তথ্যটি অপরিহার্য না হলে (non-defining) দুই পাশে comma দিন এবং that ব্যবহার করবেন না। বাংলার মতো clause-এর ভেতরে আবার it বা him বসাবেন না।",
    examples: [
      "Students who study every day usually make faster progress.",
      "Dhaka, which is the capital of Bangladesh, has very heavy traffic.",
      "I need an app that can check my grammar.",
      "This is the café where we meet after work.",
      "People whose jobs involve computers often have eye problems.",
    ],
    mistakes: [
      {
        wrong: "The man which fixed my laptop was very fast.",
        right: "The man who fixed my laptop was very fast.",
        why: "Use who (or that) for people; which is for things.",
      },
      {
        wrong: "This is the city where I live in.",
        right: "This is the city where I live.",
        why: "\"Where\" already means \"in which\", so do not add \"in\" at the end.",
      },
      {
        wrong: "The book that I read it was boring.",
        right: "The book that I read was boring.",
        why: "The relative pronoun replaces \"it\", so do not repeat the object.",
      },
      {
        wrong: "My mother, that works in a bank, is very busy.",
        right: "My mother, who works in a bank, is very busy.",
        why: "Non-defining clauses (with commas) cannot use \"that\".",
      },
    ],
    signals: ["who", "which", "that", "whose", "where", "when"],
    ieltsTip:
      "Relative clauses turn short, simple sentences into complex ones, which examiners need to see for band 7 in Grammatical Range. In Task 2, write \"Young people who spend hours online may become isolated\" instead of two short sentences. In Task 1, use a reduced clause: \"the number of people living in cities\". Put commas around non-defining clauses — missing commas are a common accuracy error.",
    exercises: [
      {
        kind: "gap",
        prompt: "This is the hospital ___ my sister works.",
        answers: ["where", "in which", "at which"],
        explain: "For a place followed by subject + verb, use \"where\".",
      },
      {
        kind: "correct",
        prompt: "The man which helped me was very kind.",
        answers: ["The man who helped me was very kind.", "The man that helped me was very kind."],
        explain: "A person needs \"who\" or \"that\", not \"which\".",
      },
      {
        kind: "order",
        words: ["The", "student", "whose", "laptop", "was", "stolen", "called", "the", "police."],
        answers: ["The student whose laptop was stolen called the police."],
        explain: "\"Whose\" + noun shows possession: the student's laptop.",
      },
      {
        kind: "rewrite",
        exact: true,
        prompt: "Dhaka is the capital of Bangladesh. It is very crowded.",
        instruction: "Join the sentences with \"which\" (non-defining). Start with \"Dhaka\" and put commas in the right places.",
        answers: stops(
          "Dhaka, which is the capital of Bangladesh, is very crowded.",
          "Dhaka, which is very crowded, is the capital of Bangladesh.",
        ),
        explain: "Extra information about a unique place goes in a non-defining clause with a comma on each side.",
      },
      {
        kind: "choose",
        prompt: "Which sentence is punctuated correctly? (I have only one mother.)",
        options: [
          "My mother who works in a bank, speaks three languages.",
          "My mother, who works in a bank, speaks three languages.",
          "My mother, that works in a bank, speaks three languages.",
        ],
        answer: 1,
        explain: "Extra information needs two commas, and \"that\" is not allowed in non-defining clauses.",
      },
      {
        kind: "gap",
        prompt: "I really liked the book ___ you gave me.",
        answers: ["that", "which"],
        explain: "For a thing in a defining clause, \"that\" or \"which\" both work (you could also leave it out).",
      },
      {
        kind: "correct",
        prompt: "This is the city where I live in.",
        answers: [
          "This is the city where I live.",
          "This is the city that I live in.",
          "This is the city which I live in.",
          "This is the city I live in.",
          "This is the city in which I live.",
        ],
        explain: "\"Where\" already includes the meaning of \"in\", so the extra \"in\" goes.",
      },
      {
        kind: "rewrite",
        prompt: "The students who are sitting at the back cannot hear the teacher.",
        instruction: "Shorten the relative clause (make a reduced relative clause).",
        answers: [
          "The students sitting at the back cannot hear the teacher.",
          "The students sitting at the back can't hear the teacher.",
        ],
        explain: "Drop \"who are\" and keep the -ing form.",
      },
      {
        kind: "correct",
        prompt: "The book that I read it last week was boring.",
        answers: [
          "The book that I read last week was boring.",
          "The book which I read last week was boring.",
          "The book I read last week was boring.",
        ],
        explain: "\"That\" already stands for the book, so \"it\" must be removed.",
      },
      {
        kind: "choose",
        prompt: "My laptop, ___ I bought last year, is already slow.",
        options: ["that", "which", "who", "where"],
        answer: 1,
        explain: "With commas (non-defining) use \"which\" for things; \"that\" is not possible.",
      },
      {
        kind: "correct",
        exact: true,
        prompt: "Sylhet which is famous for its tea gardens attracts many tourists.",
        answers: stops("Sylhet, which is famous for its tea gardens, attracts many tourists."),
        explain: "There is only one Sylhet, so the extra information needs a comma on each side.",
      },
      {
        kind: "order",
        words: ["The", "company", "that", "I", "work", "for", "makes", "mobile", "phones."],
        answers: ["The company that I work for makes mobile phones."],
        explain: "In a defining clause the preposition can go at the end: \"that I work for\".",
      },
    ],
  },

  // ───────────────────────────── 3. Prepositions ─────────────────────────────
  {
    slug: "prepositions",
    unit: 5,
    title: "Prepositions of time and place",
    summary: "In, on, at, by, until, during, for — plus the prepositions Task 1 uses to describe change.",
    uses: [
      "Time: in for months, years and parts of the day; on for days and dates; at for clock times and night.",
      "Place: in for cities, countries and inside spaces; on for surfaces and streets; at for exact points (at the station).",
      "By = not later than (a deadline); until = up to that time (continuing). During + noun says when; for + period says how long.",
      "From … to / between … and for a range of time or values.",
      "Task 1 change: rose by (the amount), rose to (the final figure), an increase of (the amount) in (the thing).",
    ],
    form: [
      { label: "in (time)", pattern: "in + month / year / season / the morning", example: "in May, in 2010, in the evening" },
      { label: "on (time)", pattern: "on + day / date", example: "on Monday, on 16 December, on Friday morning" },
      { label: "at (time)", pattern: "at + clock time / night / the weekend (UK)", example: "at 7 o'clock, at night" },
      { label: "Place", pattern: "in + city/room; on + street/surface; at + point/building", example: "in Chattogram, on the table, at the bus stop" },
      { label: "by / until", pattern: "by + deadline; until + end of a continuing action", example: "Submit it by Friday. I worked until midnight." },
      { label: "during / for", pattern: "during + noun (when); for + length of time", example: "during the lecture; for two hours" },
      {
        label: "Task 1 change",
        pattern: "rose by + amount; rose to + final value; an increase of + amount + in + noun; between X and Y",
        example: "Prices rose by 10% to 50 taka. There was an increase of 10% in prices between 2000 and 2010.",
      },
    ],
    bn: "সময়ের জন্য: মাস ও বছরে in, দিন ও তারিখে on, ঘড়ির সময়ে at। জায়গার জন্য: শহর ও দেশে in, রাস্তা বা কোনো কিছুর উপরে on, নির্দিষ্ট বিন্দুতে at। Task 1-এ rose by 10% মানে পরিবর্তনের পরিমাণ, আর rose to 50% মানে শেষ মান।",
    examples: [
      "My exam is on 14 March at 9 o'clock.",
      "I have lived in Khulna for six years.",
      "Please send the report by Thursday.",
      "The number of tourists rose by 20% between 2015 and 2019.",
      "Nobody spoke during the meeting.",
    ],
    mistakes: [
      {
        wrong: "I will see you in Monday.",
        right: "I will see you on Monday.",
        why: "Days and dates take \"on\".",
      },
      {
        wrong: "We discussed about the problem.",
        right: "We discussed the problem.",
        why: "\"Discuss\" takes a direct object; no \"about\" (but \"a discussion about\" is fine).",
      },
      {
        wrong: "The bus reached to Dhaka at noon.",
        right: "The bus reached Dhaka at noon.",
        why: "\"Reach\" takes a direct object; use \"arrived in\" or \"got to\" if you want a preposition.",
      },
      {
        wrong: "I stayed in Sylhet during two weeks.",
        right: "I stayed in Sylhet for two weeks.",
        why: "\"For\" gives a length of time; \"during\" needs a noun like \"the holidays\".",
      },
    ],
    signals: ["in", "on", "at", "by", "until", "during", "for", "from … to", "between … and"],
    ieltsTip:
      "In Task 1, by and to change the meaning of your data: \"Unemployment rose by 5%\" (the change) is different from \"Unemployment rose to 5%\" (the final figure). Mixing them up gives the examiner wrong information and costs marks in Task Achievement as well as Grammar. Use a range of patterns: \"There was an increase of 10% in car sales between 2000 and 2010.\"",
    exercises: [
      {
        kind: "choose",
        prompt: "The meeting is ___ Monday.",
        options: ["in", "on", "at"],
        answer: 1,
        explain: "Days of the week take \"on\".",
      },
      {
        kind: "order",
        words: ["We", "met", "at", "the", "bus", "station", "at", "noon."],
        answers: [
          "We met at the bus station at noon.",
          "We met at noon at the bus station.",
          "At noon we met at the bus station.",
          "At noon, we met at the bus station.",
        ],
        explain: "\"At\" is used for an exact point in place (the station) and in time (noon).",
      },
      {
        kind: "correct",
        prompt: "We will discuss about the problem tomorrow.",
        answers: ["We will discuss the problem tomorrow.", "We'll discuss the problem tomorrow."],
        explain: "\"Discuss\" is followed directly by its object, with no \"about\".",
      },
      {
        kind: "order",
        words: ["The", "price", "of", "rice", "rose", "by", "10%."],
        answers: ["The price of rice rose by 10%."],
        explain: "\"Rose by\" gives the size of the change.",
      },
      {
        kind: "gap",
        prompt: "Unemployment rose ___ 5% in 2010 to 8% in 2020.",
        answers: ["from"],
        explain: "\"From … to\" gives the starting and finishing values.",
      },
      {
        kind: "choose",
        prompt: "I lived in Khulna ___ five years.",
        options: ["during", "since", "for", "in"],
        answer: 2,
        explain: "A length of time (five years) takes \"for\".",
      },
      {
        kind: "correct",
        prompt: "I have a class in Monday morning.",
        answers: ["I have a class on Monday morning."],
        explain: "A specific day, even with \"morning\", takes \"on\".",
      },
      {
        kind: "rewrite",
        prompt: "The number of students went from 200 to 250.",
        instruction: "Rewrite with \"rose by\" and the size of the change.",
        answers: ["The number of students rose by 50.", "The number of students rose by fifty."],
        explain: "\"By\" gives the difference (250 − 200 = 50), not the final number.",
      },
      {
        kind: "gap",
        prompt: "I will wait here ___ you come back.",
        answers: ["until", "till"],
        explain: "\"Until\" shows an action that continues up to a point in time.",
      },
      {
        kind: "correct",
        prompt: "The train reached to Sylhet in the evening.",
        answers: [
          "The train reached Sylhet in the evening.",
          "The train arrived in Sylhet in the evening.",
          "The train got to Sylhet in the evening.",
        ],
        explain: "\"Reach\" takes a direct object, so \"to\" must go.",
      },
      {
        kind: "choose",
        prompt: "Please submit the essay ___ Friday at the latest.",
        options: ["until", "during", "at", "by"],
        answer: 3,
        explain: "\"By\" means \"not later than\" a deadline.",
      },
      {
        kind: "rewrite",
        prompt: "Prices rose by 10%.",
        instruction: "Rewrite using the noun \"increase\". Start with \"There was\".",
        answers: [
          "There was an increase of 10% in prices.",
          "There was a 10% increase in prices.",
          "There was an increase in prices of 10%.",
        ],
        explain: "After the noun \"increase\", use \"of\" for the amount and \"in\" for the thing.",
      },
    ],
  },

  // ───────────────────────────── 4. Linking words ─────────────────────────────
  {
    slug: "linking-words",
    unit: 5,
    title: "Linking words",
    summary: "Add, contrast, explain causes and give examples — with the right grammar and punctuation.",
    uses: [
      "Adding: moreover, in addition, furthermore.",
      "Contrasting: however, although, despite / in spite of, whereas.",
      "Cause and effect: therefore, as a result, because, due to + noun.",
      "Giving examples: for instance, for example, such as.",
      "Use linkers where the logic needs them — not at the start of every sentence.",
    ],
    form: [
      {
        label: "Sentence linkers",
        pattern: "Sentence. However, / Moreover, / Therefore, / As a result, / For instance, + sentence.",
        example: "Buses are cheap. However, they are often late.",
      },
      {
        label: "Although / whereas",
        pattern: "Although + clause, clause. (no \"but\")  /  clause, whereas + clause.",
        example: "Although the course was hard, I passed. Dhaka is busy, whereas Sylhet is calm.",
      },
      {
        label: "Despite / due to",
        pattern: "despite / in spite of / due to + noun or verb-ing (not a full clause)",
        example: "Despite the rain, we went out. The flight was late due to fog.",
      },
      {
        label: "Semicolon",
        pattern: "clause; however, clause.",
        example: "Online classes are flexible; however, they can feel lonely.",
      },
    ],
    bn: "Linking words বাক্য ও ধারণাকে যুক্ত করে: যোগ করতে moreover, বিপরীত বোঝাতে however/although, কারণ-ফল বোঝাতে therefore। Although-এর সাথে but বসে না, আর despite ও due to-এর পরে noun বসে, পুরো clause নয়। প্রতিটি বাক্যে linker দিলে লেখা কৃত্রিম শোনায় এবং Coherence স্কোর কমে যায়।",
    examples: [
      "Public transport reduces traffic. In addition, it is better for the environment.",
      "Although many people work from home, offices are still important.",
      "Despite the high cost, more families are buying cars.",
      "Fuel prices rose sharply. As a result, bus fares increased.",
      "Some jobs, for instance data entry, may disappear because of technology.",
    ],
    mistakes: [
      {
        wrong: "Although it was raining, but we played football.",
        right: "Although it was raining, we played football.",
        why: "Use \"although\" or \"but\", never both in one sentence.",
      },
      {
        wrong: "Despite of the traffic, I arrived on time.",
        right: "Despite the traffic, I arrived on time.",
        why: "\"Despite\" has no \"of\"; \"in spite of\" does.",
      },
      {
        wrong: "The match was cancelled due to it was raining.",
        right: "The match was cancelled due to the rain.",
        why: "\"Due to\" needs a noun; before a clause use \"because\".",
      },
      {
        wrong: "Cars are convenient, however they cause pollution.",
        right: "Cars are convenient. However, they cause pollution.",
        why: "\"However\" starts a new sentence (or follows a semicolon) and takes a comma after it.",
      },
    ],
    signals: ["moreover", "in addition", "however", "although", "despite", "whereas", "therefore", "as a result", "due to", "for instance"],
    ieltsTip:
      "Coherence and Cohesion is a quarter of your Writing score. Band 7 needs a range of linkers used accurately — but examiners lower the score for \"mechanical\" overuse, such as starting every sentence with Moreover or Furthermore. In Task 2, use one clear linker where the logic changes: \"Online learning is cheaper. However, many students miss face-to-face contact.\" In Task 1, \"whereas\" is ideal for contrasts: \"Sales rose in Dhaka, whereas they fell in Khulna.\"",
    exercises: [
      {
        kind: "choose",
        prompt: "___ it was raining, we went to the market.",
        options: ["Despite", "Although", "However", "Because of"],
        answer: 1,
        explain: "A full clause (it was raining) after a contrast word needs \"although\".",
      },
      {
        kind: "correct",
        exact: true,
        prompt: "Online classes are cheap however they can be lonely.",
        answers: stops(
          "Online classes are cheap. However, they can be lonely.",
          "Online classes are cheap; however, they can be lonely.",
        ),
        explain: "\"However\" starts a new sentence or follows a semicolon, and has a comma after it.",
      },
      {
        kind: "correct",
        prompt: "Although the test was hard, but I passed.",
        answers: [
          "Although the test was hard, I passed.",
          "The test was hard, but I passed.",
          "I passed although the test was hard.",
        ],
        explain: "\"Although\" and \"but\" do the same job, so keep only one.",
      },
      {
        kind: "gap",
        prompt: "___ the heavy traffic, I arrived on time. (contrast)",
        answers: ["Despite", "In spite of"],
        explain: "A noun phrase (the heavy traffic) after a contrast needs \"despite\" or \"in spite of\".",
      },
      {
        kind: "correct",
        prompt: "Despite of the rain, the match continued.",
        answers: ["Despite the rain, the match continued.", "In spite of the rain, the match continued."],
        explain: "\"Despite\" is used without \"of\".",
      },
      {
        kind: "order",
        words: ["As", "a", "result,", "many", "people", "lost", "their", "jobs."],
        answers: ["As a result, many people lost their jobs.", "Many people lost their jobs as a result."],
        explain: "\"As a result\" introduces an effect and is followed by a comma at the start.",
      },
      {
        kind: "rewrite",
        exact: true,
        prompt: "Many students work part-time. They still get good marks.",
        instruction: "Join into one sentence that begins with \"Although\". Use the correct punctuation.",
        answers: stops(
          "Although many students work part-time, they still get good marks.",
          "Although many students work part-time, they get good marks.",
        ),
        explain: "When \"although\" starts the sentence, put a comma at the end of its clause.",
      },
      {
        kind: "correct",
        prompt: "The flight was delayed due to it was foggy.",
        answers: [
          "The flight was delayed due to fog.",
          "The flight was delayed due to the fog.",
          "The flight was delayed due to foggy weather.",
          "The flight was delayed due to the foggy weather.",
          "The flight was delayed because it was foggy.",
        ],
        explain: "\"Due to\" needs a noun; with a clause, use \"because\".",
      },
      {
        kind: "gap",
        prompt: "Public transport is cheap. ___, it reduces pollution. (add a point)",
        answers: ["Moreover", "In addition", "Furthermore", "Also", "Additionally", "What is more", "What's more", "Besides"],
        explain: "An extra supporting point takes an adding linker such as \"moreover\".",
      },
      {
        kind: "choose",
        prompt: "Dhaka is very crowded, ___ Sylhet is much quieter.",
        options: ["whereas", "despite", "therefore", "for instance"],
        answer: 0,
        explain: "\"Whereas\" joins two contrasting facts in one sentence.",
      },
      {
        kind: "rewrite",
        prompt: "The roads were flooded, so the schools closed.",
        instruction: "Make two sentences and use \"Therefore\" at the start of the second.",
        answers: ["The roads were flooded. Therefore, the schools closed.", "The roads were flooded. Therefore the schools closed."],
        explain: "\"Therefore\" introduces a result and usually starts a new sentence.",
      },
      {
        kind: "order",
        words: ["For", "instance,", "Dhaka", "has", "serious", "traffic", "problems."],
        answers: [
          "For instance, Dhaka has serious traffic problems.",
          "Dhaka, for instance, has serious traffic problems.",
          "Dhaka has serious traffic problems, for instance.",
        ],
        explain: "\"For instance\" introduces an example to support a point.",
      },
    ],
  },
];
