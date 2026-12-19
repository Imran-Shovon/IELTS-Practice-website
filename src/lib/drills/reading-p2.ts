import type { Exercise } from "../practice";

// Full-length Academic Reading Passage 2 drills (medium difficulty):
// 7 paragraphs, ~800–950 words, 13 questions each.

export const readingP2: Exercise[] = [
  {
    key: "r-p2-1",
    title: "Reading: sponge cities",
    skill: "reading",
    testType: "academic",
    minutes: 20,
    content: {
      passage: [
        "Questions 1–5: The passage has seven paragraphs, A–G. Which paragraph contains the following information? Write the correct letter, A–G.\nQuestions 6–9: Look at the following statements and the list of people and organisations below. Match each statement with the correct person or organisation, A–E.\nList of people and organisations:\nA. Maria Okafor\nB. Daniel Hertz\nC. Tomasz Wierzbicki\nD. Priya Raman\nE. the Urban Water Institute\nQuestions 10–13: Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
        "Cities that soak up the rain",
        "A. For most of the twentieth century, engineers treated rainwater in cities as a waste product to be removed as quickly as possible. Roofs, roads and car parks were designed to shed water into gutters, and gutters fed underground pipes that carried it to the nearest river or the sea. This approach worked reasonably well while cities were small and storms were moderate. Today, however, more than half of the world's population lives in urban areas, and the proportion of ground covered by concrete and asphalt has risen sharply. When intense rain falls on these sealed surfaces, almost none of it can sink into the soil, and drainage networks built decades ago are frequently overwhelmed within minutes.",
        "B. The consequences have become difficult to ignore. In a review of flood records from 120 large cities, the hydrologist Maria Okafor found that the number of days on which urban drains overflowed had roughly doubled between 1990 and 2020, even in places where total annual rainfall had barely changed. Her explanation was that the problem lay less in the quantity of rain than in its intensity: shorter, heavier downpours deliver water faster than pipes can carry it away. Insurance data tell a similar story. One European insurer calculated that claims for surface-water flooding, as opposed to river flooding, now account for nearly forty per cent of its flood payouts in urban districts.",
        "C. The response that has attracted most attention is known as the 'sponge city'. Rather than hurrying water away, the idea is to slow it down, store it and allow it to soak into the ground close to where it falls. The term became widely known after 2015, when the Chinese government launched a programme in thirty pilot cities with the aim that, by 2030, eighty per cent of urban land should absorb or reuse seventy per cent of the rain that lands on it. Similar policies, though under different names, have been adopted in Copenhagen, Rotterdam, Singapore and several American cities. Supporters often describe the philosophy as working with water rather than against it, and it draws on older traditions, such as the ponds and terraced fields that once regulated runoff in many rural landscapes.",
        "D. In practice, sponge infrastructure takes many forms. Permeable paving, made from porous concrete or interlocking blocks with gaps between them, lets water pass through to a layer of gravel beneath. Green roofs covered with plants and soil hold rain for hours before releasing it slowly. At street level, shallow planted channels called bioswales collect runoff from roads and filter out oil and sediment as it trickles through. On a larger scale, public spaces can be designed to flood deliberately: Rotterdam's 'water squares' are sports courts and seating areas set below street level, which fill with water during a storm and empty gradually once it has passed.",
        "E. Supporters argue that these measures bring benefits well beyond flood control. A study led by the urban ecologist Daniel Hertz in three Danish towns found that streets fitted with bioswales were on average 1.5°C cooler on summer afternoons than comparable streets without them, because of evaporation from the vegetation. Hertz also recorded a greater variety of insects and birds. Residents surveyed in the same towns reported that the planted streets felt more pleasant to walk along, and nearby property prices rose slightly faster than the regional average. In addition, groundwater that has been replenished can supply cities during droughts, a point emphasised by water managers in regions that experience both floods and water shortages in the same year.",
        "F. Not everyone is convinced that the approach can meet the expectations placed on it. The civil engineer Tomasz Wierzbicki has pointed out that most sponge features are designed to cope with relatively frequent storms, of the kind expected once every few years. During extreme events, such as the rainfall that struck the Chinese city of Zhengzhou in 2021, when roughly a year's rain fell in three days, the soil quickly becomes saturated and green spaces can absorb little more. In his view, sponge measures should be seen as a complement to traditional drainage, not a replacement for it. Maintenance is another concern. A survey by the Urban Water Institute found that permeable paving lost up to half of its capacity within five years when it was not regularly cleaned, because fine dirt blocked the pores.",
        "G. Cost, too, shapes how quickly cities can change. Retrofitting existing neighbourhoods is far more expensive than building sponge features into new developments, and the benefits are spread across many separate public budgets, which makes funding hard to arrange. The economist Priya Raman argues that cities should therefore stop evaluating each project solely on its flood-prevention value. When she and her colleagues added savings from reduced heat-related illness and lower water-treatment costs to the calculation for one North American district, the green measures cost about a third less over thirty years than enlarging the pipe network. Whether such arguments persuade city treasurers may decide how far the sponge city spreads.",
      ].join("\n\n"),
      questions: [
        {
          question:
            "Questions 1–5. Which paragraph contains a description of public areas that are meant to fill with water? Write the correct letter, A–G.",
          answers: ["d"],
          explanation:
            "Paragraph D describes Rotterdam's 'water squares', sunken sports and seating areas designed to flood deliberately during storms.",
          type: "Matching information",
        },
        {
          question:
            "Which paragraph contains a claim that the strength of rainfall matters more than the total amount? Write the correct letter, A–G.",
          answers: ["b"],
          explanation:
            "Paragraph B says the problem lay less in the quantity of rain than in its intensity.",
          type: "Matching information",
        },
        {
          question:
            "Which paragraph contains a government target for how much rain urban land should retain? Write the correct letter, A–G.",
          answers: ["c"],
          explanation:
            "Paragraph C gives China's aim that 80% of urban land should absorb or reuse 70% of rainfall by 2030.",
          type: "Matching information",
        },
        {
          question:
            "Which paragraph contains an account of how cities traditionally dealt with rainwater? Write the correct letter, A–G.",
          answers: ["a"],
          explanation:
            "Paragraph A explains that twentieth-century engineers sent rainwater through gutters and pipes to rivers or the sea as fast as possible.",
          type: "Matching information",
        },
        {
          question:
            "Which paragraph contains a reason why paying for sponge features is difficult to organise? Write the correct letter, A–G.",
          answers: ["g"],
          explanation:
            "Paragraph G says the benefits are spread across many separate public budgets, which makes funding hard to arrange.",
          type: "Matching information",
        },
        {
          question:
            "Questions 6–9. Planted drainage channels can lower street temperatures. Write the correct letter, A–E.",
          answers: ["b"],
          explanation:
            "Paragraph E reports that Daniel Hertz found streets with bioswales were 1.5°C cooler on summer afternoons.",
          type: "Matching features",
        },
        {
          question:
            "A wider range of savings should be counted when judging whether a project is worthwhile. Write the correct letter, A–E.",
          answers: ["d"],
          explanation:
            "Paragraph G says Priya Raman argues projects should not be judged solely on flood prevention, and her team added health and water-treatment savings.",
          type: "Matching features",
        },
        {
          question:
            "Urban drains overflow more often now, although yearly rainfall has hardly increased. Write the correct letter, A–E.",
          answers: ["a"],
          explanation:
            "Paragraph B states that Maria Okafor found overflow days had doubled even where total annual rainfall had barely changed.",
          type: "Matching features",
        },
        {
          question:
            "Sponge measures should work alongside conventional pipes rather than replace them. Write the correct letter, A–E.",
          answers: ["c"],
          explanation:
            "Paragraph F says Tomasz Wierzbicki sees sponge measures as a complement to traditional drainage, not a replacement.",
          type: "Matching features",
        },
        {
          question:
            "Questions 10–13. Complete the summary. Choose NO MORE THAN TWO WORDS from the passage.\nPermeable paving allows rain to drain through to a layer of ______ underneath.",
          answers: ["gravel"],
          explanation:
            "Paragraph D says permeable paving lets water pass through to a layer of gravel beneath.",
          type: "Summary completion",
        },
        {
          question:
            "Green roofs can keep rainwater for ______ before slowly letting it go. (NO MORE THAN TWO WORDS)",
          answers: ["hours"],
          explanation:
            "Paragraph D states that green roofs hold rain for hours before releasing it slowly.",
          type: "Summary completion",
        },
        {
          question:
            "Bioswales clean road runoff by removing oil and ______. (NO MORE THAN TWO WORDS)",
          answers: ["sediment"],
          explanation:
            "Paragraph D says bioswales filter out oil and sediment as water trickles through.",
          type: "Summary completion",
        },
        {
          question:
            "In Rotterdam, sunken sports and seating areas known as ______ fill during storms and drain gradually afterwards. (NO MORE THAN TWO WORDS)",
          answers: ["water squares"],
          explanation:
            "Paragraph D names Rotterdam's 'water squares', set below street level, which fill in a storm and empty gradually.",
          type: "Summary completion",
        },
      ],
    },
  },
  {
    key: "r-p2-2",
    title: "Reading: learning to read",
    skill: "reading",
    testType: "academic",
    minutes: 20,
    content: {
      passage: [
        "Questions 1–5: The passage has seven paragraphs, A–G. Which paragraph contains the following information? Write the correct letter, A–G.\nQuestions 6–9: Look at the following statements and the list of researchers below. Match each statement with the correct researcher, A–C. You may use any letter more than once.\nList of researchers:\nA. Hélène Marchetti\nB. Samuel Achebe-Lind\nC. Rina Takahashi\nQuestions 10–13: Complete the sentences below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
        "Cracking the code: how children learn to read",
        "A. Speaking comes naturally to almost every child. Given ordinary contact with adults, infants begin babbling within months and are forming sentences by the age of three, without any formal instruction. Reading is different. Indeed, many adults in the world today still cannot read, despite speaking their native language fluently. Writing systems were invented only about five thousand years ago, far too recently for evolution to have produced brain areas specifically dedicated to them. As the cognitive neuroscientist Hélène Marchetti puts it, every child who learns to read must 'recycle' parts of the brain that evolved for other purposes, chiefly those used for recognising objects and processing spoken language.",
        "B. Brain imaging has allowed researchers to observe this recycling as it happens. Marchetti's team scanned children aged five to seven at intervals across their first two years of school. As reading skill improved, a small region on the underside of the left hemisphere, sometimes called the 'letterbox' area, became increasingly responsive to written words, while its response to faces shifted partly towards the right hemisphere. In adults who had never learned to read, studied in a separate project, the same region responded strongly to faces and objects but hardly at all to letters. In the children, the changes were visible within months of formal lessons beginning. The findings suggest that literacy physically reorganises the visual system.",
        "C. The key task for a beginning reader in an alphabetic language is to grasp that letters stand for the individual sounds within spoken words, known as phonemes. This is less obvious than it might appear. In normal speech, sounds blend into one another, and a child who hears the word 'cat' experiences it as a single unit rather than three separate sounds. Research by the developmental psychologist Samuel Achebe-Lind showed that pre-school children's ability to break words into sounds, measured through simple games such as identifying which word begins with a different sound, predicted their reading progress two years later more accurately than either their vocabulary or their knowledge of letter names.",
        "D. Such findings underpin the teaching method known as systematic phonics, in which children are taught letter-sound correspondences explicitly and in a planned order, then practise blending sounds together to read unfamiliar words. For much of the late twentieth century, it competed with 'whole language' approaches, which held that children would learn to read naturally if surrounded by interesting books and encouraged to guess words from pictures and context. The disagreement between the two camps became so heated that it was often described as the 'reading wars'. A major review of 38 studies published in 2000 concluded that phonics instruction produced clearly better results, particularly for children from disadvantaged backgrounds, and many education systems have since made it central to early teaching.",
        "E. Learning to decode, however, is only the first stage. The psychologist Rina Takahashi distinguishes between children who can sound out words accurately but slowly and those who recognise them instantly. According to her research, each time a child successfully decodes a word, it is stored in memory a little more securely, and after somewhere between four and fourteen successful encounters, most words can be recognised at a glance. This process, which she calls 'self-teaching', frees mental resources for understanding what the text means. Takahashi compares it to building a mental dictionary one entry at a time: frequent words such as 'the' or 'was' are absorbed within weeks, while rarer ones may take years. Children who read little outside school miss out on these repeated encounters, which may help explain why initial differences in ability tend to widen over time.",
        "F. Comprehension depends on far more than word recognition. A child may read every word of a passage about volcanoes correctly and still fail to understand it if they lack the relevant vocabulary or background knowledge. In one experiment, pupils who were weak readers but knew a great deal about football understood a passage describing a football match better than strong readers with little knowledge of the sport. For this reason, Achebe-Lind argues that schools should not narrow the curriculum to focus on reading skills alone, since history, science and the arts supply the knowledge on which comprehension depends.",
        "G. Some questions remain unresolved. Languages differ greatly in how consistently their spelling reflects pronunciation. A study comparing children across thirteen European countries found that pupils learning Finnish or Greek, whose spelling is highly regular, could read most simple words accurately by the end of their first year, whereas English-speaking children took around two and a half years to reach the same level. Even within English, some researchers argue that highly irregular words such as 'yacht' or 'colonel' need to be taught as whole units. Researchers are still debating how methods developed mainly for English should be adapted for other writing systems, including those such as Chinese that are not alphabetic at all. What seems clear is that reading, unlike speech, must be deliberately taught.",
      ].join("\n\n"),
      questions: [
        {
          question:
            "Questions 1–5. Which paragraph contains a comparison of how quickly children learning different languages reach the same reading level? Write the correct letter, A–G.",
          answers: ["g"],
          explanation:
            "Paragraph G compares Finnish and Greek pupils, who read simple words within a year, with English speakers, who took about two and a half years.",
          type: "Matching information",
        },
        {
          question:
            "Which paragraph contains an example showing that knowing about a subject can matter more than general reading ability? Write the correct letter, A–G.",
          answers: ["f"],
          explanation:
            "Paragraph F describes weak readers who knew about football understanding a football passage better than strong readers who did not.",
          type: "Matching information",
        },
        {
          question:
            "Which paragraph contains a reason why humans have no brain region designed specifically for reading? Write the correct letter, A–G.",
          answers: ["a"],
          explanation:
            "Paragraph A says writing was invented only about five thousand years ago, too recently for evolution to produce dedicated brain areas.",
          type: "Matching information",
        },
        {
          question:
            "Which paragraph contains a reference to a long and bitter dispute about teaching methods? Write the correct letter, A–G.",
          answers: ["d"],
          explanation:
            "Paragraph D describes the heated disagreement between phonics and whole-language supporters, known as the 'reading wars'.",
          type: "Matching information",
        },
        {
          question:
            "Which paragraph contains a mention of research on people who had never become literate? Write the correct letter, A–G.",
          answers: ["b"],
          explanation:
            "Paragraph B refers to a separate project studying adults who had never learned to read.",
          type: "Matching information",
        },
        {
          question:
            "Questions 6–9. Children must meet a word a number of times before they can read it automatically. Write the correct letter, A–C.",
          answers: ["c"],
          explanation:
            "Paragraph E reports Rina Takahashi's finding that most words are recognised at a glance after four to fourteen successful encounters.",
          type: "Matching features",
        },
        {
          question:
            "A young child's awareness of the separate sounds in words is a good predictor of later reading progress. Write the correct letter, A–C.",
          answers: ["b"],
          explanation:
            "Paragraph C says Samuel Achebe-Lind showed that pre-school children's ability to break words into sounds predicted reading progress two years later.",
          type: "Matching features",
        },
        {
          question:
            "Becoming literate changes the way part of the brain responds to visual input. Write the correct letter, A–C.",
          answers: ["a"],
          explanation:
            "Paragraph B says Marchetti's scans showed the 'letterbox' area becoming responsive to words, suggesting literacy reorganises the visual system.",
          type: "Matching features",
        },
        {
          question:
            "Cutting time spent on other school subjects could damage pupils' understanding of what they read. Write the correct letter, A–C.",
          answers: ["b"],
          explanation:
            "Paragraph F says Achebe-Lind argues schools should not narrow the curriculum, since other subjects supply the knowledge comprehension depends on.",
          type: "Matching features",
        },
        {
          question:
            "Questions 10–13. Complete the sentence. Choose NO MORE THAN TWO WORDS from the passage.\nThe individual sounds that make up a spoken word are called ______.",
          answers: ["phonemes"],
          explanation:
            "Paragraph C says letters stand for the individual sounds within spoken words, known as phonemes.",
          type: "Sentence completion",
        },
        {
          question:
            "In systematic phonics, once children have learned which sounds letters represent, they practise ______ in order to read new words. (NO MORE THAN TWO WORDS)",
          answers: ["blending sounds", "blending"],
          explanation:
            "Paragraph D says children then practise blending sounds together to read unfamiliar words.",
          type: "Sentence completion",
        },
        {
          question:
            "The 2000 review found that phonics was especially helpful for children from ______ backgrounds. (NO MORE THAN TWO WORDS)",
          answers: ["disadvantaged"],
          explanation:
            "Paragraph D states that phonics produced better results particularly for children from disadvantaged backgrounds.",
          type: "Sentence completion",
        },
        {
          question:
            "Takahashi's name for the process by which repeated decoding leads to instant word recognition is ______. (NO MORE THAN TWO WORDS)",
          answers: ["self-teaching", "self teaching"],
          explanation:
            "Paragraph E says Takahashi calls this process 'self-teaching'.",
          type: "Sentence completion",
        },
      ],
    },
  },
  {
    key: "r-p2-3",
    title: "Reading: passenger airships",
    skill: "reading",
    testType: "academic",
    minutes: 20,
    content: {
      passage: [
        "Questions 1–5: The passage has seven paragraphs, A–G. Which paragraph contains the following information? Write the correct letter, A–G.\nQuestions 6–9: Look at the following statements and the list of people below. Match each statement with the correct person, A–D.\nList of people:\nA. Ferdinand von Zeppelin\nB. Margaret Ellison\nC. Peter Lindqvist\nD. Ana Ribeiro\nQuestions 10–13: Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
        "Giants of the sky: the rise and fall of the passenger airship",
        "A. In the early decades of the twentieth century, it seemed to many observers that the future of long-distance travel belonged not to the aeroplane but to the airship. Unlike the fragile biplanes of the period, which could carry only a handful of passengers over short distances, rigid airships could cross oceans, remain aloft for days and offer accommodation comparable to that of a luxury liner. For a brief period, they represented the most advanced form of air transport in the world. Newspapers predicted regular airship routes linking Europe with the Americas and Asia, and governments in Germany, Britain and the United States all invested heavily in the technology.",
        "B. The rigid airship was largely the creation of Count Ferdinand von Zeppelin, a retired German army officer who launched his first craft over Lake Constance in 1900. His design consisted of a lightweight aluminium framework covered in fabric, inside which were numerous separate gas cells filled with hydrogen. Because hydrogen is much lighter than air, it provided lift, while engines mounted in gondolas beneath the hull drove the propellers. Early flights were frequently unsuccessful, and several craft were destroyed by storms, but public enthusiasm in Germany was so great that a national fundraising campaign in 1908 collected more than six million marks to keep the project alive.",
        "C. The first commercial passenger services were operated by the company DELAG, founded in 1909. Between 1910 and the outbreak of the First World War, its airships carried more than 34,000 passengers on pleasure and inter-city flights without a single fatality — a remarkable record at a time when aviation was notoriously dangerous. Most of these flights were short sightseeing trips, but they proved that airships could operate reliably to a timetable. During the war itself, airships were used for reconnaissance and bombing raids on Britain, but they proved highly vulnerable once defending aircraft began firing incendiary bullets that ignited their hydrogen.",
        "D. The golden age of passenger airships came in the late 1920s and 1930s. The Graf Zeppelin, which entered service in 1928, completed a round-the-world voyage the following year and went on to fly more than 1.6 million kilometres, operating a regular service between Germany and Brazil. Its successor, the Hindenburg, was even larger: at 245 metres long, it remains the biggest aircraft ever to have flown. Passengers enjoyed private cabins, a dining room, a lounge with a lightweight aluminium piano and windows that could be opened in flight. Meals were prepared in a fully equipped galley, and smoking was permitted only in a specially pressurised room. A transatlantic crossing took around two and a half days, less than half the time required by the fastest ships.",
        "E. Yet the industry was undermined by a series of disasters. Britain abandoned its airship programme after the R101 crashed in France on its first overseas journey in 1930, killing 48 of the 54 people on board. The United States, which had built airships mainly for its navy, lost both the Akron and the Macon within two years. The most famous catastrophe came in May 1937, when the Hindenburg caught fire while landing at Lakehurst, New Jersey, and was destroyed in just over thirty seconds. Thirty-six people died, although, remarkably, 62 of the 97 people on board survived, many by jumping from the windows as the burning ship sank towards the ground. Because the disaster was filmed and shown to audiences around the world, it destroyed public confidence almost overnight.",
        "F. Historians disagree about how far the Hindenburg fire was responsible for ending the airship era. The aviation historian Margaret Ellison argues that the decisive factor was not safety but the supply of helium, a non-flammable gas that could have replaced hydrogen. At the time, the United States controlled nearly all of the world's helium and, under a law of 1927, refused to export it, leaving German operators no alternative to hydrogen. Peter Lindqvist, an economic historian, takes a different view. He contends that airships were already becoming uncompetitive because they required enormous hangars and ground crews of up to two hundred people to land, while the rapid improvement of long-range aeroplanes in the late 1930s was steadily removing their advantage in range. On his reading, the Hindenburg merely accelerated a decline that was inevitable.",
        "G. Interest in lighter-than-air craft has nonetheless revived in recent years. Modern designs use advanced materials and computer-controlled engines that make them far easier to handle than their predecessors. Several companies are developing helium-filled airships for carrying cargo to remote regions without roads or runways, and for tourist flights. Their supporters point out that such craft burn a fraction of the fuel used by aeroplanes. The transport engineer Ana Ribeiro, however, cautions that airships remain extremely sensitive to strong winds and that helium is itself becoming scarce and expensive. In her judgement, they are likely to occupy specialised niches rather than return as a means of mass travel.",
      ].join("\n\n"),
      questions: [
        {
          question:
            "Questions 1–5. Which paragraph contains a description of the comforts provided for travellers on board? Write the correct letter, A–G.",
          answers: ["d"],
          explanation:
            "Paragraph D lists the Hindenburg's private cabins, dining room, lounge with a piano and windows that opened in flight.",
          type: "Matching information",
        },
        {
          question:
            "Which paragraph contains a reference to ordinary citizens contributing money to airship development? Write the correct letter, A–G.",
          answers: ["b"],
          explanation:
            "Paragraph B says a national fundraising campaign in 1908 collected more than six million marks to keep Zeppelin's project alive.",
          type: "Matching information",
        },
        {
          question:
            "Which paragraph contains an explanation of why airships were easily destroyed in wartime? Write the correct letter, A–G.",
          answers: ["c"],
          explanation:
            "Paragraph C says wartime airships were highly vulnerable once incendiary bullets were used to ignite their hydrogen.",
          type: "Matching information",
        },
        {
          question:
            "Which paragraph contains a mention of current plans to use airships for transporting goods? Write the correct letter, A–G.",
          answers: ["g"],
          explanation:
            "Paragraph G says several companies are developing helium-filled airships to carry cargo to remote regions.",
          type: "Matching information",
        },
        {
          question:
            "Which paragraph contains a reference to a crash that led a country to give up building airships? Write the correct letter, A–G.",
          answers: ["e"],
          explanation:
            "Paragraph E says Britain abandoned its airship programme after the R101 crashed in France in 1930.",
          type: "Matching information",
        },
        {
          question:
            "Questions 6–9. Airships are still badly affected by weather conditions. Write the correct letter, A–D.",
          answers: ["d"],
          explanation:
            "Paragraph G says Ana Ribeiro cautions that airships remain extremely sensitive to strong winds.",
          type: "Matching features",
        },
        {
          question:
            "One country's policy on a key resource determined the fate of the industry. Write the correct letter, A–D.",
          answers: ["b"],
          explanation:
            "Paragraph F says Margaret Ellison blames the US refusal to export helium, not safety, as the decisive factor.",
          type: "Matching features",
        },
        {
          question:
            "Landing an airship demanded a very large workforce on the ground. Write the correct letter, A–D.",
          answers: ["c"],
          explanation:
            "Paragraph F says Peter Lindqvist points to ground crews of up to two hundred people needed to land airships.",
          type: "Matching features",
        },
        {
          question:
            "Designed a craft in which the lifting gas was stored in many separate compartments. Write the correct letter, A–D.",
          answers: ["a"],
          explanation:
            "Paragraph B says Zeppelin's design contained numerous separate gas cells filled with hydrogen.",
          type: "Matching features",
        },
        {
          question:
            "Questions 10–13. Complete the summary. Choose NO MORE THAN TWO WORDS from the passage.\nZeppelin's airships had a fabric-covered frame made of ______.",
          answers: ["lightweight aluminium", "aluminium", "aluminum", "lightweight aluminum"],
          explanation:
            "Paragraph B says the design consisted of a lightweight aluminium framework covered in fabric.",
          type: "Summary completion",
        },
        {
          question:
            "The engines were placed in ______ underneath the hull. (NO MORE THAN TWO WORDS)",
          answers: ["gondolas"],
          explanation:
            "Paragraph B says engines were mounted in gondolas beneath the hull.",
          type: "Summary completion",
        },
        {
          question:
            "Before the First World War, DELAG's passenger flights did not result in a single ______. (NO MORE THAN TWO WORDS)",
          answers: ["fatality"],
          explanation:
            "Paragraph C says DELAG carried over 34,000 passengers without a single fatality.",
          type: "Summary completion",
        },
        {
          question:
            "Crossing the Atlantic by Hindenburg took less than half as long as on the fastest ______. (NO MORE THAN TWO WORDS)",
          answers: ["ships"],
          explanation:
            "Paragraph D says a transatlantic crossing took less than half the time required by the fastest ships.",
          type: "Summary completion",
        },
      ],
    },
  },
];
