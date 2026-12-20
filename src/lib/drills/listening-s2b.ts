import type { Exercise } from "../practice";

const NOTE =
  "This is an original practice section with a synthetic voice, not an official IELTS recording.";

export const listeningS2b: Exercise[] = [
  {
    key: "l-s2-4",
    title: "Listening: new leisure centre opening",
    skill: "listening",
    testType: "academic",
    minutes: 10,
    content: {
      passage: `Questions 1–4: Choose the correct letter, A, B or C. Questions 5–10: Complete the notes. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer. ${NOTE}`,
      transcript:
        "Presenter: Good afternoon, and you're listening to Kingsmead Community Radio. Now, for the last eighteen months, anyone driving along Station Road will have seen cranes and diggers where the old swimming baths used to be. Well, the wait is nearly over, because the brand-new Kingsmead Leisure Centre opens next month, and I'm going to tell you what you can expect. Let's start with why the old building was knocked down at all. A lot of people believe it was because of the storm three winters ago, which ripped part of the roof off. In fact, the roof was repaired within a few weeks. And although some swimmers complained that the old pool was too small, that wasn't the real problem either. The council's main concern was the cost of heating the place. The old boilers were so inefficient that the building was losing money every single day, so in the end it made more sense to start again. The new centre, by the way, is heated by solar panels and a heat pump, so its energy bills should be about half what they were. Now, the opening ceremony. You may have read that the mayor would be cutting the ribbon, and that was the original plan, but she has a council meeting in London that day. The organisers then hoped to get an Olympic swimmer who grew up in the town, but unfortunately he's competing abroad. So the ceremony will be performed by pupils from Hillside Primary School, who won the competition to name the new pool. It's going to be called the Kingfisher Pool, which I think is rather nice. So what's special about the pool itself? It isn't Olympic size, I'm afraid; it's a standard twenty-five metres. And it's indoors, of course. But it has one feature that no other pool in the county has: the floor can be raised or lowered. That means it can be shallow for toddlers' lessons in the morning and deep enough for diving in the afternoon. Next, membership. There are several types, but the basic membership, which is what most people will choose, covers swimming at any time the pool is open. Fitness classes are not included in the basic package; you pay for those separately, or you can upgrade to the premium membership. And the sauna is only available to premium members. Right, let me give you the key details, so get a pen ready. The centre opens on Saturday the twenty-first of March. On that first day there's a free open day, when every activity in the building is free to try. Some of the posters say that runs until six p.m., but that's a mistake: the free sessions finish at four o'clock, and the centre will close early that day to get ready for normal opening on the Sunday. As for prices, a monthly adult membership will cost thirty-two pounds. Students and over-sixty-fives pay twenty-eight pounds, and children under five swim free. Parking. There's a new car park behind the building with two hundred spaces. The leaflet that came through your door says the first two hours are free, but the council has since agreed to extend that, so parking is now free for the first three hours. After that, it's a pound an hour. One of the most exciting new facilities is the climbing wall, which is nine metres high. Anyone can use it, from the age of eight upwards, but before you climb for the first time you must attend a short safety session with one of the instructors. They take about forty minutes and they're free. Helmets and harnesses are provided, so you don't need any equipment of your own. And finally, there's a café on the first floor overlooking the pool. The manager told me she was determined not to serve the usual vending-machine snacks, so most of the food comes from local farms, and the bread is baked in the café every morning. That's everything for now. If you have any questions, the centre's phone line opens next Monday. Now here's the weather.",
      questions: [
        {
          question:
            "What was the main reason the old swimming baths were replaced?\nA The building was too expensive to heat.\nB The roof had been badly damaged.\nC The pool was too small.",
          answers: ["a"],
          explanation:
            "The roof was repaired within weeks and the size wasn't the real problem; the council's main concern was the cost of heating.",
          type: "Multiple choice",
        },
        {
          question:
            "Who will perform the opening ceremony?\nA the mayor\nB an Olympic swimmer\nC local schoolchildren",
          answers: ["c"],
          explanation:
            "The mayor has a meeting and the swimmer is abroad, so pupils from Hillside Primary School will perform the ceremony.",
          type: "Multiple choice",
        },
        {
          question:
            "What is unusual about the new pool?\nA It is Olympic size.\nB Its depth can be changed.\nC It is outdoors.",
          answers: ["b"],
          explanation:
            "It is a standard 25 metres and indoors, but the floor can be raised or lowered, so it can be shallow or deep.",
          type: "Multiple choice",
        },
        {
          question:
            "What does the basic membership include?\nA fitness classes\nB swimming\nC use of the sauna",
          answers: ["b"],
          explanation:
            "Basic membership covers swimming; fitness classes are paid separately and the sauna is for premium members only.",
          type: "Multiple choice",
        },
        {
          question: "Opening date: Saturday _____ March",
          answers: ["21", "21st", "twenty-first", "twenty first", "the 21st", "the twenty-first"],
          explanation: "The centre opens on Saturday the twenty-first of March.",
          type: "Note completion",
        },
        {
          question: "Free open day: activities free until _____ p.m.",
          answers: ["4", "four", "4.00", "4:00", "four o'clock"],
          explanation:
            "Posters say six p.m., but that's a mistake; the free sessions finish at four o'clock.",
          type: "Note completion",
        },
        {
          question: "Monthly adult membership: £_____",
          answers: ["32", "£32", "thirty-two", "thirty two"],
          explanation:
            "Adults pay thirty-two pounds a month; twenty-eight pounds is the price for students and over-sixty-fives.",
          type: "Note completion",
        },
        {
          question: "Car park: free for the first _____ hours",
          answers: ["3", "three"],
          explanation:
            "The leaflet says two hours, but the council has extended it to three hours.",
          type: "Note completion",
        },
        {
          question: "Climbing wall: first-time climbers must attend a _____ session",
          answers: ["safety", "short safety", "safety session"],
          explanation:
            "Before climbing for the first time you must attend a short safety session with an instructor.",
          type: "Note completion",
        },
        {
          question: "Café: most food comes from local _____",
          answers: ["farms", "farm"],
          explanation: "Most of the food in the café comes from local farms.",
          type: "Note completion",
        },
      ],
    },
  },
  {
    key: "l-s2-5",
    title: "Listening: national park visitor talk",
    skill: "listening",
    testType: "academic",
    minutes: 10,
    content: {
      passage: `Questions 1–3: Choose the correct letter, A, B or C. Questions 4–8: Label the map. Write the correct letter, A–H, for each answer. The map of the park: the visitor centre is at the southern entrance, and the river runs north–south along the eastern side of the park. Loch Morrow lies in the middle. A – the area just west of the visitor centre. B – the southern end of the loch. C – the small island in the loch. D – the western shore of the loch. E – the northern end of the loch. F – the hilltop in the north-east. G – the riverbank just east of the visitor centre. H – the bridge where the forest track crosses the river. Questions 9–10: Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer. ${NOTE}`,
      transcript:
        "Good morning, everybody, and welcome to Glenmorrow National Park. My name's Callum, and I'm one of the rangers here. I'm going to spend about ten minutes telling you a bit about the park and how to get the most out of your visit, and then you're free to explore. First, a little history. The park was created in 1962. Many visitors assume it was set up to stop the logging companies cutting down the old pine forest, and it's true that logging did end around the same time. Others think it was meant to give people from the cities somewhere to spend their weekends. But the real reason was water. Loch Morrow, the lake in the middle of the park, supplies drinking water to the city, and the government wanted to protect it from pollution. That's still why swimming isn't allowed in the loch. There have been some changes this year that you should know about. There was a lot of discussion about introducing an entrance fee, but in the end the park authority decided against it, so the park remains free to enter. Camping is still permitted, too, in the official campsite. The big change is transport: the road up to the loch is now closed to private cars, and instead a shuttle bus runs from here every twenty minutes. It's free, and it's reduced the traffic enormously. A lot of you will be hoping to see red deer. If you read the guidebooks, they'll tell you that early morning is the best time, and that's true in many parks. Here, though, the deer spend the early part of the day deep in the forest. Your best chance is late in the evening, about an hour before sunset, when they come down to graze in the meadows. Midday is pretty hopeless, I'm afraid. Now, if you take out the map in your welcome pack, I'll show you where everything is. We're at the visitor centre, at the southern entrance. The picnic area used to be just to the east of here, on the riverbank, and you'll still see the old sign there. But the bank has been wearing away, so we've moved the picnic tables to the area just west of the visitor centre, which is flat and sheltered. If you'd like to get out on the water, boat hire is at the southern end of the loch, where the shuttle bus stops. Rowing boats only, no engines. You'll notice the small island in the loch. That's where ospreys nest, so there's no access to it at all, but you can watch them from the bird hide, which is on the western shore of the loch, facing the island. Do bring binoculars if you have them. For those of you staying overnight, the campsite is at the northern end of the loch. It's a forty-minute walk from the boat hire, or you can stay on the shuttle bus to the last stop. And for the best view in the park, you need to climb up to the viewpoint. Some older maps show it at the bridge where the forest track crosses the river, but the trees have grown so tall that you can't see anything from there now. The new viewpoint is on the hilltop in the north-east of the park, and on a clear day you can see the sea. Just two more things. If you've brought a dog, you're very welcome, but dogs must be kept on a lead from March until July, when birds are nesting on the ground. That used to finish at the end of June, but the nesting season seems to be getting longer, so we've extended it. And if you'd like to learn more, we run free guided walks every Sunday. They used to start at nine thirty, but they now leave from the visitor centre at half past ten, and they last about two hours. Right, enjoy your day, and do come and find me if you have any questions.",
      questions: [
        {
          question:
            "Why was the national park created?\nA to stop the forest from being cut down\nB to provide a leisure area for city residents\nC to protect a supply of drinking water",
          answers: ["c"],
          explanation:
            "Logging and city visitors are mentioned, but the real reason was to protect the loch, which supplies the city's drinking water.",
          type: "Multiple choice",
        },
        {
          question:
            "What change has been made this year?\nA Cars can no longer drive to the loch.\nB Visitors must pay to enter the park.\nC Camping is no longer allowed.",
          answers: ["a"],
          explanation:
            "The entrance fee was rejected and camping is still permitted; the road to the loch is now closed to private cars.",
          type: "Multiple choice",
        },
        {
          question:
            "When are visitors most likely to see red deer?\nA early in the morning\nB in the evening\nC in the middle of the day",
          answers: ["b"],
          explanation:
            "Guidebooks say early morning, but here the best chance is late in the evening, about an hour before sunset.",
          type: "Multiple choice",
        },
        {
          question: "Picnic area (write a letter A–H)",
          answers: ["a"],
          explanation:
            "It used to be on the riverbank east of the visitor centre, but it has moved to the area just west of the visitor centre.",
          type: "Map labelling",
        },
        {
          question: "Boat hire (write a letter A–H)",
          answers: ["b"],
          explanation: "Boat hire is at the southern end of the loch, where the shuttle bus stops.",
          type: "Map labelling",
        },
        {
          question: "Bird hide (write a letter A–H)",
          answers: ["d"],
          explanation:
            "The island itself has no access; the bird hide is on the western shore of the loch, facing the island.",
          type: "Map labelling",
        },
        {
          question: "Campsite (write a letter A–H)",
          answers: ["e"],
          explanation: "The campsite is at the northern end of the loch.",
          type: "Map labelling",
        },
        {
          question: "Viewpoint (write a letter A–H)",
          answers: ["f"],
          explanation:
            "Older maps show it at the bridge, but the new viewpoint is on the hilltop in the north-east.",
          type: "Map labelling",
        },
        {
          question: "Dogs must be kept on a lead from March until _____",
          answers: ["july"],
          explanation:
            "The rule used to end in June but has been extended until July.",
          type: "Note completion",
        },
        {
          question: "Guided walks leave the visitor centre at _____ a.m. on Sundays",
          answers: ["10.30", "10:30", "half past ten", "ten thirty", "ten-thirty"],
          explanation:
            "They used to start at nine thirty but now leave at half past ten.",
          type: "Note completion",
        },
      ],
    },
  },
  {
    key: "l-s2-6",
    title: "Listening: hospital radio volunteer orientation",
    skill: "listening",
    testType: "academic",
    minutes: 10,
    content: {
      passage: `Questions 1–3: Choose the correct letter, A, B or C. Questions 4–7: Who should volunteers contact about each of the following? Choose FOUR answers from the list and write the correct letter, A–F, next to each matter. A Mark. B Joyce. C Dev. D Sarah. E Leon. F Anita. Questions 8–10: Complete the sentences. Write ONE WORD AND/OR A NUMBER for each answer. ${NOTE}`,
      transcript:
        "Hello, everyone, and thank you all for coming along this evening. My name's Ruth, and I'm the volunteer coordinator here at Radio Wellbrook, the hospital radio station for Wellbrook General. We've been broadcasting to patients for over forty years now, entirely run by volunteers like you, so we're delighted to have six new people joining us. Let me start by telling you a bit about what we do. We broadcast from seven in the morning until midnight, and patients can listen through the headsets beside their beds or on their phones. People sometimes assume the most popular thing we do is local news, because it keeps patients in touch with the outside world, but actually the news bulletins get the fewest listeners. Our quiz on Tuesday nights is very popular, but the programme patients love most is the evening request show, where we play songs they've asked for and read out their messages. It's been the station's most listened-to programme for as long as anyone can remember. So, what will you be doing? I know some of you are keen to get behind the microphone and present a show, and many of you will, eventually. And you'll all learn to operate the studio desk in time. But everyone starts in the same way: going round the wards collecting requests from patients. It's the best way to understand who our listeners are, and honestly, for many patients a friendly chat is just as important as the song. Before you can do that, though, there's one thing you must do. You don't need a uniform; you'll just wear one of our blue lanyards. And your photo ID badge will be printed on your first shift, so don't worry about that now. But nobody is allowed onto a ward until they've completed the hospital's online infection control course. It takes about an hour, and you'll get the link by email tomorrow. Now, let me tell you who's who, because you'll need to know who to go to for different things. Sarah is the chair of the station's committee, but she's mostly involved in dealing with the hospital management, so you probably won't see her much. If you need to change a shift, you used to speak to Joyce, and some of the older notices still say that. But Joyce has moved over to running our fundraising, so it's Leon who looks after the rota now. If anything goes wrong with the equipment, whether it's a microphone that's not working or the computer freezing in the middle of a show, contact Dev, our technical manager. He's very patient, so don't be afraid to ask him. Anita is in charge of the music library. We've got about twenty thousand songs, and if a patient asks for something we don't have, let Anita know and she'll try to get hold of it. And Mark organises all our training courses, so when you feel ready to learn presenting or studio work, he's the one to talk to. Just a few practical points before we finish. The studio is easy to find. It used to be in the basement, and the hospital signs haven't all been changed yet, but two years ago we moved up to the ground floor, right next to the main entrance. Parking at the hospital is expensive, I'm afraid. Staff can park free after five, but for volunteers the free period starts after six p.m., so if you're doing an evening shift that's very useful. And finally, shifts. They used to be two hours long, but people felt they spent half the time just getting settled, so shifts now last three hours, including a short break. Right, I'll hand out your welcome packs and then we'll go and see the studio.",
      questions: [
        {
          question:
            "Which programme is most popular with patients?\nA the request show\nB the quiz\nC the local news",
          answers: ["a"],
          explanation:
            "The news gets the fewest listeners and the quiz is very popular, but patients love the evening request show most.",
          type: "Multiple choice",
        },
        {
          question:
            "What do all new volunteers do first?\nA present a show\nB operate the studio desk\nC collect requests on the wards",
          answers: ["c"],
          explanation:
            "Presenting and desk work come later; everyone starts by going round the wards collecting requests.",
          type: "Multiple choice",
        },
        {
          question:
            "What must volunteers do before visiting a ward?\nA get a uniform\nB complete an online course\nC collect their ID badge",
          answers: ["b"],
          explanation:
            "No uniform is needed and the badge is printed on the first shift, but nobody goes onto a ward until they've completed the infection control course.",
          type: "Multiple choice",
        },
        {
          question: "changing a shift (write a letter A–F)",
          answers: ["e"],
          explanation:
            "Joyce used to handle this but now runs fundraising; Leon looks after the rota now.",
          type: "Matching",
        },
        {
          question: "problems with studio equipment (write a letter A–F)",
          answers: ["c"],
          explanation: "If anything goes wrong with the equipment, contact Dev, the technical manager.",
          type: "Matching",
        },
        {
          question: "songs the station does not have (write a letter A–F)",
          answers: ["f"],
          explanation:
            "Anita is in charge of the music library and will try to get songs the station doesn't have.",
          type: "Matching",
        },
        {
          question: "training courses (write a letter A–F)",
          answers: ["a"],
          explanation: "Mark organises all the training courses.",
          type: "Matching",
        },
        {
          question: "The studio is now on the _____ floor.",
          answers: ["ground"],
          explanation:
            "It used to be in the basement but moved to the ground floor, next to the main entrance.",
          type: "Sentence completion",
        },
        {
          question: "Volunteers can park free after _____ p.m.",
          answers: ["6", "six", "6.00", "6:00"],
          explanation:
            "Staff park free after five, but for volunteers the free period starts after six p.m.",
          type: "Sentence completion",
        },
        {
          question: "Each shift now lasts _____ hours.",
          answers: ["3", "three"],
          explanation:
            "Shifts used to be two hours long but now last three hours, including a short break.",
          type: "Sentence completion",
        },
      ],
    },
  },
];
