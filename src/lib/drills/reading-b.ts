import type { Exercise } from "../practice";

export const readingB: Exercise[] = [
  {
    key: "r-b1",
    title: "Reading: public libraries",
    skill: "reading",
    testType: "academic",
    minutes: 11,
    content: {
      passage: [
        "The public library: a brief history",
        "A. Collections of written material are almost as old as writing itself, but for most of history they were private. Temple archives in Mesopotamia, the great library at Alexandria and the monastic collections of medieval Europe were open only to scholars, priests or the wealthy. The idea that books should be freely available to anyone who wished to read them is, by comparison, remarkably recent. Historians generally date the modern public library to the middle of the nineteenth century, although a handful of town libraries in Europe had admitted ordinary citizens earlier.",
        "B. In Britain, the Public Libraries Act of 1850 allowed town councils to raise a small local tax to fund free libraries. Take-up was slow at first: the Act required local ratepayers to approve the tax, and many voted against it, fearing the cost. By 1880, fewer than one hundred towns had established a library. Supporters argued that libraries would reduce drunkenness and crime by offering working people a respectable alternative to the public house, a claim that was widely repeated but rarely tested.",
        "C. The greatest expansion came through private generosity. Between 1883 and 1929, the Scottish-American industrialist Andrew Carnegie funded more than 2,500 library buildings across the English-speaking world. Carnegie did not simply hand over money. Towns had to provide the land and promise to spend a tenth of his grant every year on books and staff. Some communities refused his offer, regarding it as charity from a man whose fortune had been built on poorly paid labour. Nevertheless, the 'Carnegie library', with its grand staircase and classical columns, became a familiar feature of many towns.",
        "D. Early public libraries were not as open as their name suggests. Many operated 'closed stacks', in which readers had to request a book from a librarian rather than browse the shelves themselves. Open access, in which readers could select books directly, spread only gradually after the 1890s, and some librarians resisted it on the grounds that books would be stolen or misplaced. Children were also frequently excluded until dedicated children's rooms became common in the early twentieth century.",
        "E. Today, libraries face a different challenge. As more information moves online, visits to library buildings in several countries have fallen. Yet it would be premature to conclude that libraries are becoming obsolete. Many have redefined themselves as community spaces, offering internet access, job-search support and language classes. In my view, this shift is less a departure from the original purpose of public libraries than a return to it: they were always intended to give people without private resources access to knowledge.",
      ].join("\n\n"),
      questions: [
        {
          question:
            "The writer believes that the present-day role of libraries is consistent with what they were first set up to do. Write YES, NO or NOT GIVEN.",
          answers: ["yes"],
          explanation:
            "Paragraph E calls the shift 'less a departure from the original purpose ... than a return to it'.",
          type: "Yes / No / Not Given",
        },
        {
          question:
            "The writer suggests that falling visitor numbers show libraries will soon no longer be needed. Write YES, NO or NOT GIVEN.",
          answers: ["no"],
          explanation:
            "Paragraph E says it 'would be premature to conclude that libraries are becoming obsolete', which contradicts the statement.",
          type: "Yes / No / Not Given",
        },
        {
          question:
            "The 1850 Act obliged every town council to open a free library. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["false"],
          explanation:
            "Paragraph B says the Act 'allowed' councils to raise a tax, and ratepayers could vote against it, so it was not compulsory.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Carnegie personally selected the architects for the libraries he paid for. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["not given"],
          explanation:
            "Paragraph C describes the conditions of his grants and the buildings' style, but says nothing about who chose the architects.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Which paragraph mentions resistance to a change in the way readers obtained books? Write A, B, C, D or E.",
          answers: ["d"],
          explanation:
            "Paragraph D says some librarians resisted open access because they feared books would be stolen or misplaced.",
          type: "Matching information",
        },
        {
          question:
            "What condition did Carnegie attach to his grants? A. The library had to be named after him. B. The town had to supply the site and pay yearly running costs. C. The building had to have classical columns. D. The library had to include a children's room. Write A, B, C or D.",
          answers: ["b"],
          explanation:
            "Paragraph C says towns had to provide the land and spend a tenth of the grant every year on books and staff.",
          type: "Multiple choice",
        },
        {
          question:
            "Complete using ONE WORD ONLY: Under the closed-stack system, readers were not able to _____ the shelves for themselves.",
          answers: ["browse"],
          explanation:
            "Paragraph D says readers had to request a book 'rather than browse the shelves themselves'.",
          type: "Sentence completion",
        },
      ],
    },
  },
  {
    key: "r-b2",
    title: "Reading: microplastics",
    skill: "reading",
    testType: "academic",
    minutes: 11,
    content: {
      passage: [
        "Microplastics in the food chain",
        "A. Microplastics are fragments of plastic smaller than five millimetres. Some are manufactured at this size, such as the tiny beads once added to cosmetics, but most are produced when larger items, including bottles, fishing nets and synthetic clothing, break down through exposure to sunlight, waves and friction. Washing a single load of synthetic laundry is estimated to release hundreds of thousands of fibres, many of which pass through wastewater treatment plants and enter rivers.",
        "B. Once in the environment, microplastics are eaten by organisms at the base of the food web. Laboratory experiments have shown that zooplankton, tiny animals that drift in the ocean, readily consume particles of a similar size to their natural food. Filter feeders such as mussels and oysters are particularly exposed because they process large volumes of water. Since these shellfish are usually eaten whole, including the digestive system, they represent a direct route by which particles reach human diets.",
        "C. Whether microplastics accumulate as they move up the food chain is less clear. With some pollutants, such as mercury, concentrations increase at each level, so that large predatory fish contain far more than the small fish they eat. For microplastics, the evidence is mixed. Many particles appear to pass through the gut and are excreted within days, and studies of fish have generally found them in the stomach rather than in the muscle that people eat. However, the smallest fragments, known as nanoplastics, may be able to cross the gut wall, and current methods struggle to detect them reliably.",
        "D. Humans are also exposed through sources unrelated to seafood. Particles have been found in table salt, bottled water, honey and even the air inside homes, where fibres from carpets and clothing settle on food. One analysis suggested that a meal eaten at home may collect more plastic fibres from household dust than are contained in a typical portion of mussels.",
        "E. What this means for health remains uncertain. Microplastics can carry chemical additives and absorb other pollutants, and some laboratory studies have linked high doses to inflammation in animal cells. Yet the doses used are often far higher than people are likely to encounter. It seems to me that public concern has, in some respects, run ahead of the science; nonetheless, the absence of firm evidence of harm should not be mistaken for evidence of safety, and reducing plastic waste is justified on other grounds.",
      ].join("\n\n"),
      questions: [
        {
          question:
            "The majority of microplastics are deliberately made at their small size. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["false"],
          explanation:
            "Paragraph A says only some are manufactured at this size and most come from larger items breaking down.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Some wastewater treatment plants have been fitted with filters designed to capture clothing fibres. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["not given"],
          explanation:
            "Paragraph A says fibres pass through treatment plants but says nothing about special filters being installed.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Which paragraph compares microplastics with a different kind of pollutant? Write A, B, C, D or E.",
          answers: ["c"],
          explanation:
            "Paragraph C contrasts microplastics with mercury, which builds up at each level of the food chain.",
          type: "Matching information",
        },
        {
          question:
            "Why are mussels and oysters a particular concern? A. They live close to wastewater outlets. B. They prefer plastic particles to natural food. C. They filter large amounts of water and are eaten whole. D. They contain more mercury than predatory fish. Write A, B, C or D.",
          answers: ["c"],
          explanation:
            "Paragraph B says they process large volumes of water and are usually eaten whole, including the digestive system.",
          type: "Multiple choice",
        },
        {
          question:
            "The writer believes that public anxiety about microplastics has partly gone beyond what the evidence supports. Write YES, NO or NOT GIVEN.",
          answers: ["yes"],
          explanation:
            "Paragraph E states that public concern 'has, in some respects, run ahead of the science'.",
          type: "Yes / No / Not Given",
        },
        {
          question:
            "The writer thinks efforts to reduce plastic waste should wait until harm to health has been proven. Write YES, NO or NOT GIVEN.",
          answers: ["no"],
          explanation:
            "Paragraph E says reducing plastic waste 'is justified on other grounds', so the writer does not want to wait for proof of harm.",
          type: "Yes / No / Not Given",
        },
        {
          question:
            "Complete using ONE WORD ONLY: Research on fish has mostly found microplastics in the _____ rather than in the part that people eat.",
          answers: ["stomach", "stomachs"],
          explanation:
            "Paragraph C says studies found them 'in the stomach rather than in the muscle that people eat'.",
          type: "Sentence completion",
        },
      ],
    },
  },
  {
    key: "r-b3",
    title: "Reading: sleep and memory",
    skill: "reading",
    testType: "academic",
    minutes: 11,
    content: {
      passage: [
        "Sleep and memory",
        "A. For much of the twentieth century, sleep was regarded as a passive state in which the brain simply rested. That view has been largely abandoned. Recordings of brain activity show that sleep consists of distinct stages that repeat in cycles of roughly ninety minutes, and there is growing evidence that several of these stages play an active role in strengthening memories formed during the day, a process known as consolidation.",
        "B. An early clue came from a 1924 study in which two volunteers learned lists of nonsense syllables and were tested after either sleeping or staying awake. They remembered more after sleep. The researchers concluded that sleep merely protected memories from interference by new experiences. More recent work suggests a more active role. During deep, slow-wave sleep, the hippocampus, a region involved in forming new memories, appears to 'replay' patterns of activity recorded during learning. In studies with rats, cells that fired as the animals ran through a maze fired again in the same order during subsequent sleep.",
        "C. Different types of memory may depend on different stages. Slow-wave sleep seems particularly important for facts and events, whereas rapid eye movement (REM) sleep, when most vivid dreaming occurs, has been associated with emotional memories and with some motor skills. The division is not absolute, however, and some researchers argue that it is the sequence of stages across the night, rather than any single stage, that matters most.",
        "D. The practical implications are considerable. In one experiment, students who were deprived of sleep the night before learning new material recorded scores about 40 per cent lower than those who had slept normally, suggesting that sleep prepares the brain to take in information as well as to keep it. Short daytime naps also appear to help, provided they include some slow-wave sleep. Researchers have even attempted to strengthen specific memories by playing sounds linked to learning during sleep, although results have been inconsistent.",
        "E. Students preparing for examinations frequently sacrifice sleep in order to study for longer. On the evidence available, this is a poor trade. A late night of revision may add information that is never properly stored, while weakening the learning of previous days. I would not go so far as to claim that sleep is the single most important factor in academic success, but it deserves far more attention than it usually receives in advice to students.",
      ].join("\n\n"),
      questions: [
        {
          question:
            "Each sleep cycle lasts approximately an hour and a half. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["true"],
          explanation:
            "Paragraph A says the stages repeat in cycles of roughly ninety minutes.",
          type: "True / False / Not Given",
        },
        {
          question:
            "The 1924 study tested a large group of participants. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["false"],
          explanation:
            "Paragraph B says the study involved only two volunteers.",
          type: "True / False / Not Given",
        },
        {
          question:
            "In the maze study, rats that slept found their way through the maze more quickly the next day. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["not given"],
          explanation:
            "Paragraph B describes cells firing again during sleep but gives no information about the rats' later performance.",
          type: "True / False / Not Given",
        },
        {
          question:
            "How did the researchers in the 1924 study explain their findings? A. Sleep actively replays what was learned. B. Sleep shields memories from disruption by new experiences. C. Dreaming strengthens emotional memories. D. Sleep improves physical skills. Write A, B, C or D.",
          answers: ["b"],
          explanation:
            "Paragraph B says they concluded that sleep 'merely protected memories from interference by new experiences'.",
          type: "Multiple choice",
        },
        {
          question:
            "Which paragraph mentions an attempt to influence particular memories while people are asleep? Write A, B, C, D or E.",
          answers: ["d"],
          explanation:
            "Paragraph D describes playing sounds linked to learning during sleep to strengthen specific memories.",
          type: "Matching information",
        },
        {
          question:
            "The writer believes that sleep is the most important factor in doing well at university or school. Write YES, NO or NOT GIVEN.",
          answers: ["no"],
          explanation:
            "Paragraph E says the writer 'would not go so far as to claim' that sleep is the single most important factor.",
          type: "Yes / No / Not Given",
        },
        {
          question:
            "Complete using ONE WORD ONLY: Missing sleep before learning suggests sleep helps the brain absorb new information, not only _____ it.",
          answers: ["keep"],
          explanation:
            "Paragraph D says sleep prepares the brain 'to take in information as well as to keep it'.",
          type: "Sentence completion",
        },
      ],
    },
  },
  {
    key: "r-b4",
    title: "Reading: remote work and cities",
    skill: "reading",
    testType: "academic",
    minutes: 11,
    content: {
      passage: [
        "Remote work and the future of the city centre",
        "A. Before 2020, working from home was a minority arrangement in most economies. In the United States, for example, surveys suggested that only around five per cent of full working days were done at home. The pandemic changed this abruptly, and although many employees have since returned to offices, a substantial share of work in professional occupations is now done remotely at least part of the week. The most common pattern is a 'hybrid' arrangement, in which staff attend the office on two or three days.",
        "B. The effects on city centres have been uneven. Office occupancy in some large cities remains well below pre-pandemic levels, particularly on Mondays and Fridays. Businesses that depended on commuters, such as sandwich shops, dry cleaners and city-centre gyms, have lost a significant part of their trade, and some have closed. Public transport operators, whose revenue depends on fares, face similar difficulties, since a commuter who travels three days a week buys fewer tickets than one who travels five.",
        "C. Yet the picture is not entirely negative. Spending that once took place near offices has partly shifted to suburban high streets and smaller towns, where remote workers now buy their lunch and coffee. Some economists describe this as a 'donut effect', in which activity moves from the centre to the surrounding ring. Whether this represents a lasting redistribution or a temporary adjustment is still debated, and the data for smaller towns are considerably less complete than for major cities.",
        "D. Several cities have responded by encouraging the conversion of empty offices into housing. In principle, this would bring residents, and therefore daytime and evening activity, back to central districts. In practice, conversion is often difficult. Modern office buildings tend to be deep, with large floor areas far from any window, and adding the plumbing required for many separate flats is expensive. As a result, only a small fraction of vacant office space is considered suitable.",
        "E. It is tempting to predict the decline of the city centre, but such forecasts have been made before, after the spread of the telephone and again with the arrival of the internet, and have not proved accurate. In my opinion, city centres will survive, but they are likely to become places people visit for culture, leisure and occasional meetings rather than for routine daily work. Planners who try simply to restore the pre-2020 pattern may be wasting their resources.",
      ].join("\n\n"),
      questions: [
        {
          question:
            "Before 2020, roughly one in twenty full working days in the United States was spent working from home. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["true"],
          explanation:
            "Paragraph A says around five per cent of full working days were done at home, which is one in twenty.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Offices in large cities are emptiest in the middle of the week. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["false"],
          explanation:
            "Paragraph B says occupancy is lowest 'particularly on Mondays and Fridays', not mid-week.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Why have public transport operators been affected? A. They have had to reduce fares. B. Hybrid workers buy fewer tickets. C. Many routes have been closed. D. Commuters now prefer to drive. Write A, B, C or D.",
          answers: ["b"],
          explanation:
            "Paragraph B says someone commuting three days a week buys fewer tickets than someone commuting five.",
          type: "Multiple choice",
        },
        {
          question:
            "Which paragraph describes physical obstacles to changing what a building is used for? Write A, B, C, D or E.",
          answers: ["d"],
          explanation:
            "Paragraph D explains that deep floor plans and plumbing costs make office-to-housing conversion difficult.",
          type: "Matching information",
        },
        {
          question:
            "The writer thinks that earlier predictions of the city centre's decline turned out to be wrong. Write YES, NO or NOT GIVEN.",
          answers: ["yes"],
          explanation:
            "Paragraph E says forecasts after the telephone and the internet 'have not proved accurate'.",
          type: "Yes / No / Not Given",
        },
        {
          question:
            "The writer believes that city-centre businesses should receive compensation from the government. Write YES, NO or NOT GIVEN.",
          answers: ["not given"],
          explanation:
            "The writer's opinions in paragraph E concern the future role of city centres and planners, not compensation for businesses.",
          type: "Yes / No / Not Given",
        },
        {
          question:
            "Complete using ONE WORD ONLY: Some economists call the movement of spending from the centre to surrounding areas the '_____ effect'.",
          answers: ["donut", "doughnut"],
          explanation:
            "Paragraph C names this pattern the 'donut effect'.",
          type: "Sentence completion",
        },
      ],
    },
  },
  {
    key: "r-b5",
    title: "Reading: Polynesian navigation",
    skill: "reading",
    testType: "academic",
    minutes: 11,
    content: {
      passage: [
        "Wayfinding: the navigators of the Pacific",
        "A. Between roughly 3,000 and 800 years ago, people sailing from islands in the western Pacific settled almost every habitable island in a vast triangle bounded by Hawai'i, New Zealand and Rapa Nui (Easter Island). This region covers an area larger than Asia, and most of it is open water. The settlers travelled in large double-hulled canoes capable of carrying families, animals and plants, and they did so without metal tools, written charts or magnetic compasses.",
        "B. For a long time, many European scholars doubted that such voyages could have been deliberate. In the 1950s, one influential writer argued that the islands had been settled by accident, as canoes were blown off course by storms. Computer simulations later cast serious doubt on this idea: drifting vessels, they showed, would almost never have reached the most remote islands such as Hawai'i. The pattern of settlement is more consistent with planned exploration, often heading into the prevailing wind so that crews could return home easily if no land was found.",
        "C. Polynesian navigators relied on a detailed knowledge of the natural world. At night, they steered by the points on the horizon where particular stars rise and set, memorising sequences of stars for each route. During the day, they read the direction of ocean swells, which could be felt through the movement of the hull even when the sky was overcast. Land could be detected long before it was visible: certain seabirds fly out to sea in the morning and return to land at dusk, and clouds often gather and change colour above islands.",
        "D. Much of this knowledge was passed down orally and was nearly lost after European contact. Its revival owes a great deal to a single demonstration. In 1976, a reconstructed double-hulled canoe named Hōkūle'a sailed from Hawai'i to Tahiti, a distance of over 4,000 kilometres, guided by the Micronesian navigator Mau Piailug using only traditional methods. The voyage attracted wide public attention and inspired a new generation of navigators to train in these techniques.",
        "E. It would be a mistake to treat traditional wayfinding as merely a historical curiosity. The navigators' achievements rested on systematic observation, careful record-keeping in memory, and testing against experience, which are, I would argue, the essential features of any science. Modern instruments are certainly more precise, but they have not made the underlying skills any less remarkable.",
      ].join("\n\n"),
      questions: [
        {
          question:
            "The settlers' canoes were able to transport livestock and crops. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["true"],
          explanation:
            "Paragraph A says the canoes could carry families, animals and plants.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Computer simulations supported the theory that the islands were reached by accident. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["false"],
          explanation:
            "Paragraph B says the simulations 'cast serious doubt' on the accidental-settlement idea.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Young navigators were trained in special schools on each island. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["not given"],
          explanation:
            "Paragraph D says knowledge was passed down orally but does not mention schools or how training was organised.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Which paragraph describes natural signs that land was close? Write A, B, C, D or E.",
          answers: ["c"],
          explanation:
            "Paragraph C mentions seabirds returning to land at dusk and clouds gathering above islands.",
          type: "Matching information",
        },
        {
          question:
            "Why did explorers often sail into the prevailing wind? A. To reach new islands more quickly. B. To make it easy to get back home. C. To avoid dangerous storms. D. To follow migrating seabirds. Write A, B, C or D.",
          answers: ["b"],
          explanation:
            "Paragraph B says they headed into the wind 'so that crews could return home easily if no land was found'.",
          type: "Multiple choice",
        },
        {
          question:
            "The writer believes traditional wayfinding has the key characteristics of a science. Write YES, NO or NOT GIVEN.",
          answers: ["yes"],
          explanation:
            "Paragraph E argues that systematic observation, memory-based records and testing are 'the essential features of any science'.",
          type: "Yes / No / Not Given",
        },
        {
          question:
            "Complete using NO MORE THAN TWO WORDS: Even under cloudy skies, navigators could feel the direction of the _____ through the canoe's hull.",
          answers: ["ocean swells", "swells", "swell", "ocean swell"],
          explanation:
            "Paragraph C says ocean swells could be felt through the hull even when the sky was overcast.",
          type: "Sentence completion",
        },
      ],
    },
  },
  {
    key: "r-b6",
    title: "Reading: food preservation",
    skill: "reading",
    testType: "academic",
    minutes: 11,
    content: {
      passage: [
        "Keeping food: the science of preservation",
        "A. All fresh food eventually spoils. The main causes are microorganisms, such as bacteria, yeasts and moulds, which feed on food and multiply rapidly in warm, moist conditions, and enzymes naturally present in the food itself, which continue to break down tissue after harvest or slaughter. Almost every method of preservation, ancient or modern, works by slowing one or both of these processes, usually by removing something that microorganisms need: warmth, water or a suitable level of acidity.",
        "B. Drying is probably the oldest technique. Most bacteria cannot grow when the water available in food falls below a certain level, which is why dried fruit, grain and meat can be stored for months. Salting and sugaring work on a similar principle. Although salted fish may appear moist, the salt binds the water so tightly that microorganisms are unable to use it. Smoking, used for thousands of years, combines partial drying with chemicals from wood smoke that slow bacterial growth, although its preservative effect on its own is relatively modest.",
        "C. Other methods exploit acidity. In fermentation, harmless bacteria convert sugars into acids, creating conditions in which harmful organisms cannot survive. Yoghurt, sauerkraut and kimchi are all produced this way. Pickling in vinegar achieves a similar result more directly. These foods were developed long before anyone understood why they worked; the role of microorganisms was not established until the work of Louis Pasteur in the 1860s.",
        "D. The industrial era introduced techniques based on temperature. In 1810, the French confectioner Nicolas Appert published a method of sealing food in glass jars and heating them, having won a prize offered by the French government for a way to feed its armies. Appert could not explain his success, but his method, later adapted to metal cans, is still the basis of canning today. Refrigeration, which became widespread in homes only in the twentieth century, slows microbial growth rather than stopping it, which is why chilled food still has a limited life.",
        "E. Modern consumers are often suspicious of 'preservatives', yet many of the most effective ones are salt, sugar and vinegar. In my view, the distinction commonly drawn between 'natural' and 'artificial' preservation is not especially useful: what matters is whether a method is safe and effective, not how long it has been in use. Traditional methods are not automatically healthy either; diets high in salted and smoked foods have been linked to certain health problems.",
      ].join("\n\n"),
      questions: [
        {
          question:
            "The enzymes in food stop working as soon as a crop is harvested. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["false"],
          explanation:
            "Paragraph A says enzymes 'continue to break down tissue after harvest or slaughter'.",
          type: "True / False / Not Given",
        },
        {
          question:
            "In ancient times, smoked meat was traded over long distances. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["not given"],
          explanation:
            "Paragraph B says smoking has been used for thousands of years but says nothing about trade in smoked meat.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Why can salted fish be kept safely even though it looks moist? A. Salt kills all bacteria instantly. B. The salt holds the water so microorganisms cannot use it. C. Salting removes the enzymes from the fish. D. Salted fish is always smoked as well. Write A, B, C or D.",
          answers: ["b"],
          explanation:
            "Paragraph B says the salt binds the water so tightly that microorganisms are unable to use it.",
          type: "Multiple choice",
        },
        {
          question:
            "Which paragraph mentions a reward for solving a practical problem? Write A, B, C, D or E.",
          answers: ["d"],
          explanation:
            "Paragraph D says Appert won a prize offered by the French government for a way to feed its armies.",
          type: "Matching information",
        },
        {
          question:
            "The writer thinks that how long a preservation method has existed is a good guide to its value. Write YES, NO or NOT GIVEN.",
          answers: ["no"],
          explanation:
            "Paragraph E says what matters is safety and effectiveness, 'not how long it has been in use'.",
          type: "Yes / No / Not Given",
        },
        {
          question:
            "The writer believes that households should rely on refrigeration rather than traditional methods. Write YES, NO or NOT GIVEN.",
          answers: ["not given"],
          explanation:
            "Paragraph D describes how refrigeration works, and paragraph E gives no opinion on whether it should replace older methods.",
          type: "Yes / No / Not Given",
        },
        {
          question:
            "Complete using ONE WORD ONLY: During fermentation, harmless bacteria change _____ into acids.",
          answers: ["sugars", "sugar"],
          explanation:
            "Paragraph C says harmless bacteria 'convert sugars into acids'.",
          type: "Sentence completion",
        },
      ],
    },
  },
];
