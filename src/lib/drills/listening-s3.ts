import type { Exercise } from "../practice";

export const listeningS3: Exercise[] = [
  {
    key: "l-s3-1",
    title: "Listening: canteen food waste project",
    skill: "listening",
    testType: "academic",
    minutes: 10,
    content: {
      passage:
        "Two students, Maya and Jack, are discussing their group project on food waste in the university canteens with their tutor, Dr Patel. Questions 1–5: Choose the correct letter, A, B or C. Questions 6–8: What comment does the tutor make about each section of the report? Choose THREE answers from the box and write the correct letter, A–F. Box: A It is too long. B It is too short. C It needs more recent sources. D It is the strongest part. E It should include photographs. F It should come earlier in the report. 6 Introduction 7 Literature review 8 Results. Questions 9–10: Complete the sentences. Write ONE WORD ONLY for each answer. This is an original practice section with a synthetic voice, not an official IELTS recording.",
      transcript: [
        "Dr Patel: Come in, Maya, Jack. Have a seat. I've read the draft of your group project on food waste in the university canteens, and I'll give you my comments in a minute. But first, how do you feel it went?",
        "Maya: Mostly well, I think. The start was slow, though. Our original plan was to weigh the leftovers on every single plate, but the catering manager told us that would hold up the queues at lunchtime.",
        "Jack: So we weighed the waste bins at the end of each meal instead. It's less precise, but it meant we could cover all three canteens rather than just one.",
        "Dr Patel: That sounds like a sensible compromise. And what did the figures show?",
        "Jack: Well, the thing that surprised me was where the waste actually came from. I'd assumed students would be leaving half their dinners, but plate waste was quite small. Most of it was food the kitchen had cooked but never served.",
        "Maya: Mainly in the evenings. The canteens cook roughly the same amounts as at lunch, but far fewer people come in after six.",
        "Dr Patel: In your draft you say the main cause is poor forecasting of student numbers. Is that still your view?",
        "Maya: It was at first. But after we interviewed the chefs, I changed my mind. They actually know quite accurately how many people will turn up. The real problem is the menu. There are six hot dishes every evening, and each one has to stay available until the canteen closes, so whatever's left over is thrown away.",
        "Jack: And portion sizes weren't really an issue either. In the survey, most students said the portions were about right.",
        "Dr Patel: Speaking of the survey, let me raise something. Two hundred responses is a perfectly good sample for a project like this, so don't worry about the numbers. What concerns me is the wording. A question like 'How much do you agree that the canteen wastes too much food?' suggests the answer you're hoping for.",
        "Jack: Yes, I see that now. We could mention it as a limitation.",
        "Dr Patel: Please do. Now, your recommendations. Which one are you going to put first?",
        "Jack: I was keen on taking the trays away. There's research from America showing that without trays, people take less food and waste less.",
        "Maya: We did discuss that a lot, but when we looked at our data, plate waste is such a small part of the total that it wouldn't make much difference. And the canteen staff weren't keen either.",
        "Jack: True. So I suppose the obvious choice is cutting the evening menu down to three or four dishes.",
        "Maya: Yes, that's the one that tackles the biggest source of waste. The idea of a discount for students who bring their own containers can go further down the list.",
        "Dr Patel: Good, that's logical. Now, let me go through the sections of the report. The introduction first.",
        "Maya: I was worried it wasn't detailed enough.",
        "Dr Patel: Actually, it's the opposite. It runs to nearly three pages, and much of it repeats what's in your literature review. Cut it to one page at most.",
        "Jack: OK. And the literature review itself?",
        "Dr Patel: It's well organised, but most of your sources are over fifteen years old. Food waste has had a lot of attention recently, so you need to find some studies from the last five years or so.",
        "Maya: Right, we'll look for those.",
        "Jack: What about the results section? I thought the charts might be a bit confusing, because there are so many of them.",
        "Dr Patel: No, I'd disagree there. The charts are clearly labelled and they're in a logical order. In fact, I'd say that's the most successful part of the whole report. I wouldn't change it.",
        "Jack: That's a relief.",
        "Dr Patel: One more thing. Have you thought about sharing your findings beyond this course?",
        "Maya: We were going to send a summary to the catering manager.",
        "Dr Patel: That's fine, but I think you should aim higher. The university has a sustainability committee that meets every term, and they're always looking for student research. I can put you in touch with the chair.",
        "Jack: That would be great. Would we need to give a presentation?",
        "Dr Patel: A short one, yes, about ten minutes. I'm sure you can manage that.",
        "Maya: And is the final report still due this Friday?",
        "Dr Patel: The department has given everyone a few extra days because of the library closure, so it's now due on Monday. But please don't leave it all until the weekend.",
        "Jack: We won't. Thanks, Dr Patel.",
      ].join("\n"),
      questions: [
        {
          question:
            "Why did the students change the way they collected their data?\nA It would have slowed down service.\nB It was too expensive.\nC The catering manager doubted the results.",
          answers: ["a"],
          explanation:
            "Maya says the catering manager told them weighing every plate 'would hold up the queues at lunchtime'.",
          type: "Multiple choice",
        },
        {
          question:
            "According to Jack, most of the waste came from\nA food left on students' plates.\nB food that was cooked but not served.\nC food that had gone past its use-by date.",
          answers: ["b"],
          explanation:
            "Jack expected plate waste but says 'most of it was food the kitchen had cooked but never served'.",
          type: "Multiple choice",
        },
        {
          question:
            "Maya now believes the main cause of the waste is\nA inaccurate predictions of student numbers.\nB the size of the portions.\nC the number of dishes offered in the evening.",
          answers: ["c"],
          explanation:
            "Maya changed her mind about forecasting and says 'the real problem is the menu' with six hot dishes every evening.",
          type: "Multiple choice",
        },
        {
          question:
            "What criticism does Dr Patel make of the survey?\nA Some questions were leading.\nB The sample was too small.\nC It was only available online.",
          answers: ["a"],
          explanation:
            "Dr Patel says the sample is 'perfectly good' but the wording 'suggests the answer you're hoping for'.",
          type: "Multiple choice",
        },
        {
          question:
            "Which recommendation will the students put first?\nA removing trays from the canteens\nB a discount for bringing containers\nC reducing the evening menu",
          answers: ["c"],
          explanation:
            "Jack first favours removing trays, but Maya rejects it and both agree on 'cutting the evening menu down' as the one that tackles the biggest source of waste.",
          type: "Multiple choice",
        },
        {
          question: "Introduction",
          answers: ["a"],
          explanation:
            "Maya thinks it isn't detailed enough, but Dr Patel says 'it's the opposite. It runs to nearly three pages' and should be cut.",
          type: "Matching",
        },
        {
          question: "Literature review",
          answers: ["c"],
          explanation:
            "Dr Patel says most sources are 'over fifteen years old' and they need studies 'from the last five years or so'.",
          type: "Matching",
        },
        {
          question: "Results",
          answers: ["d"],
          explanation:
            "Jack worries the charts are confusing, but Dr Patel calls them 'the most successful part of the whole report'.",
          type: "Matching",
        },
        {
          question:
            "Dr Patel suggests presenting the findings to the university's _____ committee.",
          answers: ["sustainability"],
          explanation:
            "Maya planned to send a summary to the catering manager, but Dr Patel says to aim higher: 'the university has a sustainability committee'.",
          type: "Sentence completion",
        },
        {
          question: "The final report is now due on _____.",
          answers: ["monday"],
          explanation:
            "Maya asks about Friday, but Dr Patel says 'it's now due on Monday'.",
          type: "Sentence completion",
        },
      ],
    },
  },
  {
    key: "l-s3-2",
    title: "Listening: failed sportswear advert",
    skill: "listening",
    testType: "academic",
    minutes: 10,
    content: {
      passage:
        "Two marketing students, Aisha and Ben, are discussing a case study of a sportswear brand's failed advert with their tutor, Dr Hughes. Questions 1–4: Choose the correct letter, A, B or C. Questions 5–8: Who expresses each opinion? Write the correct letter, A, B or C. A Aisha only B Ben only C both Aisha and Ben. 5 Social media made the reaction much bigger than it would otherwise have been. 6 The company's apology came too late. 7 The athlete in the advert was unfairly criticised. 8 Testing the advert with ordinary customers would have prevented the problem. Questions 9–10: Complete the summary. Write ONE WORD AND/OR A NUMBER for each answer. This is an original practice section with a synthetic voice, not an official IELTS recording.",
      transcript: [
        "Dr Hughes: Right, Aisha, Ben, you're presenting your case study next week. Remind me which one you've chosen.",
        "Aisha: It's the Trailmark advert from last spring, the one called 'Stop Jogging, Start Winning'.",
        "Ben: I assumed we'd picked it because it's so recent, but it was Aisha's choice, really.",
        "Aisha: Well, being recent helps, but the main reason was that Trailmark actually published a long internal review of what went wrong. Most companies hide that kind of thing, so we've got far more evidence than we would for other campaigns.",
        "Dr Hughes: Good. That's a real advantage. So, briefly, what happened?",
        "Ben: The advert showed a famous sprinter racing past a group of ordinary joggers in a park and laughing at them. Then the slogan came up: 'Stop jogging. Start winning.'",
        "Aisha: It was meant to be motivating, but a lot of people found it insulting.",
        "Dr Hughes: And why do you think it went so badly wrong?",
        "Ben: Some commentators said the problem was using a celebrity athlete at all, but I don't agree. Plenty of brands do that successfully. The real mistake was that Trailmark forgot who actually buys its products. Most of its customers are exactly those recreational runners, people who jog a few times a week, and the advert made fun of them.",
        "Aisha: Yes, I think that's the heart of it.",
        "Dr Hughes: How did the reaction start? Was it the press?",
        "Aisha: That's what we expected to find, but the newspapers only picked it up later. It started with a running club in Leeds. They made a short video copying the advert, but with the sprinter being overtaken by an elderly jogger, and it was shared millions of times. After that, a couple of other athletes commented too.",
        "Ben: And that's where I think social media really matters. Without it, I reckon the advert would have annoyed a few people and then been forgotten. Online, the whole thing was magnified enormously.",
        "Aisha: I'm not sure I'd go that far. I think people would have been upset anyway. It was a badly judged advert whatever the channel.",
        "Dr Hughes: OK. Now, what's your structure for the presentation?",
        "Ben: We were planning to spend most of the time on the apology: the wording, the tone, that sort of thing.",
        "Dr Hughes: Hmm. Let me push you a little there. Almost every group that does a case study like this ends up analysing the apology. What's much more interesting, and what the internal review gives you, is how the advert got approved in the first place. Who saw it? Who signed it off? Why did nobody object?",
        "Aisha: That's true. The review says it went through four levels of management.",
        "Ben: Fine, we'll make that the focus. We can still mention the apology briefly.",
        "Dr Hughes: Good. And what's your own view on the apology?",
        "Aisha: Personally, I think it was far too slow. They waited nearly a week before saying anything, and by then the damage was done.",
        "Ben: I'd say the timing was about normal for a big company. My problem was the tone. It sounded as if it had been written by lawyers.",
        "Dr Hughes: And the sprinter himself? He got a lot of criticism.",
        "Ben: I don't think that was fair. He was really just an actor in the advert. He didn't write the script.",
        "Aisha: I agree with Ben on that. The decisions were made by the marketing team, not by him.",
        "Dr Hughes: What about testing? Did they show it to anyone before the launch?",
        "Aisha: Only to a panel of professional athletes, who loved it. If they'd shown it to a few ordinary customers, I'm sure someone would have spotted the problem.",
        "Ben: Maybe, but test audiences often miss things. I'm not convinced it would have changed anything.",
        "Dr Hughes: Fair enough. You can present both views. Now, give me the facts on the consequences.",
        "Ben: The advert was supposed to run for six weeks, but it was taken down after just four days.",
        "Aisha: And the financial impact was quite clear. The company's share price dropped for a while, but it recovered within a month. What didn't recover so quickly was sales. In the following quarter, sales fell by eight per cent.",
        "Dr Hughes: That's a strong figure to finish on. Make sure you cite the source for it.",
        "Ben: We will. It's in their annual report.",
      ].join("\n"),
      questions: [
        {
          question:
            "Why did the students choose this case study?\nA It happened very recently.\nB It received a lot of press coverage.\nC The company published a review of its mistakes.",
          answers: ["c"],
          explanation:
            "Ben assumes it was because it's recent, but Aisha says 'the main reason was that Trailmark actually published a long internal review'.",
          type: "Multiple choice",
        },
        {
          question:
            "According to Ben, the advert's main mistake was\nA forgetting who the brand's customers were.\nB using a celebrity athlete.\nC choosing a confusing slogan.",
          answers: ["a"],
          explanation:
            "Ben rejects the celebrity explanation and says 'the real mistake was that Trailmark forgot who actually buys its products'.",
          type: "Multiple choice",
        },
        {
          question:
            "What first caused the reaction to spread?\nA a newspaper article\nB a video made by a running club\nC comments from other athletes",
          answers: ["b"],
          explanation:
            "Aisha says the newspapers came later and 'it started with a running club in Leeds' that made a video.",
          type: "Multiple choice",
        },
        {
          question:
            "Dr Hughes wants the presentation to focus on\nA the wording of the apology.\nB the effect on the company's share price.\nC how the advert was approved inside the company.",
          answers: ["c"],
          explanation:
            "Ben planned to focus on the apology, but Dr Hughes says the more interesting point is 'how the advert got approved in the first place'.",
          type: "Multiple choice",
        },
        {
          question:
            "Social media made the reaction much bigger than it would otherwise have been.",
          answers: ["b"],
          explanation:
            "Ben says 'online, the whole thing was magnified enormously', but Aisha says 'I'm not sure I'd go that far'.",
          type: "Matching",
        },
        {
          question: "The company's apology came too late.",
          answers: ["a"],
          explanation:
            "Aisha says it was 'far too slow', while Ben thinks the timing 'was about normal' and objects only to the tone.",
          type: "Matching",
        },
        {
          question: "The athlete in the advert was unfairly criticised.",
          answers: ["c"],
          explanation:
            "Ben says the criticism wasn't fair, and Aisha adds 'I agree with Ben on that'.",
          type: "Matching",
        },
        {
          question:
            "Testing the advert with ordinary customers would have prevented the problem.",
          answers: ["a"],
          explanation:
            "Aisha is sure 'someone would have spotted the problem', but Ben is 'not convinced it would have changed anything'.",
          type: "Matching",
        },
        {
          question:
            "Summary: The advert was planned to run for six weeks but was removed after _____ days.",
          answers: ["4", "four"],
          explanation:
            "Ben says it 'was supposed to run for six weeks, but it was taken down after just four days'.",
          type: "Summary completion",
        },
        {
          question:
            "Summary: The share price soon recovered, but in the following quarter the company's _____ fell by eight per cent.",
          answers: ["sales"],
          explanation:
            "Aisha says the share price recovered within a month but 'sales fell by eight per cent'.",
          type: "Summary completion",
        },
      ],
    },
  },
  {
    key: "l-s3-3",
    title: "Listening: bird fieldwork in city parks",
    skill: "listening",
    testType: "academic",
    minutes: 10,
    content: {
      passage:
        "A student, Kiran, is planning fieldwork on bird populations in city parks with a supervisor, Dr Rowe. Questions 1–4: Choose the correct letter, A, B or C. Questions 5–8: What does Dr Rowe say about each park? Choose FOUR answers from the box and write the correct letter, A–F. Box: A It has restricted opening hours. B It is too small. C It is affected by building work. D It has long-term records. E It is too popular with dog walkers. F It is too far from the university. 5 Riverside Park 6 Hill Gardens 7 Elm Common 8 Station Park. Questions 9–10: Complete the sentences. Write NO MORE THAN TWO WORDS for each answer. This is an original practice section with a synthetic voice, not an official IELTS recording.",
      transcript: [
        "Dr Rowe: Hello, Kiran. Come in. So, today we're meant to finalise the plan for your fieldwork on birds in the city parks. Where have you got to?",
        "Kiran: Well, I've changed my research question a couple of times. My first idea was to look at traffic noise, and whether birds near busy roads sing differently.",
        "Dr Rowe: That would need sound recording equipment, and the department's recorders are all booked until next year.",
        "Kiran: Exactly, so I dropped it. Then I thought I'd compare the size of each park with the number of species.",
        "Dr Rowe: Hmm. That's been done many times, though, and the answer is fairly predictable: bigger parks have more species. Is there anything less obvious?",
        "Kiran: Well, when I visited the parks, what struck me was how different they are in terms of trees and bushes. Some are almost entirely grass, and others have lots of dense planting. So I'd like to look at whether the amount of tree and shrub cover affects how many species there are.",
        "Dr Rowe: Now that's much more useful, especially for the council, because planting is something they can actually change. Let's go with that. How will you count the birds?",
        "Kiran: I was planning to walk a fixed route through each park and record everything I see or hear.",
        "Dr Rowe: Transects can work, but the paths in these parks are very different. In one park you'd walk two kilometres, in another barely five hundred metres. I'd recommend point counts instead. You stand at fixed spots for a set time, say ten minutes, and record everything. That way each park is surveyed in the same way.",
        "Kiran: That makes sense. I'll do point counts.",
        "Dr Rowe: And what about timing?",
        "Kiran: I was hoping to go in the late afternoon, because I've got lectures most mornings.",
        "Dr Rowe: I understand, but birds are far more active early in the day. If you go in the afternoon, you'll record much lower numbers, and the comparison won't be reliable. You really need to start just after sunrise and finish within about three hours.",
        "Kiran: OK. I'll have to get up early, then. I can fit it around my timetable if I do some of the surveys at weekends.",
        "Dr Rowe: Good. I'd also like you to do a short pilot study first, in one park.",
        "Kiran: To check I can identify the species? I'm fairly confident about that. I've been birdwatching for years.",
        "Dr Rowe: Yes, I know, your identification skills aren't the worry. The point is to find out how long each count actually takes, including moving between points, so that you can plan a realistic schedule.",
        "Kiran: Right. Now, about the parks. I've chosen four. The first is Riverside Park.",
        "Dr Rowe: Excellent choice. The local bird club has been counting birds there since the nineteen-eighties, so you'll have historical records to compare with. That's a real bonus.",
        "Kiran: Then there's Hill Gardens. I was worried it might be too small.",
        "Dr Rowe: Size isn't the issue. It's big enough for three or four points. My concern is that they're building new flats along the north side at the moment. The noise and disturbance will affect your counts, at least until the work finishes.",
        "Kiran: Oh, I didn't know that. I'll think about replacing it. Then there's Elm Common. It's very popular with dog walkers, which might scare the birds away.",
        "Dr Rowe: Actually, studies suggest dogs make less difference than people expect. The bigger problem with Elm Common is that the gates are locked until nine in the morning. You'll need to ask the council for permission to get in earlier.",
        "Kiran: I'll email them this week. And the last one is Station Park.",
        "Dr Rowe: It's tiny, isn't it? Hardly more than a large garden. You wouldn't fit more than one survey point in it. I'd leave it out and find somewhere larger.",
        "Kiran: OK, I'll look for another park. Is there anything else I need to do before I start?",
        "Dr Rowe: Yes, one essential thing. Because you'll be working alone early in the morning, you have to complete a risk assessment and get it signed by me. The safety office won't let you begin without it.",
        "Kiran: Understood. And for recording the data, I was going to use a bird-recording app on my phone.",
        "Dr Rowe: The signal in some of those parks is very poor, and apps can crash. I'd use printed recording sheets in the field.",
        "Kiran: Then I'll type everything into a spreadsheet every evening, so nothing gets lost.",
        "Dr Rowe: Perfect. And keep a backup copy too.",
      ].join("\n"),
      questions: [
        {
          question:
            "What will Kiran's research investigate?\nA the effect of traffic noise on bird song\nB the link between park size and number of species\nC the link between tree and shrub cover and number of species",
          answers: ["c"],
          explanation:
            "Kiran drops the noise and park-size ideas and proposes tree and shrub cover; Dr Rowe says 'Let's go with that'.",
          type: "Multiple choice",
        },
        {
          question:
            "How will Kiran count the birds?\nA by walking a fixed route\nB by standing at fixed points\nC by using recording equipment",
          answers: ["b"],
          explanation:
            "Kiran planned to walk a route, but Dr Rowe recommends point counts at 'fixed spots' and Kiran agrees.",
          type: "Multiple choice",
        },
        {
          question:
            "When should the surveys take place?\nA only at weekends\nB in the late afternoon\nC shortly after sunrise",
          answers: ["c"],
          explanation:
            "Kiran wants the afternoon, but Dr Rowe says 'you really need to start just after sunrise'.",
          type: "Multiple choice",
        },
        {
          question:
            "What is the main purpose of the pilot study?\nA to check Kiran's identification of species\nB to find out how long each count takes\nC to help choose which parks to survey",
          answers: ["b"],
          explanation:
            "Dr Rowe says identification 'isn't the worry'; the point is 'to find out how long each count actually takes'.",
          type: "Multiple choice",
        },
        {
          question: "Riverside Park",
          answers: ["d"],
          explanation:
            "Dr Rowe says the bird club has counted there 'since the nineteen-eighties', so there are historical records.",
          type: "Matching",
        },
        {
          question: "Hill Gardens",
          answers: ["c"],
          explanation:
            "Kiran thinks it is too small, but Dr Rowe says 'size isn't the issue'; new flats are being built along the north side.",
          type: "Matching",
        },
        {
          question: "Elm Common",
          answers: ["a"],
          explanation:
            "Kiran worries about dog walkers, but Dr Rowe says the bigger problem is that 'the gates are locked until nine in the morning'.",
          type: "Matching",
        },
        {
          question: "Station Park",
          answers: ["b"],
          explanation:
            "Dr Rowe calls it 'tiny' and 'hardly more than a large garden' and suggests finding somewhere larger.",
          type: "Matching",
        },
        {
          question: "Before starting fieldwork, Kiran must complete a _____.",
          answers: ["risk assessment"],
          explanation:
            "Dr Rowe says Kiran has to 'complete a risk assessment' because of working alone early in the morning.",
          type: "Sentence completion",
        },
        {
          question:
            "Sightings will be written on printed sheets and typed into a _____ every evening.",
          answers: ["spreadsheet"],
          explanation:
            "Kiran's phone-app idea is dropped; Kiran says 'I'll type everything into a spreadsheet every evening'.",
          type: "Sentence completion",
        },
      ],
    },
  },
];
