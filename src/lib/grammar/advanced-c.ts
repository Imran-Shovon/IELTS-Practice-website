import type { GrammarLesson } from "./types";

export const advancedLessonsC: GrammarLesson[] = [
  // ───────────────────────────── 1. Inversion ─────────────────────────────
  {
    slug: "inversion",
    unit: 7,
    title: "Inversion for emphasis: Not only…, Rarely…, Had I known…",
    summary: "Put a negative or limiting word first, then the auxiliary before the subject, for formal emphasis.",
    uses: [
      "After a negative or limiting adverbial at the start (Not only, Rarely, Seldom, Never before, Under no circumstances), put the auxiliary before the subject: \"Rarely do we see…\".",
      "With Only when / Only after / Not until, the inversion comes in the SECOND clause: \"Only after the metro opened did traffic improve.\"",
      "For one event straight after another: No sooner had … than …; Hardly had … when ….",
      "Conditional inversion drops \"if\": Had I known… (= If I had known), Were it not for… (= If it were not for), Should you need… (= If you need).",
      "It is formal and strong. Use it once or twice in an essay, not in every paragraph. It builds on the lesson \"Conditionals: zero, first, second, third and mixed\".",
    ],
    form: [
      {
        label: "Not only … but (also)",
        pattern: "Not only + auxiliary + subject + verb, but + subject + also + verb",
        example: "Not only does cycling reduce pollution, but it also improves health.",
      },
      {
        label: "Rarely / Seldom / Never before",
        pattern: "Rarely / Seldom / Never before + have/has/do/did + subject + verb",
        example: "Never before have so many students studied online.",
      },
      {
        label: "Under no circumstances",
        pattern: "Under no circumstances + should/must/will + subject + base verb",
        example: "Under no circumstances should candidates use their phones.",
      },
      {
        label: "Only when / Only after / Not until",
        pattern: "Only after + time or clause, + auxiliary + subject + verb",
        example: "Not until 2015 did the city introduce a recycling scheme.",
      },
      {
        label: "No sooner / Hardly",
        pattern: "No sooner had + subject + past participle + than …  /  Hardly had … when …",
        example: "No sooner had the policy been announced than prices rose.",
      },
      {
        label: "Conditional inversion",
        pattern: "Had + subject + past participle / Were it not for + noun / Should + subject + base verb",
        example: "Had the council acted earlier, the flooding would have been less severe.",
      },
    ],
    bn: "বাক্যের শুরুতে Not only, Rarely, Seldom, Never before-এর মতো নেতিবাচক শব্দ এলে প্রশ্নের মতো করে auxiliary (do/does/did/have/had/should) আগে বসে, তারপর subject। Had I known মানে If I had known — এখানে if বাদ যায়। লেখায় এটি খুব formal, তাই একটি essay-তে এক-দুইবারই যথেষ্ট।",
    examples: [
      "Not only has the cost of living risen, but wages have also fallen in real terms.",
      "Seldom have unemployment figures dropped so sharply in a single year.",
      "Only when public transport becomes reliable will people stop driving to work.",
      "Were it not for mobile banking, many rural families would have no access to financial services.",
      "Should the trend continue, coal will account for less than 10% of energy use by 2030.",
    ],
    mistakes: [
      {
        wrong: "Not only it is cheap, but it is also fast.",
        right: "Not only is it cheap, but it is also fast.",
        why: "After \"Not only\" at the start, the auxiliary or be must come before the subject.",
      },
      {
        wrong: "Rarely we see such a rapid change.",
        right: "Rarely do we see such a rapid change.",
        why: "A sentence that starts with Rarely needs an auxiliary (do/does/did/have) before the subject.",
      },
      {
        wrong: "No sooner had I arrived when the meeting started.",
        right: "No sooner had I arrived than the meeting started.",
        why: "\"No sooner\" pairs with \"than\"; \"Hardly\" pairs with \"when\".",
      },
      {
        wrong: "Had I know about the deadline, I would have applied.",
        right: "Had I known about the deadline, I would have applied.",
        why: "\"Had\" must be followed by the past participle (known), as in the third conditional.",
      },
    ],
    signals: ["Not only", "Rarely", "Seldom", "Never before", "Under no circumstances", "Only when", "Only after", "Not until", "No sooner … than", "Hardly … when", "Had", "Were it not for", "Should"],
    ieltsTip:
      "In Writing Task 2, one well-placed inversion shows a \"wide range of structures\" for Grammatical Range and Accuracy at band 8: \"Not only does remote work save commuting time, but it also reduces congestion.\" In Task 1 a conditional inversion can introduce a projection: \"Should current trends continue, solar power will overtake gas by 2030.\" Do not use more than one or two per essay; forced inversion sounds unnatural. In Speaking Part 3 a short \"Had I known…\" sounds natural, but avoid the heavier forms.",
    exercises: [
      {
        kind: "choose",
        prompt: "Not only ___ cheaper than driving, but it is also faster at rush hour.",
        options: ["the metro is", "is the metro", "the metro does be", "does the metro"],
        answer: 1,
        explain: "After \"Not only\" at the start, the verb be comes before the subject.",
      },
      {
        kind: "gap",
        prompt: "Seldom in recent years ___ (we / see) such a sharp rise in house prices.",
        answers: ["have we seen"],
        explain: "\"In recent years\" needs the present perfect, and Seldom at the start inverts it: have + we + seen.",
      },
      {
        kind: "correct",
        prompt: "Not only it reduces pollution, but it also saves money.",
        answers: ["Not only does it reduce pollution, but it also saves money."],
        explain: "Present simple after a fronted \"Not only\" needs does + subject + base verb.",
      },
      {
        kind: "order",
        words: ["circumstances", "students", "Under", "share", "no", "should", "their", "passwords."],
        answers: ["Under no circumstances should students share their passwords."],
        explain: "Under no circumstances + should + subject + base verb.",
      },
      {
        kind: "rewrite",
        prompt: "If I had known about the scholarship, I would have applied.",
        instruction: "Begin with \"Had\".",
        answers: [
          "Had I known about the scholarship, I would have applied.",
          "Had I known about the scholarship, I'd have applied.",
        ],
        explain: "Conditional inversion: drop \"if\" and put \"had\" before the subject.",
      },
      {
        kind: "choose",
        prompt: "No sooner had the exam results been published ___ students began to complain.",
        options: ["when", "than", "that", "then"],
        answer: 1,
        explain: "\"No sooner\" is always followed by \"than\".",
      },
      {
        kind: "gap",
        prompt: "Only after the new metro line opened ___ (traffic / improve) in the city centre.",
        answers: ["did traffic improve"],
        explain: "With \"Only after\", the inversion is in the second clause: did + subject + base verb.",
      },
      {
        kind: "correct",
        prompt: "Rarely we see such a dramatic fall in unemployment.",
        answers: [
          "Rarely do we see such a dramatic fall in unemployment.",
          "Rarely have we seen such a dramatic fall in unemployment.",
          "Seldom do we see such a dramatic fall in unemployment.",
          "Seldom have we seen such a dramatic fall in unemployment.",
        ],
        explain: "Rarely at the start needs an auxiliary before the subject: do we see / have we seen.",
      },
      {
        kind: "rewrite",
        prompt: "Online learning was not widely accepted until the pandemic.",
        instruction: "Begin with \"Not until\".",
        answers: ["Not until the pandemic was online learning widely accepted."],
        explain: "Not until + time, then the auxiliary (was) before the subject.",
      },
      {
        kind: "order",
        words: ["it", "the", "Were", "for", "not", "internet,", "work", "remote", "would", "impossible.", "be"],
        answers: [
          "Were it not for the internet, remote work would be impossible.",
          "Remote work would be impossible were it not for the internet.",
        ],
        explain: "\"Were it not for\" means \"If it were not for\".",
      },
      {
        kind: "correct",
        prompt: "Hardly had I sat down than the phone rang.",
        answers: [
          "Hardly had I sat down when the phone rang.",
          "Hardly had I sat down before the phone rang.",
          "No sooner had I sat down than the phone rang.",
        ],
        explain: "\"Hardly\" pairs with \"when\" (or \"before\"); \"than\" goes with \"No sooner\".",
      },
      {
        kind: "choose",
        prompt: "___ you need any further information, please contact the admissions office.",
        options: ["Should", "Would", "Had", "Were"],
        answer: 0,
        explain: "\"Should you need…\" is a formal way of saying \"If you need…\".",
      },
    ],
  },

  // ───────────────────────────── 2. Nominalisation ─────────────────────────────
  {
    slug: "nominalisation",
    unit: 7,
    title: "Nominalisation: academic noun phrases",
    summary: "Turn verbs and adjectives into nouns to write in a compact, formal academic style.",
    uses: [
      "Turn a verb into a noun phrase for formal writing: increase → an increase in, decide → the decision to, fail → failure to.",
      "Turn an adjective into a noun: important → the importance of, available → the availability of.",
      "Describe Task 1 trends with noun phrases: \"There was a sharp rise in…\", \"The 1990s saw a gradual decline in…\".",
      "Learn the preposition with each noun: rise in, demand for, impact on, reduction in, access to.",
      "Do not overdo it: too many nouns in a row make a sentence heavy. Mix noun phrases with normal verbs.",
    ],
    form: [
      {
        label: "Verb → noun",
        pattern: "increase → an increase in; decide → the decision to; fail → failure to; grow → the growth of",
        example: "Prices increased. → There was an increase in prices.",
      },
      {
        label: "Adjective → noun",
        pattern: "important → the importance of; difficult → difficulty in; available → the availability of",
        example: "Clean water is important. → The importance of clean water is clear.",
      },
      {
        label: "Task 1: There was …",
        pattern: "There was + a/an + adjective + noun + in + thing",
        example: "There was a sharp rise in car sales in 2018.",
      },
      {
        label: "Task 1: … saw …",
        pattern: "Time / place + saw + a/an + adjective + noun + in + thing",
        example: "The following decade saw a gradual decline in coal use.",
      },
      {
        label: "in vs of",
        pattern: "an increase IN + the thing that changes; an increase OF + the amount",
        example: "an increase in unemployment / an increase of 5%",
      },
    ],
    bn: "Formal লেখায় verb বা adjective-কে noun-এ রূপান্তর করাকে nominalisation বলে: \"prices increased\" → \"an increase in prices\"। যা বাড়ে বা কমে তার আগে in বসে, আর পরিমাণের আগে of বসে (an increase of 5%)। Noun-এর আগে adjective বসে, adverb নয়: \"a dramatic increase\", \"dramatically increase\" নয়।",
    examples: [
      "There was a significant increase in the number of international students between 2010 and 2020.",
      "The government's decision to raise fuel taxes led to a reduction in private car use.",
      "Rapid urbanisation has had a serious impact on air quality in Dhaka.",
      "The 2000s saw a steady growth in demand for mobile phones.",
      "Many people underestimate the importance of sleep for academic performance.",
    ],
    mistakes: [
      {
        wrong: "There was an increase of the price of rice.",
        right: "There was an increase in the price of rice.",
        why: "Use \"in\" before the thing that changes; use \"of\" only before the amount (an increase of 5%).",
      },
      {
        wrong: "The decide of the council surprised residents.",
        right: "The decision of the council surprised residents.",
        why: "\"Decide\" is a verb; the noun is \"decision\".",
      },
      {
        wrong: "Technology has a huge impact to education.",
        right: "Technology has a huge impact on education.",
        why: "The noun \"impact\" takes the preposition \"on\".",
      },
      {
        wrong: "There was a dramatically increase in sales.",
        right: "There was a dramatic increase in sales.",
        why: "A noun (increase) is described by an adjective (dramatic), not an adverb.",
      },
    ],
    signals: ["a rise in", "a fall in", "an increase in", "a decline in", "demand for", "impact on", "access to", "the importance of", "the decision to", "saw"],
    ieltsTip:
      "In Writing Task 1, alternate between verbs and noun phrases to show range: \"Car sales rose sharply in 2018\" and \"There was a sharp rise in car sales in 2018\". \"The period saw a gradual decline in…\" is a strong band 8 pattern. In Writing Task 2, noun phrases make your position compact: \"The government's failure to invest in public transport has led to severe congestion.\" Check the preposition every time (rise in, demand for, impact on).",
    exercises: [
      {
        kind: "choose",
        prompt: "There was a sharp ___ in the number of overseas students in 2019.",
        options: ["rise", "rose", "risen", "rising"],
        answer: 0,
        explain: "After \"a sharp\" we need the noun \"rise\".",
      },
      {
        kind: "gap",
        prompt: "The government's ___ (decide) to raise fuel prices was widely criticised.",
        answers: ["decision"],
        explain: "After the possessive \"government's\" we need the noun \"decision\".",
      },
      {
        kind: "correct",
        prompt: "There was an increase of the price of rice in 2020.",
        answers: ["There was an increase in the price of rice in 2020."],
        explain: "Use \"in\" before the thing that changes (the price of rice).",
      },
      {
        kind: "rewrite",
        prompt: "Car ownership increased sharply between 2000 and 2010.",
        instruction: "Rewrite with \"There was a sharp … in\".",
        answers: [
          "There was a sharp increase in car ownership between 2000 and 2010.",
          "There was a sharp rise in car ownership between 2000 and 2010.",
          "Between 2000 and 2010 there was a sharp increase in car ownership.",
          "Between 2000 and 2010 there was a sharp rise in car ownership.",
        ],
        explain: "The verb \"increased\" becomes the noun \"increase\" (or \"rise\"), and the adverb becomes an adjective.",
      },
      {
        kind: "order",
        words: ["media", "Social", "a", "has", "impact", "strong", "young", "on", "people."],
        answers: ["Social media has a strong impact on young people."],
        explain: "The noun \"impact\" is followed by \"on\".",
      },
      {
        kind: "choose",
        prompt: "Many rural families still lack access ___ clean drinking water.",
        options: ["of", "for", "to", "with"],
        answer: 2,
        explain: "The noun \"access\" takes \"to\".",
      },
      {
        kind: "gap",
        prompt: "Unemployment fell from 8% to 5%, a reduction ___ 3 percentage points.",
        answers: ["of"],
        explain: "Before an amount, use \"of\": a reduction of 3 points.",
      },
      {
        kind: "correct",
        prompt: "Advertising has a big impact to children's food choices.",
        answers: ["Advertising has a big impact on children's food choices."],
        explain: "The correct collocation is \"impact on\".",
      },
      {
        kind: "rewrite",
        prompt: "People realise that exercise is important.",
        instruction: "Use \"the importance of\".",
        answers: [
          "People realise the importance of exercise.",
          "People realize the importance of exercise.",
        ],
        explain: "The clause \"exercise is important\" becomes the noun phrase \"the importance of exercise\".",
      },
      {
        kind: "order",
        words: ["saw", "1990s", "The", "gradual", "a", "in", "decline", "production.", "coal"],
        answers: ["The 1990s saw a gradual decline in coal production."],
        explain: "Time + saw + a/an + adjective + noun + in + thing is a common Task 1 pattern.",
      },
      {
        kind: "correct",
        prompt: "There was a dramatically increase in online sales during the lockdown.",
        answers: ["There was a dramatic increase in online sales during the lockdown."],
        explain: "Use the adjective \"dramatic\" before the noun \"increase\".",
      },
      {
        kind: "gap",
        prompt: "There is a growing demand ___ skilled engineers in Dhaka.",
        answers: ["for"],
        explain: "The noun \"demand\" takes \"for\".",
      },
    ],
  },

  // ───────────────────────────── 3. Causative ─────────────────────────────
  {
    slug: "causative",
    unit: 7,
    title: "The causative: have and get something done",
    summary: "Say that someone else does a job for you, or that something bad happened to you.",
    uses: [
      "have/get + object + past participle when you arrange for someone else to do a job: \"I had my car repaired.\"",
      "It works in every tense: I'm having my eyes tested, She will get her hair cut, We have had the flat painted.",
      "get is a little more informal than have; \"get it done\" is common in speech.",
      "To name the person: have + person + base verb (I had the mechanic check it); get + person + TO + base verb (I got my brother to help).",
      "For bad experiences that someone else caused: \"He had his phone stolen.\" It is a relative of the lesson \"The passive voice\".",
    ],
    form: [
      {
        label: "Have something done",
        pattern: "subject + have (any tense) + object + past participle",
        example: "I had my laptop repaired last week.",
      },
      {
        label: "Get something done",
        pattern: "subject + get (any tense) + object + past participle",
        example: "She will get her hair cut tomorrow.",
      },
      {
        label: "Continuous / perfect",
        pattern: "am/is/are having + object + past participle  /  have/has had + object + past participle",
        example: "We are having our kitchen renovated. / They have had the roof fixed.",
      },
      {
        label: "Have + person",
        pattern: "have + person + base verb",
        example: "I had the technician check the wiring.",
      },
      {
        label: "Get + person",
        pattern: "get + person + to + base verb",
        example: "I got my brother to help me move.",
      },
      {
        label: "Bad experience",
        pattern: "have + object + past participle (someone else did it)",
        example: "He had his phone stolen on the bus.",
      },
    ],
    bn: "নিজে কাজ না করে অন্য কাউকে দিয়ে করালে have/get + object + V3 ব্যবহার হয়: \"I had my car repaired\" মানে মিস্ত্রি গাড়ি ঠিক করেছে। \"I repaired my car\" বললে বোঝায় আপনি নিজে ঠিক করেছেন। ব্যক্তির নাম বললে have + person + base verb, কিন্তু get + person + to + base verb।",
    examples: [
      "I'm having my eyes tested before I renew my driving licence.",
      "Many offices in Chattogram have had their air-conditioning systems upgraded.",
      "She got her certificates translated for her university application.",
      "We had a local company install solar panels on our roof.",
      "A tourist had his wallet stolen at a busy market in Dhaka.",
    ],
    mistakes: [
      {
        wrong: "I repaired my car at the garage. (The mechanic did it.)",
        right: "I had my car repaired at the garage.",
        why: "If someone else did the job, use have/get + object + past participle.",
      },
      {
        wrong: "I had my car repair.",
        right: "I had my car repaired.",
        why: "After the object, use the past participle (repaired), not the base verb.",
      },
      {
        wrong: "I got him check the report.",
        right: "I got him to check the report.",
        why: "get + person needs \"to\" + base verb; only have + person takes the base verb (I had him check it).",
      },
      {
        wrong: "I have cut my hair yesterday. (The barber did it.)",
        right: "I had my hair cut yesterday.",
        why: "Yesterday needs the past simple, and the barber did it, so use the causative.",
      },
    ],
    signals: ["have something done", "get something done", "had … stolen", "got … to", "had … check"],
    ieltsTip:
      "Speaking Part 1 and 2 often ask about services, shopping and daily routines, and the causative sounds natural and accurate: \"I usually get my hair cut at a small salon near my flat.\" In Writing Task 2 use it for services and responsibility: \"Many busy families now have their groceries delivered, which reduces trips to the market.\" Saying \"I repaired my phone\" when a shop did it is a meaning error that examiners notice.",
    exercises: [
      {
        kind: "choose",
        prompt: "I don't know how to fix computers, so I ___ my laptop repaired last week.",
        options: ["had", "made", "did", "was"],
        answer: 0,
        explain: "have + object + past participle: someone else repaired it.",
      },
      {
        kind: "gap",
        prompt: "She ___ (have / her hair / cut) every two months.",
        answers: ["has her hair cut", "gets her hair cut"],
        explain: "A regular habit takes the present simple: has + her hair + cut.",
      },
      {
        kind: "correct",
        prompt: "I had my car repair at the garage yesterday.",
        answers: [
          "I had my car repaired at the garage yesterday.",
          "I got my car repaired at the garage yesterday.",
        ],
        explain: "After the object, use the past participle: repaired.",
      },
      {
        kind: "rewrite",
        prompt: "A mechanic serviced my motorbike.",
        instruction: "Use \"have something done\" and begin with \"I had\".",
        answers: [
          "I had my motorbike serviced.",
          "I had my motorbike serviced by a mechanic.",
        ],
        explain: "had + object (my motorbike) + past participle (serviced).",
      },
      {
        kind: "order",
        words: ["having", "I'm", "eyes", "my", "tomorrow.", "tested"],
        answers: ["I'm having my eyes tested tomorrow.", "Tomorrow I'm having my eyes tested."],
        explain: "The present continuous of have + object + past participle shows a future arrangement.",
      },
      {
        kind: "choose",
        prompt: "I got my brother ___ me move the furniture.",
        options: ["help", "to help", "helped", "helping"],
        answer: 1,
        explain: "get + person + to + base verb.",
      },
      {
        kind: "gap",
        prompt: "He ___ (have / his phone / steal) on a crowded bus last week.",
        answers: ["had his phone stolen", "got his phone stolen"],
        explain: "For a bad experience, use had + object + past participle.",
      },
      {
        kind: "correct",
        prompt: "I got the technician check the wiring.",
        answers: [
          "I got the technician to check the wiring.",
          "I had the technician check the wiring.",
        ],
        explain: "get + person needs \"to\" + base verb (or use have + person + base verb).",
      },
      {
        kind: "rewrite",
        prompt: "Someone is painting our flat at the moment.",
        instruction: "Use \"have something done\" and begin with \"We\".",
        answers: [
          "We are having our flat painted at the moment.",
          "We're having our flat painted at the moment.",
          "We are getting our flat painted at the moment.",
          "We're getting our flat painted at the moment.",
        ],
        explain: "Present continuous: are having + our flat + painted.",
      },
      {
        kind: "order",
        words: ["company", "The", "get", "will", "software", "the", "next", "updated", "month."],
        answers: [
          "The company will get the software updated next month.",
          "Next month the company will get the software updated.",
        ],
        explain: "will get + object + past participle for a future arrangement.",
      },
      {
        kind: "correct",
        prompt: "I have cut my hair yesterday at a salon in Gulshan.",
        answers: [
          "I had my hair cut yesterday at a salon in Gulshan.",
          "I got my hair cut yesterday at a salon in Gulshan.",
        ],
        explain: "Someone else cut it, and \"yesterday\" needs the past: had my hair cut.",
      },
      {
        kind: "choose",
        prompt: "Many busy households now ___ their groceries delivered.",
        options: ["make", "let", "have", "are"],
        answer: 2,
        explain: "have + object + past participle: a shop delivers the groceries.",
      },
    ],
  },

  // ───────────────────────────── 4. Beyond if ─────────────────────────────
  {
    slug: "conditional-alternatives",
    unit: 7,
    title: "Beyond if: provided that, as long as, otherwise, but for",
    summary: "Use precise alternatives to \"if\" to express conditions, precautions and imagined situations.",
    uses: [
      "provided (that) / providing / as long as / on condition that = only if: \"You can borrow it as long as you return it.\"",
      "supposing / suppose / what if to imagine a situation: \"Suppose you won a scholarship, where would you go?\"",
      "otherwise / or else = if not: \"Leave now, otherwise you'll be late.\"",
      "in case is a precaution, not a condition: \"Take an umbrella in case it rains\" (take it now, because it might rain).",
      "even if = whether or not (imagined); even though = although (fact). but for + noun = if it were not for / had it not been for. This builds on \"Conditionals: zero, first, second, third and mixed\".",
    ],
    form: [
      {
        label: "Only if",
        pattern: "provided (that) / providing / as long as / on condition that + present simple, will …",
        example: "Staff can work from home provided that they meet their targets.",
      },
      {
        label: "Imagining",
        pattern: "Suppose / Supposing / What if + past simple, would …?",
        example: "Supposing the price of fuel doubled, how would people travel?",
      },
      {
        label: "Otherwise",
        pattern: "Instruction / clause, otherwise + result",
        example: "Book early, otherwise the tickets will sell out.",
      },
      {
        label: "In case vs if",
        pattern: "do X in case Y might happen (precaution)  vs  if Y happens, X (condition)",
        example: "I save my work every hour in case the power goes off.",
      },
      {
        label: "Even if vs even though",
        pattern: "even if + possible situation  /  even though + real fact",
        example: "Even if I get band 8, I'll keep practising. / Even though I got band 7, I wasn't satisfied.",
      },
      {
        label: "But for",
        pattern: "But for + noun, would … / would have …",
        example: "But for the new bridge, the journey would take three hours.",
      },
    ],
    bn: "As long as, provided that-এর মানে \"শুধু যদি\"; এদের পরে will বসে না, present simple বসে। In case মানে সাবধানতা হিসেবে আগে থেকে কিছু করা — এটি if-এর সমান নয়। Even if কাল্পনিক বা সম্ভাব্য অবস্থার জন্য, আর even though বাস্তব ঘটনার জন্য।",
    examples: [
      "Online exams can be fair, provided that students cannot access their notes.",
      "As long as the economy keeps growing, unemployment should remain low.",
      "Governments must invest in flood defences; otherwise, coastal cities will suffer.",
      "Even if public transport were free, some people would still prefer to drive.",
      "But for international aid, the recovery after the cyclone would have taken much longer.",
    ],
    mistakes: [
      {
        wrong: "In case it rains, the match will be cancelled.",
        right: "If it rains, the match will be cancelled.",
        why: "The cancellation happens only if it rains, so this is a condition (if), not a precaution (in case).",
      },
      {
        wrong: "As long as you will study, you will pass.",
        right: "As long as you study, you will pass.",
        why: "Like \"if\", \"as long as\" takes the present simple, not will.",
      },
      {
        wrong: "Even though I win the competition, I will keep training.",
        right: "Even if I win the competition, I will keep training.",
        why: "Winning is only possible, not a fact, so use \"even if\".",
      },
      {
        wrong: "Otherwise you study, you will fail.",
        right: "Study hard, otherwise you will fail.",
        why: "\"Otherwise\" comes after the first clause and means \"if not\"; it cannot start a condition like \"if\".",
      },
    ],
    signals: ["provided (that)", "providing", "as long as", "on condition that", "suppose", "supposing", "what if", "otherwise", "or else", "in case", "even if", "even though", "but for"],
    ieltsTip:
      "In Writing Task 2, \"provided that\" and \"as long as\" let you give a balanced, conditional opinion, which supports a band 8 position: \"Working from home benefits employees, provided that they have a quiet place to work.\" \"Otherwise\" makes a clear consequence: \"Cities must reduce emissions; otherwise, air quality will continue to fall.\" In Speaking Part 3, \"Supposing…\" and \"Even if…\" help you explore hypotheses: \"Even if fuel became cheaper, I think people would still use the metro.\"",
    exercises: [
      {
        kind: "choose",
        prompt: "I always carry a power bank ___ my phone battery runs out.",
        options: ["if", "in case", "unless", "otherwise"],
        answer: 1,
        explain: "Carrying it is a precaution, so use \"in case\".",
      },
      {
        kind: "gap",
        prompt: "You can borrow my notes ___ you return them by Friday. (= only if)",
        answers: [
          "provided",
          "provided that",
          "providing",
          "providing that",
          "as long as",
          "so long as",
          "on condition that",
          "only if",
        ],
        explain: "provided (that), providing, as long as and on condition that all mean \"only if\".",
      },
      {
        kind: "correct",
        prompt: "As long as you will study every day, you will pass the exam.",
        answers: [
          "As long as you study every day, you will pass the exam.",
          "As long as you study every day, you'll pass the exam.",
        ],
        explain: "After \"as long as\", use the present simple, not will.",
      },
      {
        kind: "rewrite",
        prompt: "If it were not for public funding, the museum would close.",
        instruction: "Use \"but for\".",
        answers: [
          "But for public funding, the museum would close.",
          "The museum would close but for public funding.",
        ],
        explain: "But for + noun replaces \"If it were not for + noun\".",
      },
      {
        kind: "order",
        words: ["early,", "Book", "the", "otherwise", "will", "tickets", "out.", "sell"],
        answers: ["Book early, otherwise the tickets will sell out."],
        explain: "\"Otherwise\" means \"if you don't\" and comes after the instruction.",
      },
      {
        kind: "choose",
        prompt: "___ I get a high score, I won't apply abroad this year, because I need to save money first.",
        options: ["Even though", "Even if", "In case", "Provided"],
        answer: 1,
        explain: "The high score is only possible, and the result stays the same, so use \"even if\".",
      },
      {
        kind: "gap",
        prompt: "___ (suppose) you won a scholarship, which country would you choose?",
        answers: ["Suppose", "Supposing"],
        explain: "Suppose / Supposing + past simple introduces an imagined situation.",
      },
      {
        kind: "correct",
        prompt: "In case it rains, the match will be cancelled.",
        answers: ["If it rains, the match will be cancelled.", "If it rains, the match'll be cancelled."],
        explain: "This is a condition, not a precaution, so use \"if\".",
      },
      {
        kind: "rewrite",
        prompt: "You must hurry or you will miss the last bus.",
        instruction: "Use \"otherwise\".",
        answers: [
          "You must hurry, otherwise you will miss the last bus.",
          "You must hurry, otherwise you'll miss the last bus.",
        ],
        explain: "\"Otherwise\" replaces \"or\" here and means \"if you don't\".",
      },
      {
        kind: "order",
        words: ["if", "Even", "rent", "the", "rises,", "will", "we", "in", "stay", "Dhaka."],
        answers: [
          "Even if the rent rises, we will stay in Dhaka.",
          "We will stay in Dhaka even if the rent rises.",
        ],
        explain: "\"Even if\" means the result does not change in a possible situation.",
      },
      {
        kind: "correct",
        prompt: "Otherwise you study, you will fail.",
        answers: [
          "If you do not study, you will fail.",
          "If you don't study, you will fail.",
          "If you don't study, you'll fail.",
          "If you do not study, you'll fail.",
          "Unless you study, you will fail.",
          "Unless you study, you'll fail.",
          "Study, otherwise you will fail.",
          "Study, otherwise you'll fail.",
        ],
        explain: "\"Otherwise\" cannot start a condition; use \"If you don't…\" or put otherwise after the first clause.",
      },
      {
        kind: "choose",
        prompt: "Staff may work from home ___ they meet their weekly targets.",
        options: ["in case", "otherwise", "on condition that", "even though"],
        answer: 2,
        explain: "\"On condition that\" means \"only if\".",
      },
    ],
  },
];
