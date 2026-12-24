import type { GrammarLesson } from "./types";

export const basicsLessonsB: GrammarLesson[] = [
  // ───────────────────────────── 1. Adjectives and adverbs ─────────────────────────────
  {
    slug: "adjectives-adverbs",
    unit: 5,
    title: "Adjectives and adverbs",
    summary: "A careful driver drives carefully: when to use an adjective and when to use an adverb.",
    uses: [
      "An adjective describes a noun: \"a careful driver\", \"a sharp rise\".",
      "An adverb describes a verb, an adjective or a whole sentence: \"drives carefully\", \"extremely high\", \"Unfortunately, ...\".",
      "After linking verbs (be, look, seem, feel, become, taste, sound) use an adjective, not an adverb: \"It looks good.\"",
      "-ed adjectives describe how a person feels (bored); -ing adjectives describe the thing that causes the feeling (boring).",
      "In Task 1, both patterns describe trends: \"rose sharply\" (verb + adverb) or \"a sharp rise\" (adjective + noun).",
    ],
    form: [
      { label: "Adjective + noun", pattern: "a/an + adjective + noun", example: "She is a careful driver." },
      { label: "Verb + adverb", pattern: "verb (+ object) + adjective-ly", example: "She drives carefully." },
      { label: "Adverb + adjective", pattern: "very / extremely / quite + adjective", example: "The rent in Dhaka is extremely high." },
      {
        label: "-ly spelling",
        pattern: "quick → quickly; happy → happily (y → ily); gentle → gently (-le → -ly); basic → basically (-ic → -ically)",
        example: "The children played happily in the park.",
      },
      {
        label: "Irregular adverbs",
        pattern: "good → well; fast → fast; hard → hard; late → late (hardly = almost not; lately = recently)",
        example: "He works hard. / He hardly works. (= he does almost no work)",
      },
      {
        label: "Linking verb + adjective",
        pattern: "look / seem / feel / become / taste / sound + adjective",
        example: "The plan sounds good. / I was ill, but now I feel well. (well = healthy)",
      },
      {
        label: "-ed vs -ing",
        pattern: "person + feels -ed (bored, interested)  vs  thing + is -ing (boring, interesting)",
        example: "I was bored because the lecture was boring.",
      },
    ],
    bn: "Adjective (বিশেষণ) noun-কে বর্ণনা করে, আর adverb (ক্রিয়া-বিশেষণ) verb, adjective বা পুরো বাক্যকে বর্ণনা করে: a careful driver, কিন্তু drives carefully। look, seem, feel, become-এর পরে adjective বসে (She looks beautiful)। নিজের অনুভূতি বোঝাতে -ed (I am bored), আর যে জিনিস অনুভূতি তৈরি করে তার জন্য -ing (The class is boring) ব্যবহার করুন।",
    examples: [
      "She speaks English fluently because she practises every day.",
      "The new metro rail is extremely useful for office workers in Dhaka.",
      "I was really interested in the lecture on renewable energy.",
      "The number of smartphone users rose sharply between 2015 and 2020.",
      "This laptop is fast, but the battery runs out quickly.",
    ],
    mistakes: [
      {
        wrong: "He speaks English very good.",
        right: "He speaks English very well.",
        why: "\"Speaks\" is a verb, so it needs the adverb \"well\", not the adjective \"good\".",
      },
      {
        wrong: "I am boring in class.",
        right: "I am bored in class.",
        why: "To describe how you feel, use the -ed adjective; \"I am boring\" means other people find you dull.",
      },
      {
        wrong: "The price increased dramatic.",
        right: "The price increased dramatically.",
        why: "The word describes the verb \"increased\", so it must be an adverb.",
      },
      {
        wrong: "She looks beautifully.",
        right: "She looks beautiful.",
        why: "\"Look\" here is a linking verb, so it takes an adjective.",
      },
    ],
    signals: ["very", "extremely", "really", "look", "seem", "feel", "become", "-ly", "well", "hard", "fast"],
    ieltsTip:
      "In Writing Task 1, switch between the two trend patterns to show range: \"Car sales rose sharply in 2019\" and \"There was a sharp rise in car sales in 2019\". Useful pairs: steady/steadily, slight/slightly, dramatic/dramatically, gradual/gradually. In Speaking, -ed/-ing errors are very noticeable, so say \"I was really interested in science\", not \"I was interesting in science\".",
    exercises: [
      {
        kind: "gap",
        prompt: "She is a careful driver. She drives ___ (careful).",
        answers: ["carefully"],
        explain: "The word describes the verb \"drives\", so use the adverb.",
      },
      {
        kind: "choose",
        prompt: "He speaks English very ___.",
        options: ["good", "well", "goodly"],
        answer: 1,
        explain: "\"Well\" is the adverb of \"good\" and describes how he speaks.",
      },
      {
        kind: "correct",
        prompt: "I was boring during the long lecture.",
        answers: ["I was bored during the long lecture."],
        explain: "Your feeling takes the -ed adjective; the lecture was boring.",
      },
      {
        kind: "order",
        words: ["The", "price", "of", "rice", "increased", "dramatically."],
        answers: ["The price of rice increased dramatically.", "The price of rice dramatically increased."],
        explain: "The adverb \"dramatically\" describes the verb \"increased\".",
      },
      {
        kind: "choose",
        prompt: "This fish curry tastes ___.",
        options: ["deliciously", "more deliciously", "delicious"],
        answer: 2,
        explain: "\"Taste\" is a linking verb here, so it takes an adjective.",
      },
      {
        kind: "gap",
        prompt: "Please speak ___ (quiet). The baby is sleeping.",
        answers: ["quietly"],
        explain: "The word describes how to speak, so use the adverb.",
      },
      {
        kind: "rewrite",
        prompt: "There was a sharp rise in unemployment in 2020.",
        instruction: "Rewrite it with the verb \"rise\" and an adverb.",
        answers: [
          "Unemployment rose sharply in 2020.",
          "Unemployment sharply rose in 2020.",
          "In 2020 unemployment rose sharply.",
          "In 2020, unemployment rose sharply.",
        ],
        explain: "Adjective + noun (a sharp rise) becomes verb + adverb (rose sharply).",
      },
      {
        kind: "correct",
        prompt: "She looks beautifully in her new dress.",
        answers: ["She looks beautiful in her new dress."],
        explain: "\"Look\" is a linking verb, so it is followed by an adjective.",
      },
      {
        kind: "choose",
        prompt: "I have been very busy with my studies ___.",
        options: ["lately", "late", "latest"],
        answer: 0,
        explain: "\"Lately\" means recently; \"late\" means not on time.",
      },
      {
        kind: "gap",
        prompt: "The documentary was really ___ (interest). I want to watch it again.",
        answers: ["interesting"],
        explain: "The documentary causes the feeling, so use the -ing adjective.",
      },
      {
        kind: "rewrite",
        prompt: "He is a hard worker.",
        instruction: "Rewrite it with the verb \"work\" and an adverb.",
        answers: ["He works hard."],
        explain: "\"Hard\" is both the adjective and the adverb; \"hardly\" means almost not.",
      },
      {
        kind: "order",
        words: ["She", "was", "extremely", "happy", "with", "her", "results."],
        answers: ["She was extremely happy with her results."],
        explain: "The adverb \"extremely\" comes before the adjective it describes.",
      },
    ],
  },

  // ───────────────────────────── 2. too, enough, so and such ─────────────────────────────
  {
    slug: "too-enough-so-such",
    unit: 5,
    title: "too, enough, so and such",
    summary: "Say something is a problem (too), sufficient (enough) or very strong (so/such ... that).",
    uses: [
      "Too + adjective means more than we want, so there is a problem: \"too expensive for students to buy\".",
      "Enough means as much as we need: adjective + enough (old enough), enough + noun (enough money).",
      "So + adjective/adverb + that shows a result: \"so hot that we stayed inside\".",
      "Such + (a/an) + adjective + noun + that does the same job with a noun: \"such a hot day that ...\".",
      "Very only makes a word stronger; \"very hot\" is not necessarily a problem, but \"too hot\" is.",
    ],
    form: [
      {
        label: "too",
        pattern: "too + adjective/adverb (+ for someone) + to-infinitive",
        example: "The flat is too expensive for students to rent.",
      },
      { label: "adjective + enough", pattern: "(not) + adjective/adverb + enough (+ to-infinitive)", example: "He is not old enough to vote." },
      { label: "enough + noun", pattern: "enough + plural / uncountable noun", example: "We don't have enough money for a car." },
      { label: "so ... that", pattern: "so + adjective/adverb + that + clause", example: "The exam was so difficult that many students failed." },
      {
        label: "such ... that",
        pattern: "such + a/an + adjective + singular noun + that  /  such + adjective + plural or uncountable noun",
        example: "It was such a long queue that we left. / Dhaka has such heavy traffic.",
      },
    ],
    bn: "too মানে প্রয়োজনের চেয়ে বেশি, তাই সমস্যা (too hot to drink); very শুধু জোর বাড়ায়। enough বসে adjective-এর পরে (old enough) কিন্তু noun-এর আগে (enough money)। so-এর পরে শুধু adjective/adverb বসে, আর such-এর পরে noun থাকে (such a beautiful city); plural বা uncountable noun-এর আগে a/an হবে না (such kind people)।",
    examples: [
      "The bus was too crowded for us to get on.",
      "My younger brother is not tall enough to reach the top shelf.",
      "There aren't enough teachers in rural schools.",
      "The lecture was so interesting that nobody looked at their phone.",
      "Chattogram has such beautiful hills that many tourists visit every year.",
    ],
    mistakes: [
      {
        wrong: "He is enough old to drive.",
        right: "He is old enough to drive.",
        why: "\"Enough\" comes after an adjective.",
      },
      {
        wrong: "This phone is too much expensive.",
        right: "This phone is too expensive.",
        why: "Use \"too\" directly before an adjective; \"too much\" goes before an uncountable noun (too much sugar).",
      },
      {
        wrong: "Sylhet is so a beautiful city.",
        right: "Sylhet is such a beautiful city.",
        why: "Before a/an + adjective + noun, use \"such\", not \"so\".",
      },
      {
        wrong: "The food here is too good. (meaning very good)",
        right: "The food here is very good.",
        why: "\"Too\" suggests a problem; use \"very\" or \"really\" for praise. Also, \"such kind people\" is correct, but \"such a kind people\" is wrong because \"people\" is plural.",
      },
    ],
    signals: ["too", "enough", "not ... enough", "so ... that", "such ... that", "very", "too much", "too many"],
    ieltsTip:
      "In Writing Task 2, \"too ... to\" and \"not ... enough\" state problems clearly: \"Public transport in many cities is too expensive for low-income workers to use every day.\" In Speaking, \"so/such ... that\" lets you add a result and extend your answer: \"Dhaka has such heavy traffic that I usually leave home an hour early.\"",
    exercises: [
      {
        kind: "choose",
        prompt: "The suitcase is ___ heavy for me to carry.",
        options: ["too", "enough", "such", "very much"],
        answer: 0,
        explain: "\"Too + adjective + to\" means there is a problem: I can't carry it.",
      },
      {
        kind: "gap",
        prompt: "The tea is ___ hot to drink. Let it cool down. (too / enough)",
        answers: ["too"],
        explain: "It is more than we want, so we can't drink it.",
      },
      {
        kind: "correct",
        prompt: "My brother is enough old to live alone.",
        answers: ["My brother is old enough to live alone."],
        explain: "\"Enough\" goes after the adjective.",
      },
      {
        kind: "order",
        words: ["It", "was", "such", "a", "hot", "day", "that", "we", "stayed", "inside."],
        answers: ["It was such a hot day that we stayed inside."],
        explain: "Such + a + adjective + noun + that + result.",
      },
      {
        kind: "rewrite",
        prompt: "The flat was very expensive. Students could not rent it.",
        instruction: "Make one sentence with \"too ... for ... to\".",
        answers: ["The flat was too expensive for students to rent.", "The flat was too expensive for the students to rent."],
        explain: "Too + adjective + for + person + to-infinitive; do not repeat \"it\" at the end.",
      },
      {
        kind: "choose",
        prompt: "Dhaka has ___ heavy traffic that it can take two hours to cross the city.",
        options: ["so", "such a", "such", "too"],
        answer: 2,
        explain: "\"Traffic\" is uncountable, so use \"such\" without \"a\".",
      },
      {
        kind: "gap",
        prompt: "The exam was ___ difficult that many students failed. (so / such)",
        answers: ["so"],
        explain: "\"So\" is used before an adjective with no noun after it.",
      },
      {
        kind: "correct",
        prompt: "Sylhet is so a beautiful city.",
        answers: ["Sylhet is such a beautiful city."],
        explain: "Before a/an + adjective + noun, use \"such\".",
      },
      {
        kind: "choose",
        prompt: "This phone is ___ expensive. I can't afford it.",
        options: ["too much", "enough", "too"],
        answer: 2,
        explain: "\"Too\" goes directly before an adjective; \"too much\" goes before an uncountable noun.",
      },
      {
        kind: "rewrite",
        prompt: "The weather was very hot. We could not play football.",
        instruction: "Make one sentence with \"so ... that\".",
        answers: [
          "The weather was so hot that we could not play football.",
          "The weather was so hot that we couldn't play football.",
          "The weather was so hot we could not play football.",
          "The weather was so hot we couldn't play football.",
        ],
        explain: "So + adjective + that + result.",
      },
      {
        kind: "gap",
        prompt: "We don't have ___ time to finish the project today. (too / enough)",
        answers: ["enough"],
        explain: "\"Enough\" comes before a noun and means as much as we need.",
      },
      {
        kind: "order",
        words: ["They", "are", "such", "kind", "people."],
        answers: ["They are such kind people."],
        explain: "\"People\" is plural, so there is no \"a\" after \"such\".",
      },
    ],
  },

  // ───────────────────────────── 3. Purpose ─────────────────────────────
  {
    slug: "purpose",
    unit: 4,
    title: "Expressing purpose: to, in order to, so that",
    summary: "Say why someone does something: to buy, in order to save, so that they can ...",
    uses: [
      "To + base verb is the most common way to give a reason: \"I went to the market to buy fish.\"",
      "In order to / so as to are more formal; the negatives are in order not to / so as not to.",
      "So that + subject + can/could/will/would is used when the purpose has its own subject or a modal.",
      "For + noun or for + -ing describes the purpose or function of a thing: \"a knife for cutting\", \"for a holiday\".",
      "For + base verb is always wrong: say \"to study\", not \"for study\".",
    ],
    form: [
      { label: "to + verb", pattern: "action + to + base verb", example: "I went to the bank to withdraw money." },
      {
        label: "in order to / so as to",
        pattern: "action + in order to / so as to + base verb (negative: in order not to / so as not to)",
        example: "He left early in order not to miss the bus.",
      },
      {
        label: "so that",
        pattern: "action + so that + subject + can/could/will/would + verb",
        example: "She saved money so that she could buy a laptop.",
      },
      { label: "for + noun", pattern: "action + for + noun", example: "We went to Cox's Bazar for a holiday." },
      { label: "for + -ing (function)", pattern: "thing + is (used) for + verb-ing", example: "A knife is used for cutting." },
    ],
    bn: "কেন কাজটি করা হচ্ছে বোঝাতে to + verb ব্যবহার করুন (I came here to study); for + verb (for study) ভুল। আনুষ্ঠানিক লেখায় in order to / so as to, আর না-বাচক রূপে in order not to। নতুন subject থাকলে so that + subject + can/could ব্যবহার করুন।",
    examples: [
      "I came to Dhaka to study at the university.",
      "Many students work part-time in order to pay their fees.",
      "The city built flyovers so that people could travel faster.",
      "We turned off the lights so as not to waste electricity.",
      "This app is useful for learning new words.",
    ],
    mistakes: [
      {
        wrong: "I came here for study.",
        right: "I came here to study.",
        why: "Use to + base verb for purpose; \"for\" is followed by a noun or -ing form.",
      },
      {
        wrong: "I went to the bank for withdraw money.",
        right: "I went to the bank to withdraw money.",
        why: "\"For\" cannot be followed by a base verb.",
      },
      {
        wrong: "He studied hard in order to not fail.",
        right: "He studied hard in order not to fail.",
        why: "\"Not\" comes before \"to\": in order not to / so as not to.",
      },
      {
        wrong: "She saved money so that to buy a phone.",
        right: "She saved money so that she could buy a phone.",
        why: "\"So that\" needs a subject and a verb; or use \"to buy\" / \"in order to buy\" instead.",
      },
    ],
    signals: ["to", "in order to", "so as to", "in order not to", "so that", "for + noun"],
    ieltsTip:
      "In Writing Task 2, purpose clauses make solutions specific: \"Governments should invest in public transport in order to reduce traffic congestion.\" Use \"so that\" when the result is for other people: \"Cities should build more parks so that children can play safely.\" In Speaking, \"to + verb\" answers \"why\" questions naturally: \"I use my phone mainly to check the news.\"",
    exercises: [
      {
        kind: "gap",
        prompt: "I went to the market ___ (buy) fish.",
        answers: ["to buy", "in order to buy", "so as to buy"],
        explain: "Purpose takes to + base verb.",
      },
      {
        kind: "choose",
        prompt: "I came to Dhaka ___ at the university.",
        options: ["for study", "to study", "for to study"],
        answer: 1,
        explain: "Use to + base verb for purpose; \"for\" cannot go before a base verb.",
      },
      {
        kind: "correct",
        prompt: "I went to the bank for withdraw money.",
        answers: [
          "I went to the bank to withdraw money.",
          "I went to the bank in order to withdraw money.",
          "I went to the bank so as to withdraw money.",
        ],
        explain: "Purpose takes to + base verb, not for + base verb.",
      },
      {
        kind: "order",
        words: ["She", "saved", "money", "so", "that", "she", "could", "buy", "a", "laptop."],
        answers: ["She saved money so that she could buy a laptop.", "So that she could buy a laptop, she saved money."],
        explain: "So that + subject + could + verb shows the purpose.",
      },
      {
        kind: "rewrite",
        prompt: "He left early. He did not want to miss the bus.",
        instruction: "Make one sentence with \"in order not to\".",
        answers: [
          "He left early in order not to miss the bus.",
          "In order not to miss the bus, he left early.",
          "In order not to miss the bus he left early.",
        ],
        explain: "The negative purpose is \"in order not to\" + base verb.",
      },
      {
        kind: "choose",
        prompt: "A knife is a tool ___ cutting.",
        options: ["to", "so that", "in order to", "for"],
        answer: 3,
        explain: "The function of a thing takes for + -ing.",
      },
      {
        kind: "gap",
        prompt: "She studies hard ___ she can get a scholarship. (two words)",
        answers: ["so that"],
        explain: "\"So that\" is followed by a subject and can/could.",
      },
      {
        kind: "correct",
        prompt: "We spoke quietly in order to not wake the baby.",
        answers: [
          "We spoke quietly in order not to wake the baby.",
          "We spoke quietly so as not to wake the baby.",
        ],
        explain: "\"Not\" goes before \"to\": in order not to.",
      },
      {
        kind: "choose",
        prompt: "We went to Cox's Bazar ___ a holiday.",
        options: ["for", "to", "so that"],
        answer: 0,
        explain: "Before a noun, purpose takes \"for\".",
      },
      {
        kind: "rewrite",
        prompt: "I am saving money. I want to buy a motorbike.",
        instruction: "Make one sentence with \"so that\" and \"can\".",
        answers: [
          "I am saving money so that I can buy a motorbike.",
          "I'm saving money so that I can buy a motorbike.",
        ],
        explain: "So that + subject + can + base verb.",
      },
      {
        kind: "gap",
        prompt: "The government built new roads ___ reduce traffic jams. (formal, three words)",
        answers: ["in order to", "so as to"],
        explain: "\"In order to\" and \"so as to\" are formal ways to give a purpose.",
      },
      {
        kind: "order",
        words: ["I", "use", "my", "phone", "to", "check", "the", "news."],
        answers: ["I use my phone to check the news."],
        explain: "To + base verb gives the reason for the action.",
      },
    ],
  },
];
