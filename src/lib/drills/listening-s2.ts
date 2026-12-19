import type { Exercise } from "../practice";

const NOTE =
  "This is an original practice section with a synthetic voice, not an official IELTS recording.";

export const listeningS2: Exercise[] = [
  {
    key: "l-s2-1",
    title: "Listening: riverside festival preview",
    skill: "listening",
    testType: "academic",
    minutes: 10,
    content: {
      passage: `Questions 1–4: Choose the correct letter, A, B or C. Questions 5–10: Complete the notes. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer. ${NOTE}`,
      transcript:
        "Presenter: Good morning, and welcome back to Valley Radio's weekend guide. Now, if you've walked along the river in Ashford recently, you'll have noticed workers putting up stages and strings of lights. That's because next month the town is holding its very first Riverside Festival, and I've spent the week talking to the organisers, so here's everything you need to know. First of all, why hold a festival at all? When the idea was first suggested, the plan was to raise money to repair the old iron footbridge, and you may have read that in the local paper. However, the council found the money for the bridge in its own budget last spring. So the organisers tell me the main aim now is to get local people using the riverbank again. It's been rather neglected since the boatyard closed, and they hope a busy weekend will show everyone what a lovely space it is. Of course, the small businesses along the water should benefit too. Now, the dates. The festival was originally going to be a single Saturday, but so many performers applied that the organisers decided to extend it. It will now begin on Friday the fourteenth of June and finish on Sunday the sixteenth, so that's three full days of events. Entry to the riverbank itself is completely free. You'll only need to pay for the evening concerts and, naturally, for anything you eat or drink. How should you get there? The organisers are asking people not to drive, because there are very few parking spaces near the river, and the roads around the bridge will be closed. You might think the train would be the obvious choice, but Ashford station is a good twenty-five minutes' walk from the festival site, and that's uphill on the way back. So the best option by far is the free shuttle bus, which leaves the Market Square car park every fifteen minutes during the day and every half hour in the evening. Who is the festival for? Well, everyone, obviously, and there's plenty for families with small children, including face painting and a puppet theatre. But the organisers told me that the group they're most keen to attract is teenagers. They feel young people have been left out of a lot of local events in recent years, which is why there'll be a skateboarding demonstration and a band competition just for under-eighteens. Older residents haven't been forgotten either, with a history walk on Sunday morning. Right, let me run through the highlights. The festival opens on Friday evening with a lantern ceremony, when hundreds of paper lanterns will be floated down the river. That was due to start at eight o'clock, but the organisers realised it simply won't be dark enough in June, so it's been put back to nine fifteen. Do bring a jacket, because it gets chilly by the water. On Saturday afternoon, there's what I think will be the funniest event of the weekend: the homemade boat race. Teams of four have to build their own boats, and the rule is that they must be made entirely from cardboard. No wood, no plastic, although you're allowed to use tape and paint. If you'd like to enter, the fee is twelve pounds per team. I've seen ten pounds mentioned on some posters, but that was the price for last year's trial event, and all the money goes to the river trust anyway. Hungry? There'll be a food market all weekend with around forty stalls. The programme says it'll be in Riverside Park, but that's changed: the stalls will now be inside the old boatyard, which gives them shelter if it rains. Tickets for the evening concerts aren't available online yet, as the website is still being built. For now, you can pick them up from the town library on Bridge Street, which is open six days a week. And finally, the organisers are still looking for volunteers. They tell me they've got enough people for car parking and first aid, but they're very short of helpers for the recycling team, which will be sorting waste from all those food stalls. If you can spare a few hours, call the festival office. That's all from me for now. Here's some music to take us up to the news.",
      questions: [
        {
          question:
            "What is the main aim of the festival now?\nA to raise money to repair a bridge\nB to encourage people to use the riverbank again\nC to celebrate the history of the boatyard",
          answers: ["b"],
          explanation:
            "The bridge money came from the council budget, so the main aim now is to get local people using the riverbank again.",
          type: "Multiple choice",
        },
        {
          question:
            "How long will the festival last?\nA one day\nB two days\nC three days",
          answers: ["c"],
          explanation:
            "It was planned as a single Saturday but now runs from Friday to Sunday, three full days.",
          type: "Multiple choice",
        },
        {
          question:
            "What does the presenter recommend as the best way to reach the festival?\nA by car\nB by train\nC by shuttle bus",
          answers: ["c"],
          explanation:
            "Parking is limited and the station is a long walk, so the best option by far is the free shuttle bus.",
          type: "Multiple choice",
        },
        {
          question:
            "Which group are the organisers most keen to attract?\nA families with young children\nB teenagers\nC older residents",
          answers: ["b"],
          explanation:
            "There is plenty for families, but the group they are most keen to attract is teenagers.",
          type: "Multiple choice",
        },
        {
          question: "Lantern ceremony starts at: _____ p.m. on Friday",
          answers: ["9.15", "9:15", "nine fifteen", "quarter past nine"],
          explanation:
            "It was due at eight o'clock but has been put back to nine fifteen because it won't be dark enough.",
          type: "Note completion",
        },
        {
          question: "Boat race: boats must be made entirely from _____",
          answers: ["cardboard"],
          explanation:
            "The rule is that boats must be made entirely from cardboard, with no wood or plastic.",
          type: "Note completion",
        },
        {
          question: "Boat race entry fee: £_____ per team",
          answers: ["12", "£12", "twelve"],
          explanation:
            "The fee is twelve pounds per team; ten pounds was last year's trial price.",
          type: "Note completion",
        },
        {
          question: "Food market location: the old _____",
          answers: ["boatyard"],
          explanation:
            "The programme says Riverside Park, but the stalls will now be inside the old boatyard.",
          type: "Note completion",
        },
        {
          question: "Concert tickets: collect from the town _____",
          answers: ["library"],
          explanation:
            "Tickets aren't online yet; you can pick them up from the town library on Bridge Street.",
          type: "Note completion",
        },
        {
          question: "Volunteers especially needed for the _____ team",
          answers: ["recycling"],
          explanation:
            "There are enough people for car parking and first aid, but they are very short of helpers for the recycling team.",
          type: "Note completion",
        },
      ],
    },
  },
  {
    key: "l-s2-2",
    title: "Listening: wildlife rescue volunteers",
    skill: "listening",
    testType: "academic",
    minutes: 10,
    content: {
      passage: `Questions 1–3: Choose the correct letter, A, B or C. Questions 4–8: Label the plan. Write the correct letter, A–H, for each answer. The plan of the rescue centre: the main gate is at the bottom (south) of the site, and the duck pond is in the centre. A – the building just inside the gate on the left. B – the building just inside the gate on the right. C – the small building beside the duck pond. D – the long building along the western fence. E – the building in the north-west corner. F – the building in the north-east corner. G – the building halfway up the eastern fence, just past the bench. H – the grassy area just north of the pond. Questions 9–10: Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer. ${NOTE}`,
      transcript:
        "Good morning, everyone, and welcome to Hollow Lane Wildlife Rescue. My name's Priya, and I'm the volunteer coordinator here, so I'll be your main point of contact over the coming months. Before we go out and look around, I want to explain a few things about how we work and what you'll be doing. As you know, we take in injured and orphaned wild animals from across the county, treat them, and, wherever possible, release them back into the wild. Last year we cared for just over three thousand animals, from tiny shrews to a full-grown deer. So, what will you actually be doing? I know many of you are hoping to feed the animals straight away, and you will get to do that, but only once you've completed your training. For your first two weeks, most of your time will be spent cleaning out enclosures. It's not glamorous, I'm afraid, but it's the most important job we have, because dirty cages spread disease. Answering the phones is something our office staff deal with, so you won't need to worry about that. Now, a word about safety. Some rescue centres insist that volunteers wear gloves at all times. We don't, because thick gloves can make you clumsy with small creatures, and you're more likely to hurt them. What we do insist on is that you never pick up or handle an animal unless a member of staff is with you. That rule applies however experienced you are, even if you've kept pets all your life. People often ask when our busiest period is. Most assume it's summer, because that's when the most people are out walking and finding animals. Actually, summer's fairly steady. Our real peak is spring, when we get hundreds of baby birds that have fallen from their nests. Autumn is quieter, although that's when the hedgehogs start arriving. Right, let me tell you about the layout of the site. You should all have a plan in your pack. We're standing at the main gate, at the bottom of the plan. The building on your right as you come in is reception, which is where you'll sign in and out every day. Directly opposite it, so on your left as you come through the gate, is the staff room. That's where you can leave your bags and make a hot drink during breaks. Straight ahead of you is the duck pond, in the middle of the site. The small building right next to the pond is the food preparation room, where all the meals are made up. You'll spend quite a bit of time in there once you start feeding. Now, if you look along the western fence, you'll see a long building. That used to be our hedgehog unit, and it's still marked that way on some older maps, but we've turned it into storage. The hedgehogs have moved to the new building in the far north-east corner, which is much warmer. Our bird hospital is on the eastern side of the site. Walk up the path along the eastern fence, and it's about halfway up, just after the bench. You'll know it by the noise! And finally, the quarantine block. Any new arrival that might be carrying an illness goes there first. It's in the north-west corner, as far from the visitor areas as possible. Volunteers don't go in there at all without permission. The grassy area just north of the pond is where we have our outdoor enclosures, which you'll see shortly. Just a couple of practical things before we head out. Shifts start at eight in the morning, but please arrive by quarter to eight, so you've got time to sign in and get changed. If you're running late, ring reception rather than texting me, as I may not see a message. Also, we'll give you a uniform. In the past volunteers got a T-shirt, but they weren't warm enough in winter, so you'll each be given a green fleece with the centre's logo on it. Please wear it whenever you're on site, so visitors and staff know who you are. You'll need to provide your own boots, though, and waterproof ones are best. Okay, does anyone have any questions before we start the tour? No? Then follow me.",
      questions: [
        {
          question:
            "During their first two weeks, volunteers will mainly\nA clean enclosures.\nB feed the animals.\nC answer the phones.",
          answers: ["a"],
          explanation:
            "Feeding comes only after training; for the first two weeks most time is spent cleaning out enclosures.",
          type: "Multiple choice",
        },
        {
          question:
            "What is the centre's rule about handling animals?\nA Volunteers must wear gloves at all times.\nB Volunteers may only handle animals when staff are present.\nC Only volunteers who have kept pets may handle animals.",
          answers: ["b"],
          explanation:
            "Gloves are not required; the rule is never to handle an animal unless a member of staff is with you.",
          type: "Multiple choice",
        },
        {
          question:
            "When is the centre busiest?\nA spring\nB summer\nC autumn",
          answers: ["a"],
          explanation:
            "Most assume summer, but the real peak is spring, when hundreds of baby birds arrive.",
          type: "Multiple choice",
        },
        {
          question: "Staff room (write a letter A–H)",
          answers: ["a"],
          explanation:
            "Reception is on the right as you come in; directly opposite, on the left, is the staff room.",
          type: "Plan labelling",
        },
        {
          question: "Food preparation room (write a letter A–H)",
          answers: ["c"],
          explanation:
            "The small building right next to the pond is the food preparation room.",
          type: "Plan labelling",
        },
        {
          question: "Hedgehog unit (write a letter A–H)",
          answers: ["f"],
          explanation:
            "The long building on the western fence is now storage; the hedgehogs moved to the building in the far north-east corner.",
          type: "Plan labelling",
        },
        {
          question: "Bird hospital (write a letter A–H)",
          answers: ["g"],
          explanation:
            "It is about halfway up the eastern fence, just after the bench.",
          type: "Plan labelling",
        },
        {
          question: "Quarantine block (write a letter A–H)",
          answers: ["e"],
          explanation:
            "The quarantine block is in the north-west corner, as far from visitors as possible.",
          type: "Plan labelling",
        },
        {
          question: "Volunteers should arrive by _____ a.m.",
          answers: ["7.45", "7:45", "quarter to eight"],
          explanation:
            "Shifts start at eight, but volunteers should arrive by quarter to eight.",
          type: "Note completion",
        },
        {
          question: "Uniform provided: a green _____",
          answers: ["fleece"],
          explanation:
            "T-shirts were not warm enough, so each volunteer is given a green fleece.",
          type: "Note completion",
        },
      ],
    },
  },
  {
    key: "l-s2-3",
    title: "Listening: chocolate factory tour",
    skill: "listening",
    testType: "academic",
    minutes: 10,
    content: {
      passage: `Questions 1–3: Choose the correct letter, A, B or C. Questions 4–7: What can visitors do in each area of the factory? Choose FOUR answers from the list and write the correct letter, A–F, next to each area. A taste samples. B take photographs. C watch through a window. D listen to a recorded commentary. E touch the equipment. F remove their hairnets. Questions 8–10: Complete the sentences. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer. ${NOTE}`,
      transcript:
        "Good afternoon, everyone, and welcome to Marsh and Daughters. My name is Tom Reyes, and I'm the production manager here, so I'll be taking you round the factory today. Before we go through, I'd like to tell you a little about the company and explain how the tour will work. The business was started in 1921 by Edith Marsh. People often assume she was a baker, partly because the first shop on the high street sold bread as well as sweets. In fact, she'd trained as a chemist, and it was her scientific approach to temperature that made her chocolate so smooth. Her daughters joined her later, which is where the name comes from. You may be wondering where our cocoa comes from. For decades we bought almost all our beans from Ghana, and we still buy some there today. Indonesia has also been a supplier in the past. But these days, the majority of our beans come from small farms in Ecuador, where we work directly with the growers. There have been quite a few changes here recently. You may have heard rumours that we were going to open a second factory up north. That plan has been put on hold for now. We also looked at reducing the sugar in our main bars, but our customers didn't like the taste, so we dropped the idea. The really big change this year is our packaging: every wrapper is now made of paper instead of plastic, which means you can recycle it at home. Right, a few rules. You've each been given a hairnet, and you must wear it the whole time you're in the building, I'm afraid. And please don't touch any of the machinery anywhere on the tour, because some of it is extremely hot. We'll visit four areas. First, the roasting room, where the beans are heated to bring out the flavour. Some visitors expect to try a bean there, but raw cocoa is horribly bitter, so we don't offer that. It's also far too noisy for you to hear me, so you'll each be given headphones and you'll listen to a recorded commentary that explains the process. Next is the mixing hall. You won't actually go into the hall itself; you'll stand behind a large viewing window and watch the giant mixers turning the chocolate for up to three days. I have to ask you not to take any photographs in there, because some of our recipes are secret and the ingredients are visible on the screens. After that we come to the moulding line, where the liquid chocolate is poured into shapes and cooled. This is everyone's favourite part, because you'll be able to taste samples straight off the line. If you have any allergies, please tell me before we get there. The last area is the packing area. It's very automated now, with robots that can wrap two hundred bars a minute. This is the only place on the tour where you're allowed to take photographs, so do get your cameras ready. When we've finished, well, there used to be a café at the end of the tour, but we've turned that space into offices. So the tour now finishes at the factory shop, where you can buy anything you've seen made today, including some bars that aren't sold anywhere else. And there's good news on prices. The leaflet you were given says that tour visitors get ten per cent off in the shop, but for this month we've increased that, so you'll get fifteen per cent off everything if you show your ticket at the till. Finally, if you've enjoyed the tour, you might like to come back for one of our workshops, where you can make your own chocolate bar and design the wrapper. They used to be held on Saturday mornings, but they were too popular with large groups, so they now run on Thursday afternoons, and places are limited to twelve. You can book at the shop. Okay, if everyone has their hairnet on, please follow me through the double doors.",
      questions: [
        {
          question:
            "Before starting the company, Edith Marsh worked as\nA a baker.\nB a chemist.\nC a shopkeeper.",
          answers: ["b"],
          explanation:
            "People assume she was a baker, but in fact she had trained as a chemist.",
          type: "Multiple choice",
        },
        {
          question:
            "Where do most of the company's cocoa beans come from now?\nA Ghana\nB Ecuador\nC Indonesia",
          answers: ["b"],
          explanation:
            "They used to buy mostly from Ghana, but these days the majority come from Ecuador.",
          type: "Multiple choice",
        },
        {
          question:
            "What is the biggest change the company has made this year?\nA It has opened a second factory.\nB It has reduced the sugar in its bars.\nC It has changed the material of its wrappers.",
          answers: ["c"],
          explanation:
            "The second factory is on hold and the sugar idea was dropped; the big change is paper wrappers instead of plastic.",
          type: "Multiple choice",
        },
        {
          question: "Roasting room (write a letter A–F)",
          answers: ["d"],
          explanation:
            "It is too noisy to hear the guide, so visitors listen to a recorded commentary through headphones.",
          type: "Matching",
        },
        {
          question: "Mixing hall (write a letter A–F)",
          answers: ["c"],
          explanation:
            "Visitors stand behind a large viewing window; photographs are not allowed there.",
          type: "Matching",
        },
        {
          question: "Moulding line (write a letter A–F)",
          answers: ["a"],
          explanation:
            "At the moulding line visitors can taste samples straight off the line.",
          type: "Matching",
        },
        {
          question: "Packing area (write a letter A–F)",
          answers: ["b"],
          explanation:
            "The packing area is the only place on the tour where photographs are allowed.",
          type: "Matching",
        },
        {
          question: "The tour now ends at the _____.",
          answers: ["factory shop", "shop"],
          explanation:
            "The café has become offices, so the tour now finishes at the factory shop.",
          type: "Sentence completion",
        },
        {
          question:
            "This month, tour visitors get _____ per cent off in the shop.",
          answers: ["15", "fifteen"],
          explanation:
            "The leaflet says ten per cent, but this month it has been increased to fifteen per cent.",
          type: "Sentence completion",
        },
        {
          question:
            "Chocolate-making workshops now take place on _____ afternoons.",
          answers: ["thursday", "thursdays"],
          explanation:
            "Workshops used to be on Saturday mornings but now run on Thursday afternoons.",
          type: "Sentence completion",
        },
      ],
    },
  },
];
