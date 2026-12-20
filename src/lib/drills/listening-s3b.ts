import type { Exercise } from "../practice";

export const listeningS3b: Exercise[] = [
  {
    key: "l-s3-4",
    title: "Listening: solar power for a rural village",
    skill: "listening",
    testType: "academic",
    minutes: 10,
    content: {
      passage:
        "Two development studies students, Lena and Omar, are discussing their group presentation on renewable energy in rural areas with their tutor, Dr Grant. Questions 1–4: Choose the correct letter, A, B or C. Questions 5–8: Who expresses each opinion? Write the correct letter, A, B or C. A Lena only B Omar only C both Lena and Omar. 5 Wind power would not have been suitable for the village. 6 Local people should be trained to repair the system. 7 The project will always depend on money from outside. 8 The project has improved children's education. Questions 9–10: Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer. This is an original practice section with a synthetic voice, not an official IELTS recording.",
      transcript: [
        "Dr Grant: Hello, Lena, Omar. Sit down. Your group presentation on renewable energy in rural areas is in two weeks, isn't it? How's it coming along?",
        "Lena: Quite well, now. It took us a while to settle on a focus, though. At first we wanted to cover the whole of sub-Saharan Africa, but that was far too broad.",
        "Omar: Then I suggested comparing three countries, but we couldn't find data that was consistent across all three. So in the end we decided on a single case: a solar mini-grid in a village in northern Kenya.",
        "Dr Grant: A single case study is fine for a presentation of this length. Why that particular project?",
        "Lena: Well, I did some volunteering in Kenya a few years ago, but nowhere near that village, so that wasn't really the reason.",
        "Omar: And it's quite well known, but lots of projects are. The main thing is that the charity that runs it gave us access to five years of its monitoring data. That's very unusual.",
        "Dr Grant: That's a real strength. Use it. So what did the data show about the first year?",
        "Lena: We expected the technology to be the weak point, but actually the panels and batteries worked well from the start. There was one case of a panel being stolen, but it was found again a few days later. The real difficulty was that many households couldn't pay the monthly charge, especially in the dry season, when income from farming drops.",
        "Dr Grant: And how was that dealt with?",
        "Omar: When I first read the reports, I thought the government had stepped in. But the subsidy came much later and it was quite small. The charity also considered cutting the price, but then it wouldn't have been able to pay for maintenance.",
        "Lena: What really made the difference was switching to a pay-as-you-go system through mobile phones. Families could buy small amounts of electricity whenever they had a bit of cash.",
        "Dr Grant: Good. Now, what's on your slides at the moment?",
        "Lena: We were going to start with a slide explaining how solar panels actually work, and then we've got some quotes from villagers we found in the charity's reports.",
        "Dr Grant: Keep the quotes, they're vivid. But remember your audience are development studies students, not engineers. They don't need the technical detail. What they'll want to know is how solar compares with what most villages use instead, which is diesel generators. Cost per unit of electricity, reliability, that kind of thing. Put that comparison in.",
        "Omar: OK, we'll drop the technical slide and add a comparison with diesel.",
        "Dr Grant: Now, you'll probably be asked why the charity chose solar rather than other sources. What do you think?",
        "Omar: I'd say wind was never really an option there. The average wind speeds in that area are just too low.",
        "Lena: I wouldn't rule it out completely. There are some hills a few kilometres away that might be windier. I think it just wasn't investigated.",
        "Dr Grant: Fair enough, you can raise that. What about maintenance?",
        "Lena: I feel strongly that the charity should train people from the village to do repairs. At the moment, if anything breaks, they have to wait for an engineer to come from Nairobi.",
        "Omar: I'm less sure about that. The charity's engineers are highly skilled, and the batteries are quite dangerous to work on. I'd rather they kept the repairs in professional hands.",
        "Dr Grant: And financially? Is it sustainable?",
        "Omar: Personally, I don't think it'll ever stand on its own. There will always be a need for donor money, for example when the batteries need replacing.",
        "Lena: I don't agree. By the fifth year, the payments from households were covering all the running costs. I think it can survive without outside help.",
        "Dr Grant: Interesting. You can present that as an open question. What about the wider effects on the village?",
        "Omar: To be honest, I was sceptical when the charity claimed it had improved education. It sounded like a marketing line. But then we looked at the school records. Children are studying in the evenings with electric light instead of kerosene lamps, and exam results have gone up every year since the grid was installed. So I've changed my mind.",
        "Lena: I agree, that's one of the clearest benefits.",
        "Dr Grant: Good. Now, practical details. The slot is twenty minutes, but that includes five minutes for questions, so you'll have fifteen minutes of actual speaking. Don't go over.",
        "Lena: Fifteen minutes. OK. And should we email the slides to you beforehand?",
        "Dr Grant: Not to me. Send them to the technician by Thursday, because he's the one who loads everything onto the system in the lecture theatre.",
        "Omar: The technician, by Thursday. Got it. Thanks, Dr Grant.",
      ].join("\n"),
      questions: [
        {
          question:
            "Why did the students choose the Kenyan project?\nA It is very well known.\nB They can use five years of data.\nC Lena has visited the village.",
          answers: ["b"],
          explanation:
            "Lena's time in Kenya 'wasn't really the reason', and Omar says the project being well known isn't special; 'the main thing is that the charity... gave us access to five years of its monitoring data'.",
          type: "Multiple choice",
        },
        {
          question:
            "What was the main problem in the project's first year?\nA The batteries did not work properly.\nB Solar panels were stolen.\nC Many families could not pay the charges.",
          answers: ["c"],
          explanation:
            "Lena says the panels and batteries worked well and the stolen panel was found; 'the real difficulty was that many households couldn't pay the monthly charge'.",
          type: "Multiple choice",
        },
        {
          question:
            "How was the problem mainly solved?\nA by introducing payment through mobile phones\nB by a government subsidy\nC by reducing the price of electricity",
          answers: ["a"],
          explanation:
            "Omar says the subsidy came later and was small, and the price cut was rejected; Lena says 'what really made the difference was switching to a pay-as-you-go system through mobile phones'.",
          type: "Multiple choice",
        },
        {
          question:
            "What does Dr Grant tell the students to add to the presentation?\nA more technical detail about solar panels\nB a comparison with diesel generators\nC quotes from villagers",
          answers: ["b"],
          explanation:
            "Dr Grant says the audience doesn't need technical detail (the quotes are already there) and tells them to 'put that comparison in' with diesel generators.",
          type: "Multiple choice",
        },
        {
          question: "Wind power would not have been suitable for the village.",
          answers: ["b"],
          explanation:
            "Omar says wind 'was never really an option', but Lena says 'I wouldn't rule it out completely'.",
          type: "Matching",
        },
        {
          question: "Local people should be trained to repair the system.",
          answers: ["a"],
          explanation:
            "Lena 'feels strongly' about training villagers, but Omar is 'less sure' and prefers professional engineers.",
          type: "Matching",
        },
        {
          question: "The project will always depend on money from outside.",
          answers: ["b"],
          explanation:
            "Omar says 'there will always be a need for donor money', while Lena says 'I don't agree'.",
          type: "Matching",
        },
        {
          question: "The project has improved children's education.",
          answers: ["c"],
          explanation:
            "Omar was sceptical at first but says 'I've changed my mind' after seeing school records, and Lena says 'I agree'.",
          type: "Matching",
        },
        {
          question: "Notes: Speaking time (not including questions): _____ minutes",
          answers: ["15", "fifteen"],
          explanation:
            "The slot is twenty minutes including five for questions, so 'you'll have fifteen minutes of actual speaking'.",
          type: "Note completion",
        },
        {
          question: "Notes: Send the slides to the _____ by Thursday.",
          answers: ["technician"],
          explanation:
            "Lena offers to send them to Dr Grant, who says 'Not to me. Send them to the technician by Thursday'.",
          type: "Note completion",
        },
      ],
    },
  },
  {
    key: "l-s3-5",
    title: "Listening: memory and music experiment",
    skill: "listening",
    testType: "academic",
    minutes: 10,
    content: {
      passage:
        "Two psychology students, Priya and Tom, are discussing the design of an experiment on memory and music with their tutor, Dr Okafor. Questions 1–5: Choose the correct letter, A, B or C. Questions 6–8: What do the students decide to do about each aspect of the experiment? Choose THREE answers from the box and write the correct letter, A–F. Box: A keep it as it is B reduce it C increase it D replace it E remove it F try out different versions in the pilot. 6 the number of words in each list 7 the volume of the music 8 the silent condition. Questions 9–10: Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer. This is an original practice section with a synthetic voice, not an official IELTS recording.",
      transcript: [
        "Dr Okafor: Morning, Priya, Tom. So, you've sent me the outline of your experiment on music and memory. Let's go through it before you apply for ethics approval. What exactly is your research question now?",
        "Tom: Well, originally it was simply whether listening to music helps or harms memory.",
        "Priya: But we realised that was too vague. There are so many kinds of music. So we've narrowed it down. We want to find out whether music with lyrics interferes with remembering words more than instrumental music does.",
        "Dr Okafor: That's much better, and it fits with the literature on irrelevant speech. You'll need to think about whether participants know the music, because familiarity could affect results, but that's something to control, not your main question. Who are you planning to test?",
        "Tom: The easiest option would be first-year psychology students. They get course credit for taking part, so they always sign up.",
        "Dr Okafor: Yes, but there's a catch. They'll have had a lecture on exactly this topic last term, so there's a good chance they'll guess what you're looking for and that could change how they behave.",
        "Priya: Then we could put up posters in the library and the sports centre and recruit students from other departments instead.",
        "Tom: What about members of the public? We'd get a wider age range.",
        "Dr Okafor: That needs a completely different ethics form and it takes months. Stick with Priya's idea.",
        "Tom: Fine, other departments it is.",
        "Dr Okafor: Now, your word lists. I looked at them, and I'm not happy with them as they are.",
        "Priya: We wondered if some of the words were too long.",
        "Dr Okafor: Length isn't really the problem. It's that some are very common words, like 'table' or 'water', and others are quite rare, like 'quill' or 'anvil'. How often a word appears in everyday language affects how easily it's remembered, so you need to match the lists for frequency. There are databases that give you that information.",
        "Tom: OK. And while we're on the lists, we've got thirty words in each one.",
        "Dr Okafor: That's a lot. Most people will only remember eight or nine out of thirty, whatever the condition, so the differences between groups will be tiny.",
        "Priya: So let's cut it down to twenty.",
        "Dr Okafor: That sounds sensible. And how will you test recall?",
        "Tom: I'd like to give them a recognition test, with the words mixed in among new ones, and they tick the ones they saw. It's quicker to mark.",
        "Priya: But recognition is much easier, so everyone scores highly. I think we should just ask them to write down every word they can remember, in any order.",
        "Dr Okafor: I agree with Priya. Free recall is more sensitive to interference, which is what you're looking for.",
        "Tom: Fair enough, I'm outvoted. Free recall.",
        "Dr Okafor: Also, you need a short gap between learning the list and the test, otherwise people will just repeat the last few words from memory.",
        "Tom: We thought about giving them a word search puzzle for a minute.",
        "Dr Okafor: Not a word search. That involves words, so it would interfere with the list in its own way. Ask them to count backwards in threes from a number for thirty seconds. That's the standard approach.",
        "Priya: Right, counting backwards. Now, the music itself. We weren't sure about the volume. Tom suggested letting people choose a comfortable level.",
        "Dr Okafor: It has to be the same for everyone, otherwise you've introduced another variable.",
        "Priya: Then we'll try out three or four different levels in the pilot study and choose the one that's clearly audible but not uncomfortable.",
        "Dr Okafor: Good. And what about the silent condition?",
        "Tom: I was wondering if we could drop it, actually. It would save time, and we only really care about lyrics versus instrumental.",
        "Dr Okafor: No, you need it. Without silence as a baseline, you can't say whether either type of music affects memory at all. Leave it exactly as it is.",
        "Tom: OK, it stays.",
        "Dr Okafor: How many participants are you aiming for?",
        "Priya: We'd planned on thirty.",
        "Dr Okafor: With three conditions, that's only ten in each. You won't find anything with numbers that small. Aim for at least forty-five.",
        "Tom: Forty-five, then. Fifteen per condition.",
        "Dr Okafor: And for the data, don't keep anything on your laptops. Everything has to go on the department's secure server.",
        "Priya: The secure server. OK. Thanks, Dr Okafor.",
      ].join("\n"),
      questions: [
        {
          question:
            "What is the main aim of the experiment?\nA to find out whether music helps or harms memory\nB to compare the effect of music with and without lyrics\nC to test whether familiar music improves memory",
          answers: ["b"],
          explanation:
            "The original question was too vague; Priya says they now want to know 'whether music with lyrics interferes... more than instrumental music'. Familiarity is something to control, not the main question.",
          type: "Multiple choice",
        },
        {
          question:
            "Who will take part in the experiment?\nA students from other departments\nB first-year psychology students\nC members of the public",
          answers: ["a"],
          explanation:
            "Psychology students might guess the aim and the public needs a different ethics form; Dr Okafor says 'stick with Priya's idea' of recruiting from other departments.",
          type: "Multiple choice",
        },
        {
          question:
            "What is wrong with the original word lists?\nA Some words are too long.\nB There are too few words.\nC Some words are much more common than others.",
          answers: ["c"],
          explanation:
            "Dr Okafor says 'length isn't really the problem'; some words are very common and others rare, so the lists must be matched for frequency.",
          type: "Multiple choice",
        },
        {
          question:
            "How will recall be tested?\nA Participants will write down all the words they remember.\nB Participants will tick words they saw among new ones.\nC Participants will repeat the words aloud in order.",
          answers: ["a"],
          explanation:
            "Tom wants a recognition test, but Priya and Dr Okafor prefer free recall ('write down every word they can remember'), and Tom agrees.",
          type: "Multiple choice",
        },
        {
          question:
            "What will participants do between learning the list and the test?\nA complete a word search\nB rest in silence\nC count backwards",
          answers: ["c"],
          explanation:
            "Dr Okafor rejects the word search and says 'ask them to count backwards in threes'.",
          type: "Multiple choice",
        },
        {
          question: "the number of words in each list",
          answers: ["b"],
          explanation:
            "Thirty words is too many, so Priya says 'let's cut it down to twenty'.",
          type: "Matching",
        },
        {
          question: "the volume of the music",
          answers: ["f"],
          explanation:
            "Priya says they will 'try out three or four different levels in the pilot study' and choose one.",
          type: "Matching",
        },
        {
          question: "the silent condition",
          answers: ["a"],
          explanation:
            "Tom wants to drop it, but Dr Okafor says it is needed as a baseline: 'Leave it exactly as it is.'",
          type: "Matching",
        },
        {
          question: "Notes: Minimum number of participants: _____",
          answers: ["45", "forty-five", "forty five"],
          explanation:
            "Priya planned thirty, but Dr Okafor says 'aim for at least forty-five', and Tom confirms.",
          type: "Note completion",
        },
        {
          question: "Notes: Store all data on the department's secure _____.",
          answers: ["server"],
          explanation:
            "Dr Okafor says not to use laptops: 'Everything has to go on the department's secure server.'",
          type: "Note completion",
        },
      ],
    },
  },
  {
    key: "l-s3-6",
    title: "Listening: coastline field trip planning",
    skill: "listening",
    testType: "academic",
    minutes: 10,
    content: {
      passage:
        "Three geography students, Hannah, Leo and Grace, are planning a field trip to the coast for their group project. Questions 1–4: Choose the correct letter, A, B or C. Questions 5–8: What do the students say about each location? Choose FOUR answers from the box and write the correct letter, A–F. Box: A It is too dangerous to work there. B It can only be reached at low tide. C It needs the landowner's permission. D It is ideal for the beach measurements. E It is too crowded. F It has been studied too often. 5 North Bay 6 Castle Point 7 Saltmarsh Creek 8 Smugglers' Cove. Questions 9–10: Complete the notes. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer. This is an original practice section with a synthetic voice, not an official IELTS recording.",
      transcript: [
        "Hannah: Right, we need to get the plan for the coast trip finished today, so we can send it to Dr Ellis. First, the focus. I still quite like the idea of measuring how fast the cliffs are retreating.",
        "Leo: The trouble is, we're only there for one day. You can't measure retreat in a day. We'd just be copying figures from old maps.",
        "Grace: What about the sea wall at North Bay? The council built it about ten years ago, and people say the beaches further along have been losing sand ever since. We could compare the beaches on either side of it and see whether the defences are affecting the coast nearby.",
        "Hannah: Hmm, I'd thought about looking at tourism too, but that's more of a human geography thing. OK, I'm convinced. Sea defences and the beaches around them.",
        "Leo: Agreed.",
        "Grace: Next, transport. The train's cheapest, isn't it?",
        "Leo: It is, but the station's three kilometres from the beach, and we'll be carrying all the survey equipment. That's not much fun.",
        "Hannah: What about the department minibus?",
        "Grace: I asked about that. It has to be driven by a member of staff, and nobody's free on a Saturday.",
        "Leo: Then let's just share cars. I can take my car, and Hannah, you've got yours.",
        "Hannah: Yes, that's fine. Two cars is plenty for three people and the equipment.",
        "Grace: OK. Now, the date. We'd said Saturday the fourteenth.",
        "Hannah: The forecast for that day isn't great, actually. Showers most of the day.",
        "Leo: A bit of rain doesn't really matter, we'll have waterproofs. The real problem is that high tide on the fourteenth is around midday, so most of the beach will be under water exactly when we want to measure it.",
        "Grace: On the twenty-first, low tide is just before eleven. That's much better.",
        "Hannah: The twenty-first, then. It doesn't clash with anything.",
        "Leo: What about the sediment? How are we going to record the size of the pebbles?",
        "Hannah: I thought we'd measure them with callipers. Twenty pebbles at each point.",
        "Leo: That would take hours. I'd rather just take photos with a ruler next to the pebbles and use the software in the lab to measure them later.",
        "Grace: I tried that software last year. It's really unreliable when the stones are wet, and they will be. And sieving's no good either, the stones are far too big.",
        "Leo: OK, fair point. Callipers, then, but maybe ten pebbles per point rather than twenty.",
        "Hannah: Fine.",
        "Grace: Now the locations. North Bay first, because that's where the sea wall is.",
        "Hannah: Won't it be too crowded? It's the main tourist beach.",
        "Grace: In March? There'll be hardly anyone there. And it's wide and gently sloping on both sides of the wall, so it's perfect for measuring beach profiles.",
        "Hannah: True, I was thinking of the summer.",
        "Leo: Then Castle Point. I wanted to get some photos of the cliffs there.",
        "Grace: Haven't you heard? There was a big rockfall there last winter. The council's closed the path under the cliffs because more could come down. We really shouldn't go anywhere near it.",
        "Leo: Oh, I didn't know. We'll leave it out, then.",
        "Hannah: What about Saltmarsh Creek? It would be interesting to see whether the marsh is changing.",
        "Grace: It's all private farmland round there. We'd have to get permission from the farmer before we set foot on it.",
        "Hannah: I'll write to him this week, then.",
        "Leo: And Smugglers' Cove? Isn't that the place every school group goes to? I'm worried it's been done to death.",
        "Grace: No, you're thinking of Harbour Beach. Hardly anyone studies Smugglers' Cove, because you can only get round the rocks to it for a couple of hours either side of low tide. Otherwise you're cut off.",
        "Leo: So we'd have to do it first, while the tide's out. Good to know.",
        "Hannah: Right. How many beach profiles should we do at each beach? I'd said ten.",
        "Leo: Ten's too many for one day. Six, maybe?",
        "Grace: With three of us working together, I think we could manage eight without rushing.",
        "Leo: Eight is OK by me.",
        "Hannah: Eight it is. And where shall we meet? The library at eight?",
        "Leo: The library car park's locked at weekends. Let's meet outside the sports centre instead, at quarter past eight.",
        "Grace: The sports centre, eight fifteen. Perfect.",
      ].join("\n"),
      questions: [
        {
          question:
            "What will the students investigate?\nA how quickly the cliffs are retreating\nB the impact of tourism on the coast\nC the effect of sea defences on nearby beaches",
          answers: ["c"],
          explanation:
            "Leo says cliff retreat can't be measured in a day and Hannah drops tourism; they agree on 'sea defences and the beaches around them'.",
          type: "Multiple choice",
        },
        {
          question:
            "How will the students travel to the coast?\nA by department minibus\nB by sharing cars\nC by train",
          answers: ["b"],
          explanation:
            "The train station is too far from the beach and the minibus has no driver, so Leo suggests 'let's just share cars'.",
          type: "Multiple choice",
        },
        {
          question:
            "Why do the students change the date of the trip?\nA because of the tide times\nB because rain is forecast\nC because of a clash with other commitments",
          answers: ["a"],
          explanation:
            "Leo says rain doesn't matter; 'the real problem is that high tide on the fourteenth is around midday'.",
          type: "Multiple choice",
        },
        {
          question:
            "How will the students record the size of the pebbles?\nA by taking photographs\nB by using sieves\nC by measuring with callipers",
          answers: ["c"],
          explanation:
            "Leo prefers photos, but Grace says the software is unreliable with wet stones and sieving won't work; Leo agrees: 'Callipers, then'.",
          type: "Multiple choice",
        },
        {
          question: "North Bay",
          answers: ["d"],
          explanation:
            "Hannah worries it will be crowded, but Grace says there'll be hardly anyone in March and 'it's perfect for measuring beach profiles'.",
          type: "Matching",
        },
        {
          question: "Castle Point",
          answers: ["a"],
          explanation:
            "Grace says there was a rockfall and the path is closed 'because more could come down'.",
          type: "Matching",
        },
        {
          question: "Saltmarsh Creek",
          answers: ["c"],
          explanation:
            "Grace says it is private farmland and 'we'd have to get permission from the farmer'.",
          type: "Matching",
        },
        {
          question: "Smugglers' Cove",
          answers: ["b"],
          explanation:
            "Leo thinks it has been studied too often, but Grace says that's Harbour Beach; Smugglers' Cove can only be reached 'either side of low tide'.",
          type: "Matching",
        },
        {
          question: "Notes: Number of beach profiles at each beach: _____",
          answers: ["8", "eight"],
          explanation:
            "Hannah suggests ten and Leo six, but they settle on Grace's suggestion: 'Eight it is.'",
          type: "Note completion",
        },
        {
          question: "Notes: Meet outside the _____ at 8.15 am.",
          answers: ["sports centre", "sports center"],
          explanation:
            "Hannah suggests the library, but Leo says it's locked at weekends: 'meet outside the sports centre instead'.",
          type: "Note completion",
        },
      ],
    },
  },
];
