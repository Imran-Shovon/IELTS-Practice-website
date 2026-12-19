import type { Exercise } from "../practice";

export const listeningB: Exercise[] = [
  {
    key: "l-b1",
    title: "Listening: urban noise presentation",
    skill: "listening",
    testType: "academic",
    minutes: 8,
    content: {
      passage:
        "Two students, Tom and Lucy, are planning a presentation on urban noise. Questions 1, 3, 4 and 6: Write ONE WORD AND/OR A NUMBER for each answer. Questions 2 and 5: Choose the correct letter, A, B or C. This is an original short drill with a synthetic voice, not an official IELTS recording.",
      transcript:
        "Tom: So, for our presentation on urban noise, I thought we could focus on aircraft noise, since we're so close to the airport. Lucy: That's quite narrow, though. Most people in the city are affected by road traffic, and there's far more research on it. Tom: Fair point. Let's go with traffic, then. Lucy: For data, should we make our own recordings? Tom: I was going to suggest that, but we'd need proper equipment, and the department only lends sound meters to postgraduates. Lucy: Then let's use the council's published measurements instead. They have readings for every district. Tom: Good. Now, how long have we got? Lucy: The handout says fifteen minutes, but the tutor emailed yesterday and changed it to twenty, including questions. Tom: Twenty, right. What about the health section? I'd assumed hearing loss would be the main point. Lucy: Actually, at normal city noise levels the bigger problem is disturbed sleep. The studies I read link that to stress and poor concentration. Tom: Then sleep should be our central example. And for solutions? Lucy: Quieter road surfaces are interesting, but they're very expensive. I think we should argue for more trees and green barriers, because they also improve air quality. Tom: I'm not convinced they block much sound, honestly. Lucy: They don't block a lot, but residents report feeling less bothered by noise when there's greenery around. Tom: OK, that's a reasonable angle. Who'll design the slides? Lucy: You're better at that. I'll write the script and check the timing. Tom: Deal. Shall we meet on Wednesday to rehearse? Lucy: Wednesday's no good for me. How about Thursday? Tom: Thursday's fine.",
      questions: [
        {
          question: "Type of noise to focus on: road _____",
          answers: ["traffic"],
          explanation:
            "Tom first suggests aircraft noise, but they agree to 'go with traffic' because most people are affected by road traffic.",
          type: "Note completion",
        },
        {
          question:
            "Where will the students get their data? A their own recordings B the council C the department",
          answers: ["b"],
          explanation:
            "Their own recordings are rejected; Lucy says 'let's use the council's published measurements instead'.",
          type: "Multiple choice",
        },
        {
          question: "Length of presentation: _____ minutes",
          answers: ["20", "twenty"],
          explanation:
            "The handout says fifteen, but the tutor 'changed it to twenty'.",
          type: "Note completion",
        },
        {
          question:
            "Lucy says the main health effect of city noise is disturbed _____.",
          answers: ["sleep"],
          explanation:
            "Tom expects hearing loss, but Lucy says 'the bigger problem is disturbed sleep'.",
          type: "Sentence completion",
        },
        {
          question:
            "Which solution will the students recommend? A quieter road surfaces B trees and green barriers C noise walls",
          answers: ["b"],
          explanation:
            "Quieter road surfaces are called too expensive; Lucy argues 'for more trees and green barriers' and Tom accepts it.",
          type: "Multiple choice",
        },
        {
          question: "The students will rehearse on _____.",
          answers: ["thursday"],
          explanation:
            "Wednesday is rejected by Lucy, and Tom agrees: 'Thursday's fine'.",
          type: "Sentence completion",
        },
      ],
    },
  },
  {
    key: "l-b2",
    title: "Listening: sleep research proposal",
    skill: "listening",
    testType: "academic",
    minutes: 8,
    content: {
      passage:
        "A tutor is giving a student, Maya, feedback on her research proposal about sleep. Question 1: Choose the correct letter, A, B or C. Questions 2–6: Write ONE WORD AND/OR A NUMBER for each answer. This is an original short drill with a synthetic voice, not an official IELTS recording.",
      transcript:
        "Tutor: Come in, Maya. I've read your proposal on sleep and exam performance. Overall it's promising, but the title is too broad. Maya: I did wonder about that. Should I limit it to one subject, like maths? Tutor: Rather than one subject, I'd limit it to one group of students — first-years, as you hint at in your introduction. Maya: OK. What about my method? I planned to use questionnaires. Tutor: Questionnaires are fine for attitudes, but people are poor at estimating how long they actually sleep. You mentioned borrowing sleep trackers from the psychology lab. I'd make those your main tool. Maya: And drop the questionnaire? Tutor: No, keep it, but as a secondary source. Now, your sample. You've written two hundred participants. Maya: Is that too many? Tutor: For a three-month project, yes. Aim for sixty; that's manageable. Maya: Right. And my literature review — is it detailed enough? Tutor: It's detailed, but most of your sources are over fifteen years old. You need to find recent studies, especially ones on phone use before bed. Maya: I'll do that. What about ethics? Tutor: You'll need consent forms, and you must submit the ethics application by the twelfth of March — not the end of March, as the handbook says. The committee has moved its meeting. Maya: Thanks for telling me. Anything else? Tutor: Your hypothesis. You predict that less sleep lowers exam scores, which is fairly obvious. It would be more original to test whether a regular bedtime matters more than the total number of hours. Maya: That's a really interesting idea. I'll rewrite it this week.",
      questions: [
        {
          question:
            "The tutor suggests narrowing the focus to A one subject B one group of students C one university",
          answers: ["b"],
          explanation:
            "Maya suggests one subject, but the tutor says 'Rather than one subject, I'd limit it to one group of students'.",
          type: "Multiple choice",
        },
        {
          question: "Main data collection tool: sleep _____",
          answers: ["trackers", "tracker"],
          explanation:
            "The tutor says to make the sleep trackers 'your main tool'; the questionnaire becomes secondary.",
          type: "Note completion",
        },
        {
          question: "Recommended number of participants: _____",
          answers: ["60", "sixty"],
          explanation:
            "Two hundred is too many; the tutor says 'Aim for sixty'.",
          type: "Note completion",
        },
        {
          question: "The literature review needs more _____ studies.",
          answers: ["recent"],
          explanation:
            "Most sources are over fifteen years old, so Maya needs to 'find recent studies'.",
          type: "Sentence completion",
        },
        {
          question: "Ethics application deadline: _____ March",
          answers: ["12", "12th", "twelfth", "twelve", "the twelfth", "the 12th"],
          explanation:
            "The deadline is 'the twelfth of March — not the end of March, as the handbook says'.",
          type: "Note completion",
        },
        {
          question:
            "The tutor thinks the current hypothesis is too obvious. Instead, Maya could test whether a regular _____ matters more than total hours of sleep.",
          answers: ["bedtime"],
          explanation:
            "The tutor suggests testing 'whether a regular bedtime matters more than the total number of hours'.",
          type: "Summary completion",
        },
      ],
    },
  },
  {
    key: "l-b3",
    title: "Listening: history of paper making",
    skill: "listening",
    testType: "academic",
    minutes: 8,
    content: {
      passage:
        "You will hear part of a lecture on the history of paper making. Questions 1 and 5: Choose the correct letter, A, B or C. Questions 2, 3, 4 and 6: Write ONE WORD ONLY for each answer. This is an original short drill with a synthetic voice, not an official IELTS recording.",
      transcript:
        "Today we'll look at the history of paper. People often credit the ancient Egyptians, but papyrus was made by pressing strips of plant stem together, so strictly speaking it isn't paper at all. True paper, made from fibres broken down in water, is usually traced to China around the second century. Early Chinese papermakers used the inner bark of the mulberry tree, along with old rags and worn-out fishing nets. The fibres were beaten, mixed with water, and lifted out on a screen to dry into a thin sheet. The technique spread slowly. It reached the Islamic world in the eighth century, and the city of Baghdad became a major centre of production. There, papermakers replaced bark with linen, which was more readily available. Paper arrived in Europe through Spain, and for several centuries European paper was still made from rags. This eventually created a serious problem: by the eighteen hundreds, demand from printers was so high that there simply weren't enough rags to go round. Various alternatives were tested. Straw was tried, for example, but it produced weak, brittle sheets. The real solution was wood pulp, introduced in the mid-nineteenth century. Wood was cheap and plentiful, and it made newspapers affordable for ordinary people. However, wood-pulp paper had a hidden weakness. It contained acid, which caused pages to turn yellow and crumble over time, and libraries are still dealing with this today. Since the late twentieth century, most book paper has been made acid-free, so modern books should last far longer.",
      questions: [
        {
          question:
            "According to the lecturer, papyrus A was the first true paper B was not true paper C was invented in China",
          answers: ["b"],
          explanation:
            "The lecturer says papyrus 'strictly speaking … isn't paper at all'.",
          type: "Multiple choice",
        },
        {
          question:
            "Early Chinese materials: bark of the _____ tree, old rags, fishing nets",
          answers: ["mulberry"],
          explanation:
            "Papermakers used 'the inner bark of the mulberry tree'.",
          type: "Note completion",
        },
        {
          question: "Major centre of production in the Islamic world: _____",
          answers: ["baghdad"],
          explanation:
            "'The city of Baghdad became a major centre of production.'",
          type: "Note completion",
        },
        {
          question:
            "In the Islamic world, papermakers used _____ instead of bark.",
          answers: ["linen"],
          explanation:
            "'Papermakers replaced bark with linen, which was more readily available.'",
          type: "Sentence completion",
        },
        {
          question:
            "What was the main problem for European papermakers in the 1800s? A straw was too expensive B there was a shortage of rags C printers rejected wood pulp",
          answers: ["b"],
          explanation:
            "Demand was so high that 'there simply weren't enough rags to go round'; straw was a failed alternative, not the problem.",
          type: "Multiple choice",
        },
        {
          question:
            "Wood pulp made paper cheap, but it contained _____, which caused pages to turn yellow and crumble.",
          answers: ["acid"],
          explanation:
            "'It contained acid, which caused pages to turn yellow and crumble over time.'",
          type: "Summary completion",
        },
      ],
    },
  },
  {
    key: "l-b4",
    title: "Listening: coral reef restoration",
    skill: "listening",
    testType: "academic",
    minutes: 8,
    content: {
      passage:
        "You will hear part of a lecture on coral reef restoration. Questions 1, 2, 5 and 6: Write ONE WORD ONLY for each answer. Questions 3 and 4: Choose the correct letter, A, B or C. This is an original short drill with a synthetic voice, not an official IELTS recording.",
      transcript:
        "This morning I want to talk about coral reef restoration. Reefs cover less than one per cent of the ocean floor, yet they support around a quarter of all marine species. The biggest threat they face is rising sea temperature, which causes bleaching: the corals lose the algae that live in their tissue and provide most of their food. One common restoration method is coral gardening. Small fragments are grown in underwater nurseries, often hanging from frames shaped like trees, and then attached to damaged reefs. It's relatively cheap, but it's slow, and a team of divers can only plant a limited area each year. Researchers once hoped that artificial structures, such as sunken ships, would solve the problem of scale. In practice, though, they tend to attract fish without encouraging much coral growth, so they're no longer seen as a main solution. A more promising approach involves larvae. During mass spawning events, scientists collect coral eggs and sperm, raise the larvae in tanks, and then release them onto reefs. This can cover far larger areas than planting fragments by hand. Another idea is so-called assisted evolution: breeding corals that tolerate heat better. Some people worry that this interferes with nature, but supporters argue that the climate is already changing faster than corals can adapt. Finally, sound. Healthy reefs are noisy places, full of clicks and crackles from shrimp and fish. In one experiment, playing recordings of a healthy reef through underwater speakers attracted twice as many young fish to damaged areas. Of course, none of these methods works unless we also cut emissions. Restoration buys time, but it isn't a cure.",
      questions: [
        {
          question: "Reefs support about a _____ of all marine species.",
          answers: ["quarter"],
          explanation:
            "Reefs 'support around a quarter of all marine species'.",
          type: "Note completion",
        },
        {
          question:
            "Bleaching happens when corals lose the _____ that provide most of their food.",
          answers: ["algae"],
          explanation:
            "Corals 'lose the algae that live in their tissue and provide most of their food'.",
          type: "Sentence completion",
        },
        {
          question:
            "What does the lecturer say about coral gardening? A it is expensive B it is slow C it damages reefs",
          answers: ["b"],
          explanation:
            "Coral gardening is 'relatively cheap, but it's slow'.",
          type: "Multiple choice",
        },
        {
          question:
            "Artificial structures such as sunken ships A mainly attract fish rather than coral B are now the most effective method C damage nearby reefs",
          answers: ["a"],
          explanation:
            "They 'attract fish without encouraging much coral growth' and are 'no longer seen as a main solution'.",
          type: "Multiple choice",
        },
        {
          question:
            "In the larvae method, scientists collect eggs and sperm during spawning, raise the _____ in tanks and release them onto reefs.",
          answers: ["larvae"],
          explanation:
            "Scientists 'raise the larvae in tanks, and then release them onto reefs'.",
          type: "Summary completion",
        },
        {
          question:
            "Playing recordings of a healthy reef attracted twice as many young _____ to damaged areas.",
          answers: ["fish"],
          explanation:
            "The recordings 'attracted twice as many young fish to damaged areas'.",
          type: "Sentence completion",
        },
      ],
    },
  },
  {
    key: "l-b5",
    title: "Listening: online shopping survey",
    skill: "listening",
    testType: "academic",
    minutes: 8,
    content: {
      passage:
        "Two students, Daniel and Priya, are discussing a survey about online shopping habits. Questions 1, 3, 5 and 6: Write ONE WORD AND/OR A NUMBER for each answer. Questions 2 and 4: Choose the correct letter, A, B or C. This is an original short drill with a synthetic voice, not an official IELTS recording.",
      transcript:
        "Daniel: So, Priya, have you finished going through the survey results? Priya: Most of them. We had a hundred and forty responses in total, which is more than we expected. Daniel: Great. What's the most common thing people buy online? I'd guess clothes. Priya: That's what I assumed too, but clothes actually came second. The top category was books, including e-books. Daniel: Interesting. And how often do people shop online? Priya: The largest group said about once a week. Only a few shop every day. Daniel: What about reasons? I thought low prices would be the main one. Priya: Price was important, but the most frequent answer was convenience. People said they didn't have time to visit shops. Daniel: That makes sense for students with part-time jobs. Did anyone mention problems? Priya: Yes. Late delivery came up, but far more people complained about returns. Sending things back was described as complicated and slow. Daniel: We should highlight that in the report. Now, I'm a bit worried about our sample. Priya: Why? Daniel: Well, we only sent the survey to people in the business school. Priya: True, that's a limitation. We should mention it, and suggest that a future study includes other faculties. Daniel: Agreed. And for the presentation, shall we use pie charts? Priya: I'd prefer bar charts. They're easier to compare when there are lots of categories. Daniel: Fine, bar charts it is. When's the report due again? Priya: Friday the ninth. Let's aim to finish the draft by Monday.",
      questions: [
        {
          question: "Total number of responses: _____",
          answers: ["140", "one hundred and forty", "a hundred and forty"],
          explanation:
            "Priya says 'We had a hundred and forty responses in total'.",
          type: "Note completion",
        },
        {
          question:
            "Which category was the most popular? A clothes B books C electronics",
          answers: ["b"],
          explanation:
            "Daniel guesses clothes, but they 'came second'; 'the top category was books'.",
          type: "Multiple choice",
        },
        {
          question: "The most common reason for shopping online was _____.",
          answers: ["convenience"],
          explanation:
            "Price was important, but 'the most frequent answer was convenience'.",
          type: "Sentence completion",
        },
        {
          question:
            "The problem mentioned by most people was A late delivery B high prices C difficult returns",
          answers: ["c"],
          explanation:
            "Late delivery came up, 'but far more people complained about returns'.",
          type: "Multiple choice",
        },
        {
          question:
            "One limitation is that the survey only went to students in the business _____. A future study should include other faculties.",
          answers: ["school"],
          explanation:
            "Daniel says 'we only sent the survey to people in the business school'.",
          type: "Summary completion",
        },
        {
          question: "Type of chart for the presentation: _____ charts",
          answers: ["bar"],
          explanation:
            "Daniel suggests pie charts, but Priya prefers bar charts and he agrees: 'bar charts it is'.",
          type: "Note completion",
        },
      ],
    },
  },
  {
    key: "l-b6",
    title: "Listening: desert animals and water",
    skill: "listening",
    testType: "academic",
    minutes: 8,
    content: {
      passage:
        "You will hear part of a lecture on how desert animals conserve water. Questions 1 and 5: Choose the correct letter, A, B or C. Questions 2, 3, 4 and 6: Write ONE WORD ONLY for each answer. This is an original short drill with a synthetic voice, not an official IELTS recording.",
      transcript:
        "In today's lecture, we'll look at how desert animals survive with very little water. Many people believe camels store water in their humps. In fact, the hump stores fat, not water. The camel's real advantage is that it can lose up to a quarter of its body weight through dehydration and then recover quickly by drinking. Camels also allow their body temperature to rise during the day, which means they sweat less and so lose less water. Smaller animals use different strategies. The kangaroo rat of North America may never drink at all. It gets water from the seeds it eats, and also from chemical reactions inside its own body. Its kidneys are extremely efficient, producing urine far more concentrated than ours. Behaviour matters too. Many desert mammals are nocturnal: they spend the hot day in underground burrows, where the air is cooler and more humid, and come out at night to feed. Then there are animals that collect water from their environment. The thorny devil, a lizard from Australia, has tiny channels between its scales. Water from damp sand or dew moves along these channels to its mouth. You might expect it to drink from puddles, but in the desert it rarely gets the chance. Finally, a beetle from the Namib Desert has an unusual technique. On foggy mornings it stands on top of sand dunes with its back raised into the wind. Fog droplets form on its shell and roll down towards its mouth. Engineers have studied this beetle to design materials that collect water from the air.",
      questions: [
        {
          question: "A camel's hump is used to store A water B fat C salt",
          answers: ["b"],
          explanation:
            "Many believe it stores water, but 'the hump stores fat, not water'.",
          type: "Multiple choice",
        },
        {
          question:
            "Camels sweat less because they allow their body _____ to rise during the day.",
          answers: ["temperature"],
          explanation:
            "Camels 'allow their body temperature to rise during the day, which means they sweat less'.",
          type: "Sentence completion",
        },
        {
          question: "Kangaroo rat: gets water from the _____ it eats",
          answers: ["seeds"],
          explanation: "'It gets water from the seeds it eats.'",
          type: "Note completion",
        },
        {
          question:
            "Many desert mammals spend the hot day in underground _____.",
          answers: ["burrows"],
          explanation:
            "They 'spend the hot day in underground burrows, where the air is cooler'.",
          type: "Sentence completion",
        },
        {
          question:
            "How does the thorny devil mainly get water? A by drinking from puddles B from the plants it eats C through channels between its scales",
          answers: ["c"],
          explanation:
            "Water 'moves along these channels to its mouth'; puddles are mentioned but it 'rarely gets the chance'.",
          type: "Multiple choice",
        },
        {
          question:
            "On foggy mornings the Namib beetle raises its back into the wind. Droplets form on its _____ and roll down to its mouth.",
          answers: ["shell"],
          explanation:
            "'Fog droplets form on its shell and roll down towards its mouth.'",
          type: "Summary completion",
        },
      ],
    },
  },
];
