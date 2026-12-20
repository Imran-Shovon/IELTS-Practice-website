import type { Exercise } from "../practice";

export const listeningS4b: Exercise[] = [
  {
    key: "l-s4-4",
    title: "Listening: urban heat islands",
    skill: "listening",
    testType: "academic",
    minutes: 10,
    content: {
      passage:
        "Questions 1–10: Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.\n\nUrban heat islands\n\nThe basic effect\n• The temperature difference between city and countryside is greatest at (1) _____\n\nCauses\n• Dark surfaces, especially (2) _____, absorb heat during the day\n• Tall buildings create street (3) _____ that trap heat\n• Waste heat comes from air conditioners and (4) _____\n\nConsequences\n• Heatwaves are most dangerous for (5) _____ people living alone\n• Electricity demand rises by about (6) _____ per cent for every extra degree\n\nSolutions\n• Cool roofs are painted to reflect (7) _____\n• Trees cool the air through shade and by releasing (8) _____\n• A large park can cool streets up to (9) _____ metres away\n• Medellín planted green corridors along roads and (10) _____\n\nThis is an original practice section with a synthetic voice, not an official IELTS recording.",
      transcript:
        "Good morning, everyone. In this week's lecture on urban geography, I'm going to talk about a phenomenon that affects nearly every large city on the planet: the urban heat island. I'll explain what it is, why it happens, what its consequences are, and finally what cities are doing about it.\nLet's start with a definition. An urban heat island is simply an urban area that is significantly warmer than the rural land around it. The difference can be surprisingly large, sometimes as much as seven or eight degrees Celsius. Now, you might expect the gap to be biggest in the middle of a hot afternoon, when the sun is strongest. Actually, that's not the case. During the afternoon, both the city and the countryside heat up. The real difference appears at night. Fields and forests cool down quickly after sunset, but the city keeps releasing the heat it has stored all day, so urban temperatures stay high until the early morning.\nSo why does the city store so much heat? There are three main causes. The first is the materials we build with. Natural ground, covered with plants and soil, reflects a fair amount of sunlight and stays relatively cool. Cities, by contrast, are covered in dark, hard surfaces. Concrete plays a part, but the worst offender is asphalt, the black material used on most roads and car parks. On a summer day, asphalt can reach temperatures of over sixty degrees, and it releases that heat slowly through the evening.\nThe second cause is the shape of the city itself. Where tall buildings line narrow streets, they form what geographers call street canyons. Sunlight bounces from one wall to another instead of escaping back into the sky, and the buildings also block the wind that would otherwise carry warm air away.\nThe third cause is waste heat, the heat produced directly by human activity. Air conditioners are an obvious example, because they pump heat from inside buildings out into the street. Some people assume factories are the other major source, but in most modern cities, industry has moved to the outskirts. In city centres, the bigger contributor is traffic. Every engine running in a traffic jam is releasing heat into the surrounding air.\nLet's move on to the consequences. The most serious concern is health. During heatwaves, death rates in cities rise sharply, and the evidence shows that the people at greatest risk are not, as is often assumed, young children, but elderly people living alone. Their bodies are less able to regulate temperature, and because they live by themselves, nobody notices when they become unwell. This is why some cities now run telephone services to check on older residents during hot weather.\nThere's also an economic consequence. Higher temperatures mean more air conditioning, and studies suggest that electricity demand rises by roughly two per cent for every one-degree increase in temperature. Of course, more air conditioning produces more waste heat, which makes the city even warmer, so there's a vicious circle here.\nSo, what can be done? The final part of today's lecture looks at solutions. One of the cheapest is the cool roof. This simply means painting a roof white or covering it with a light-coloured material, so that it reflects sunlight rather than absorbing it. A cool roof can reduce the temperature of the top floor of a building by several degrees, and it costs very little.\nThe second approach is greenery, and trees in particular. Trees cool cities in two ways. The first is obvious: they provide shade. The second is less visible. Through their leaves, trees release moisture into the air, and as that moisture evaporates, it takes heat with it, rather like sweat cooling your skin. Grass does this too, but far less effectively than a mature tree.\nParks are also valuable, and their effect extends beyond their own boundaries. Research in several European cities has found that a large park can lower temperatures in surrounding streets up to three hundred metres away, especially on still nights.\nFinally, let me give you one well-known example. The Colombian city of Medellín launched a project called Green Corridors. Rather than creating a single large park, the city planted trees and gardens in long strips along roads and streams, linking green spaces together. Within a few years, temperatures along these corridors had fallen by around two degrees, and the project won an international award.\nTo sum up, then, the heat island is a problem we have built ourselves, but it's also one we can design our way out of. Next week, we'll look at how cities manage flooding.",
      questions: [
        {
          question:
            "The temperature difference between city and countryside is greatest at (1) _____",
          answers: ["night", "nighttime", "night-time"],
          explanation:
            "The afternoon is suggested but rejected: 'The real difference appears at night.'",
          type: "Note completion",
        },
        {
          question: "Dark surfaces, especially (2) _____, absorb heat during the day",
          answers: ["asphalt"],
          explanation:
            "Concrete 'plays a part, but the worst offender is asphalt'.",
          type: "Note completion",
        },
        {
          question: "Tall buildings create street (3) _____ that trap heat",
          answers: ["canyons", "canyon"],
          explanation:
            "Tall buildings on narrow streets 'form what geographers call street canyons'.",
          type: "Note completion",
        },
        {
          question: "Waste heat comes from air conditioners and (4) _____",
          answers: ["traffic"],
          explanation:
            "Factories are a common assumption, but 'in city centres, the bigger contributor is traffic'.",
          type: "Note completion",
        },
        {
          question: "Heatwaves are most dangerous for (5) _____ people living alone",
          answers: ["elderly", "older"],
          explanation:
            "Not young children, but 'elderly people living alone' are at greatest risk.",
          type: "Note completion",
        },
        {
          question:
            "Electricity demand rises by about (6) _____ per cent for every extra degree",
          answers: ["two", "2"],
          explanation:
            "Demand 'rises by roughly two per cent for every one-degree increase'.",
          type: "Note completion",
        },
        {
          question: "Cool roofs are painted to reflect (7) _____",
          answers: ["sunlight", "sun", "light"],
          explanation:
            "A cool roof is painted white 'so that it reflects sunlight rather than absorbing it'.",
          type: "Note completion",
        },
        {
          question: "Trees cool the air through shade and by releasing (8) _____",
          answers: ["moisture"],
          explanation:
            "'Through their leaves, trees release moisture into the air', which takes heat as it evaporates.",
          type: "Note completion",
        },
        {
          question: "A large park can cool streets up to (9) _____ metres away",
          answers: ["300", "three hundred", "three-hundred"],
          explanation:
            "A large park 'can lower temperatures in surrounding streets up to three hundred metres away'.",
          type: "Note completion",
        },
        {
          question: "Medellín planted green corridors along roads and (10) _____",
          answers: ["streams", "stream"],
          explanation:
            "The city planted trees 'in long strips along roads and streams'.",
          type: "Note completion",
        },
      ],
    },
  },
  {
    key: "l-s4-5",
    title: "Listening: ancient water storage",
    skill: "listening",
    testType: "academic",
    minutes: 10,
    content: {
      passage:
        "Questions 1–10: Complete the notes below. Write NO MORE THAN TWO WORDS for each answer.\n\nAncient water storage systems\n\nStepwells\n• Found mainly in the western part of (1) _____\n• Steps let people reach the water as its (2) _____ dropped in the dry season\n• Also served as (3) _____ centres, especially for women\n• Many were closed by British officials because of worries about (4) _____\n\nThe Basilica Cistern, Istanbul\n• Roof supported by 336 (5) _____\n• Water brought from forests by (6) _____\n\nPetra and the Nabataeans\n• Collected water from sudden (7) _____ in winter\n• Channels were cut directly into the (8) _____\n• Water carried to the city through pipes made of (9) _____\n\nModern relevance\n• Lessons for regions affected by (10) _____\n\nThis is an original practice section with a synthetic voice, not an official IELTS recording.",
      transcript:
        "Good afternoon. Today's lecture in our history of engineering series turns to a problem that every civilisation has had to solve: how to store water. We tend to think of water supply in terms of modern reservoirs and treatment plants, but some ancient systems were remarkably sophisticated. I'm going to focus on three examples: the stepwells of India, the great cistern of Istanbul, and the water system of Petra in Jordan.\nLet's begin with stepwells. These are deep wells or ponds with long flights of stone steps leading down to the water. They're found across South Asia, but the great majority were built in the western part of India, in what is now Gujarat and Rajasthan, where the climate is dry for much of the year. The monsoon rains arrive for only a few months, and the challenge was to make that water last.\nWhy the steps? Well, in the wet season, the water would be close to the surface. But as the dry season went on, its level dropped, sometimes by many metres. The steps meant that people could always walk down to wherever the water happened to be, without needing ropes or buckets.\nStepwells weren't only practical, though. Many were beautifully decorated with carved columns and sculptures, and some were several storeys deep. Because the lower levels stayed cool even in extreme heat, they also served as social centres. Women in particular, who usually collected the water, would meet there to rest and talk. Some historians describe them as the community halls of their time.\nSo why did so many fall out of use? You might assume they simply dried up, and some did. But the bigger factor was a policy decision. In the nineteenth century, British colonial officials were worried about hygiene, because they believed the open water spread disease. They closed many stepwells and replaced them with piped water and taps. Unfortunately, the stepwells were then neglected and filled with rubbish, and today only a fraction survive in good condition.\nLet's move now to Istanbul, the city that was once Constantinople. Underneath the old city is the Basilica Cistern, built in the sixth century under the emperor Justinian. It's an enormous underground room, about one hundred and forty metres long, which could hold around eighty thousand cubic metres of water. When visitors walk in, they often expect to see arches holding up the ceiling. In fact, the roof is supported by three hundred and thirty-six columns, arranged in twelve rows, many of them recycled from older buildings.\nWhere did the water come from? Not from the sea, obviously, and not mainly from rain. It was brought from forests about twenty kilometres north of the city, carried by a network of aqueducts. The cistern then acted as a reserve, which was vital in a city that might be under siege.\nOur third example is perhaps the most ingenious. Petra, in southern Jordan, was the capital of the Nabataean people around two thousand years ago. It sits in a desert where rain is rare. But when rain did fall, usually in winter, it came all at once and ran off the bare rock in sudden floods. Rather than seeing these floods as a danger, the Nabataeans treated them as a resource. They built dams to slow the water and direct it into storage tanks.\nThe most impressive feature is the system of channels. These weren't built from separate stones; they were cut directly into the sandstone of the cliffs, following the natural slope so that gravity did the work. For the final stage, carrying water into the city centre, the engineers used pipes. Some people imagine these were made of lead, like Roman pipes, but in fact they were made of clay, in short sections fitted together and sealed. Thanks to this system, a city of perhaps twenty thousand people thrived in the desert.\nSo, why should modern engineers care about any of this? The answer is that these systems stored water locally, used little or no energy, and worked with the natural landscape. Today, regions affected by drought, from India itself to parts of Africa and the American south-west, are looking again at these ideas. In fact, several Indian cities have now restored their stepwells to collect rainwater once more.\nThat's all for today. Next week, we'll look at how ancient cities dealt with waste.",
      questions: [
        {
          question: "Found mainly in the western part of (1) _____",
          answers: ["india"],
          explanation:
            "Stepwells are found across South Asia, but 'the great majority were built in the western part of India'.",
          type: "Note completion",
        },
        {
          question: "Steps let people reach the water as its (2) _____ dropped in the dry season",
          answers: ["level", "water level"],
          explanation:
            "'As the dry season went on, its level dropped, sometimes by many metres.'",
          type: "Note completion",
        },
        {
          question: "Also served as (3) _____ centres, especially for women",
          answers: ["social"],
          explanation:
            "Because the lower levels stayed cool, 'they also served as social centres'.",
          type: "Note completion",
        },
        {
          question: "Many were closed by British officials because of worries about (4) _____",
          answers: ["hygiene", "disease"],
          explanation:
            "Drying up is suggested, but the bigger factor was that officials 'were worried about hygiene'.",
          type: "Note completion",
        },
        {
          question: "Roof supported by 336 (5) _____",
          answers: ["columns", "column"],
          explanation:
            "Visitors expect arches, but 'the roof is supported by three hundred and thirty-six columns'.",
          type: "Note completion",
        },
        {
          question: "Water brought from forests by (6) _____",
          answers: ["aqueducts", "aqueduct"],
          explanation:
            "Water from forests north of the city was 'carried by a network of aqueducts'.",
          type: "Note completion",
        },
        {
          question: "Collected water from sudden (7) _____ in winter",
          answers: ["floods", "flood", "sudden floods"],
          explanation:
            "Rain 'ran off the bare rock in sudden floods', which the Nabataeans treated as a resource.",
          type: "Note completion",
        },
        {
          question: "Channels were cut directly into the (8) _____",
          answers: ["sandstone", "cliffs", "rock"],
          explanation:
            "Channels 'were cut directly into the sandstone of the cliffs'.",
          type: "Note completion",
        },
        {
          question: "Water carried to the city through pipes made of (9) _____",
          answers: ["clay"],
          explanation:
            "Some imagine lead, 'but in fact they were made of clay'.",
          type: "Note completion",
        },
        {
          question: "Lessons for regions affected by (10) _____",
          answers: ["drought", "droughts"],
          explanation:
            "'Regions affected by drought… are looking again at these ideas.'",
          type: "Note completion",
        },
      ],
    },
  },
  {
    key: "l-s4-6",
    title: "Listening: the economics of free apps",
    skill: "listening",
    testType: "academic",
    minutes: 10,
    content: {
      passage:
        "Questions 1–10: Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.\n\nThe economics of free apps\n\nBackground\n• More than (1) _____ per cent of app downloads are free\n\nThe freemium model\n• Basic version is free; users pay for extra (2) _____\n• Usually fewer than (3) _____ per cent of users ever pay\n• The small group of very high spenders are known as (4) _____\n\nAdvertising\n• Advertisers usually pay per thousand (5) _____\n• Economists argue that users really pay with their (6) _____\n\nGrowth\n• Network effects: an app becomes more valuable as more (7) _____ join\n\nThe zero-price effect\n• Demand falls sharply when the price rises from nothing to one (8) _____\n\nRecent changes\n• European rules require user (9) _____ before personal data is collected\n• Growing alternative model: (10) _____\n\nThis is an original practice section with a synthetic voice, not an official IELTS recording.",
      transcript:
        "Good morning. In today's lecture for our module on digital economics, I want to answer a question that sounds simple but turns out to be quite complicated: how do free apps make money? After all, building and running an app can cost millions. I'll look at the main business models, then at some of the psychology behind them, and finally at how the market is changing.\nFirst, some background. When smartphones first appeared, many people expected apps to be sold like software, at a fixed price. And in the early years, paid apps were common. But today, more than ninety per cent of app downloads are free. So if users aren't paying at the door, where does the money come from?\nThe most widespread answer is the freemium model, a combination of the words free and premium. The idea is that the basic version of the app costs nothing, but users can pay for extra features: more storage, for example, or advanced editing tools, or the removal of limits on use. Games work in a similar way, selling extra lives or special items.\nWhat surprises most people is how few users actually pay. You might guess that perhaps a quarter of users eventually spend something. In reality, in most freemium apps, fewer than five per cent of users ever pay anything at all. So the business depends on attracting enormous numbers of people, knowing that only a tiny proportion will convert. And within that paying group, the money is distributed very unevenly. A small number of users spend very large amounts, sometimes thousands of dollars a year on a single game. The industry calls these people whales, borrowing a term from casinos, and in some games they provide over half of all revenue.\nThe second model is advertising. Here, the user never pays; the advertiser does. Advertisers occasionally pay when someone clicks on an advert, but more commonly they pay per thousand views, meaning every time an advert appears on a screen. This means an advertising-funded app needs users to open it frequently and stay for a long time.\nThere's a well-known saying that if you're not paying for the product, you are the product. People often interpret this to mean that users pay with their data, and data certainly matters, because it allows adverts to be targeted. But many economists argue that the real currency is something else: attention. Your time and focus are limited, and apps compete for them in exactly the way that shops compete for your money. That's why so many apps are designed around notifications and endless scrolling.\nThis brings me to a third factor, which explains why free apps can grow so fast: network effects. A messaging app with only ten users is almost useless. But an app becomes more valuable as more users join, because each new person makes it more worthwhile for everyone else. Charging even a small price would slow down this growth, so companies give the app away to reach a critical size first and worry about profit later.\nNow let's look at the psychology. Behavioural economists have identified what they call the zero-price effect. In experiments, people's demand for a product falls far more sharply than standard theory predicts when the price rises from nothing to just one cent. In other words, free isn't simply a low price; it's psychologically different. People feel there's no risk, so they download without thinking. That's why even very successful apps hesitate to charge for the initial download.\nFinally, how is the market changing? Two developments stand out. The first is regulation. In Europe, data protection rules now require companies to obtain user consent before they collect personal data, and they must explain clearly what it will be used for. This has made targeted advertising more difficult and less profitable. The second development is a shift in business models. Rather than one-off purchases, more and more apps are moving to subscriptions, where users pay a small amount every month. Developers like this because it provides a steady, predictable income, although some users complain of what's been called subscription fatigue.\nSo, to summarise, free apps are not really free. Users pay with their attention, a minority pay with their money, and the whole system depends on scale. Next week, we'll examine the economics of streaming services.",
      questions: [
        {
          question: "More than (1) _____ per cent of app downloads are free",
          answers: ["90", "ninety"],
          explanation:
            "'Today, more than ninety per cent of app downloads are free.'",
          type: "Note completion",
        },
        {
          question: "Basic version is free; users pay for extra (2) _____",
          answers: ["features", "feature"],
          explanation:
            "The basic version costs nothing, 'but users can pay for extra features'.",
          type: "Note completion",
        },
        {
          question: "Usually fewer than (3) _____ per cent of users ever pay",
          answers: ["5", "five"],
          explanation:
            "A quarter is a guess the lecturer rejects: 'fewer than five per cent of users ever pay anything'.",
          type: "Note completion",
        },
        {
          question: "The small group of very high spenders are known as (4) _____",
          answers: ["whales", "whale"],
          explanation:
            "'The industry calls these people whales, borrowing a term from casinos.'",
          type: "Note completion",
        },
        {
          question: "Advertisers usually pay per thousand (5) _____",
          answers: ["views", "view"],
          explanation:
            "Clicks are occasional; 'more commonly they pay per thousand views'.",
          type: "Note completion",
        },
        {
          question: "Economists argue that users really pay with their (6) _____",
          answers: ["attention"],
          explanation:
            "Data is the popular interpretation, but 'the real currency is something else: attention'.",
          type: "Note completion",
        },
        {
          question: "Network effects: an app becomes more valuable as more (7) _____ join",
          answers: ["users", "user", "people"],
          explanation:
            "'An app becomes more valuable as more users join.'",
          type: "Note completion",
        },
        {
          question: "Demand falls sharply when the price rises from nothing to one (8) _____",
          answers: ["cent", "cents"],
          explanation:
            "Demand falls sharply 'when the price rises from nothing to just one cent'.",
          type: "Note completion",
        },
        {
          question: "European rules require user (9) _____ before personal data is collected",
          answers: ["consent"],
          explanation:
            "Companies must 'obtain user consent before they collect personal data'.",
          type: "Note completion",
        },
        {
          question: "Growing alternative model: (10) _____",
          answers: ["subscriptions", "subscription"],
          explanation:
            "'More and more apps are moving to subscriptions', paid monthly.",
          type: "Note completion",
        },
      ],
    },
  },
];
