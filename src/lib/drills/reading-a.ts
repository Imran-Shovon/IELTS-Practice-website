import type { Exercise } from "../practice";

export const readingA: Exercise[] = [
  {
    key: "r-a1",
    title: "Reading: vertical farming",
    skill: "reading",
    testType: "academic",
    minutes: 11,
    content: {
      passage:
        "The uncertain economics of vertical farming\n\nA. Vertical farms grow crops in stacked layers inside closed buildings, using LED lighting and nutrient solutions instead of soil and sunlight. Supporters argue that such facilities can be located close to urban consumers, reducing transport distances and allowing harvests throughout the year regardless of the weather. Since around 2015, investors have put several billion dollars into the sector, and some of the larger operations now supply supermarkets in North America, Europe and East Asia.\n\nB. Yet the financial record of the industry has been mixed. Between 2022 and 2023, a number of well-funded companies in the United States and Europe either filed for bankruptcy or closed sites. Analysts generally point to energy as the decisive factor. Because all of the light must be produced artificially, electricity can account for between a quarter and a third of operating costs, and the sharp rise in European power prices after 2021 left several firms unable to cover their expenses. Labour is the second largest cost, although automated seeding and harvesting systems have reduced it in newer facilities.\n\nC. Crop choice also shapes profitability. Leafy greens, herbs and microgreens dominate production because they grow quickly, are almost entirely edible and command relatively high prices per kilogram. Staple crops such as wheat or rice, by contrast, would be uneconomic: one widely cited estimate suggested that a loaf of bread made from vertically farmed wheat might cost more than twenty dollars. Strawberries and tomatoes are being trialled, but fruiting plants require more light and longer growing cycles.\n\nD. Advocates emphasise advantages that are harder to price. Vertical farms may use as little as five per cent of the water required by conventional fields, since moisture is recaptured and recycled, and they typically need no pesticides. Produce can reach shops within a day of harvest, which may extend its shelf life and reduce food waste. Whether consumers are willing to pay a premium for these benefits over the long term, however, remains unclear.\n\nE. Some economists suggest that the sector's future depends less on technology than on location. In places where farmland is scarce and imports are costly, such as Singapore or the Gulf states, governments have offered subsidies to support domestic production for reasons of food security. In regions with abundant land and cheap field-grown vegetables, vertical farms may struggle to compete unless renewable electricity becomes considerably cheaper.",
      questions: [
        {
          question:
            "Electricity makes up more than half of a vertical farm's running costs. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["false"],
          explanation:
            "Paragraph B says electricity accounts for between a quarter and a third of operating costs, not more than half.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Automated harvesting has improved the quality of crops grown in newer vertical farms. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["not given"],
          explanation:
            "Paragraph B only says automation reduced labour costs; crop quality is never mentioned.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Vertical farms do not usually require chemicals to control pests. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["true"],
          explanation:
            "Paragraph D states that vertical farms typically need no pesticides.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Which paragraph mentions public financial support for growing food indoors? Write A, B, C, D or E.",
          answers: ["e"],
          explanation:
            "Paragraph E says governments in Singapore and the Gulf states have offered subsidies.",
          type: "Matching information",
        },
        {
          question:
            "Which paragraph gives an estimated price for a product made from a staple crop? Write A, B, C, D or E.",
          answers: ["c"],
          explanation:
            "Paragraph C cites an estimate that vertically farmed bread might cost more than twenty dollars a loaf.",
          type: "Matching information",
        },
        {
          question:
            "According to paragraph C, leafy greens are widely grown in vertical farms because they\nA. need less light than other crops\nB. grow fast and sell for relatively high prices\nC. are easy to transport long distances\nD. are popular with supermarkets in East Asia\nWrite A, B, C or D.",
          answers: ["b"],
          explanation:
            "Paragraph C says leafy greens grow quickly and command relatively high prices per kilogram.",
          type: "Multiple choice",
        },
        {
          question:
            "Complete using NO MORE THAN TWO WORDS: Because produce reaches shops so quickly, it may have a longer _____.",
          answers: ["shelf life", "shelf-life"],
          explanation:
            "Paragraph D says fast delivery may extend the produce's shelf life.",
          type: "Sentence completion",
        },
      ],
    },
  },
  {
    key: "r-a2",
    title: "Reading: disappearing languages",
    skill: "reading",
    testType: "academic",
    minutes: 11,
    content: {
      passage:
        "Why languages fall silent\n\nA. Of the roughly 7,000 languages spoken in the world today, linguists estimate that around 40 per cent are endangered, and some projections suggest that half could cease to be spoken by the end of this century. A language is generally considered endangered when children no longer acquire it as their first language at home. Many of the most threatened languages have fewer than a thousand speakers, most of whom are elderly.\n\nB. Popular accounts often attribute language loss to globalisation and the spread of English, but researchers caution that the picture is more complicated. In many regions, speakers shift not to a global language but to a dominant regional or national one, such as Swahili in East Africa or Mandarin in parts of southern China. A study published in 2022, which examined more than 6,500 languages, found that the factor most strongly associated with endangerment was the number of years of schooling children received, presumably because formal education is usually delivered in a national language. Road density, which indicates contact between communities, was also a significant predictor.\n\nC. Economic pressures play a central role. When younger people migrate to cities in search of work, they often need a different language to find employment, and parents may decide that passing on their heritage language offers few practical benefits. In this sense, language shift is frequently a rational choice made by families rather than something imposed directly. Nevertheless, historical policies have sometimes been coercive: in several countries, children were punished for speaking indigenous languages at boarding schools during the twentieth century.\n\nD. The loss of a language is not only a cultural concern. Linguists argue that each language encodes particular ways of classifying the natural world; some indigenous plant names, for instance, reflect detailed knowledge of medicinal properties that has not been recorded elsewhere. When the last fluent speakers die, such knowledge may disappear with them.\n\nE. Efforts to revive languages have had varied results. Hebrew, which had not been used as an everyday spoken language for many centuries, was successfully revived in the late nineteenth and twentieth centuries, and Welsh has stabilised partly as a result of compulsory teaching in schools. Programmes known as 'language nests', in which pre-school children are immersed in the heritage language, began among Maori communities in New Zealand in the 1980s and have since been adopted elsewhere. However, experts note that revival is rarely achieved without strong community commitment and long-term funding.",
      questions: [
        {
          question:
            "A language is regarded as endangered once children stop learning it as their first language at home. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["true"],
          explanation:
            "Paragraph A gives exactly this definition of an endangered language.",
          type: "True / False / Not Given",
        },
        {
          question:
            "The 2022 study found that road density was the factor most closely linked to endangerment. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["false"],
          explanation:
            "Paragraph B says years of schooling was the strongest factor; road density was only 'also' significant.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Welsh has more speakers today than it had a hundred years ago. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["not given"],
          explanation:
            "Paragraph E only says Welsh has stabilised; no speaker numbers are compared over time.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Which paragraph describes a type of knowledge that could be lost along with a language? Write A, B, C, D or E.",
          answers: ["d"],
          explanation:
            "Paragraph D refers to knowledge of medicinal plants encoded in indigenous plant names.",
          type: "Matching information",
        },
        {
          question:
            "Which paragraph mentions children being punished for using their own language? Write A, B, C, D or E.",
          answers: ["c"],
          explanation:
            "Paragraph C notes children were punished for speaking indigenous languages at boarding schools.",
          type: "Matching information",
        },
        {
          question:
            "According to paragraph C, why do many parents stop passing on their heritage language?\nA. The law forbids them to use it.\nB. They see little practical advantage in it.\nC. Schools refuse to teach it.\nD. They have moved to another country.\nWrite A, B, C or D.",
          answers: ["b"],
          explanation:
            "Paragraph C says parents may decide the heritage language offers few practical benefits.",
          type: "Multiple choice",
        },
        {
          question:
            "Complete using ONE WORD ONLY: Immersion programmes for young children, called language _____, started in New Zealand.",
          answers: ["nests", "nest"],
          explanation:
            "Paragraph E describes 'language nests' beginning among Maori communities in the 1980s.",
          type: "Sentence completion",
        },
      ],
    },
  },
  {
    key: "r-a3",
    title: "Reading: the bicycle",
    skill: "reading",
    testType: "academic",
    minutes: 11,
    content: {
      passage:
        "From running machine to mass transport: the bicycle\n\nA. The earliest ancestor of the bicycle is usually credited to Karl Drais, a German civil servant, who in 1817 demonstrated a two-wheeled wooden machine that riders propelled by pushing their feet against the ground. Some historians have linked the invention to a series of failed harvests following the eruption of Mount Tambora in 1815, which left horses in short supply, although this connection remains speculative. The 'running machine', as it was called, enjoyed brief popularity among wealthy young men but was soon banned from pavements in several cities.\n\nB. Pedals were added in France in the 1860s, attached directly to the front wheel. Because each turn of the pedals produced only one turn of the wheel, manufacturers increased the size of the front wheel to achieve greater speed, leading to the 'high-wheeler' of the 1870s, whose front wheel could exceed 1.5 metres in diameter. These machines were fast but dangerous: a sudden stop could throw the rider forward over the handlebars, and they were ridden mainly by athletic young men.\n\nC. The decisive change came in the mid-1880s with the so-called safety bicycle, which had two wheels of similar size and a chain driving the rear wheel. Combined with the pneumatic tyre, patented by John Boyd Dunlop in 1888, this design made cycling more comfortable and accessible. By the mid-1890s, a 'bicycle boom' was under way in Europe and North America, with hundreds of manufacturers competing for customers. As mass production lowered prices, the bicycle gradually ceased to be a luxury and became affordable for many clerks and skilled workers.\n\nD. The social effects were considerable. Cycling gave many women a new degree of independent mobility, and it encouraged changes in clothing, as long skirts were impractical on a bicycle. Some commentators of the time argued that cycling was unsuitable for women, but these objections gradually faded. The bicycle also allowed workers to live further from factories, and cyclists' demand for smooth surfaces contributed to campaigns for better roads, which were later used by motorists.\n\nE. In the twentieth century, the car displaced the bicycle in many Western countries, but cycling remained central to transport in much of Asia. China, for example, was once described as the 'kingdom of bicycles'. More recently, concerns about congestion and emissions have prompted cities such as Copenhagen and Paris to invest heavily in cycle lanes, and electric bicycles now account for a growing share of sales.",
      questions: [
        {
          question:
            "Riders moved Drais's machine by pushing on the ground with their feet. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["true"],
          explanation:
            "Paragraph A says riders propelled it by pushing their feet against the ground.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Historians agree that a shortage of horses led to the invention of the running machine. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["false"],
          explanation:
            "Paragraph A says only some historians make this link and that it remains speculative.",
          type: "True / False / Not Given",
        },
        {
          question:
            "High-wheelers were cheaper to produce than safety bicycles. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["not given"],
          explanation:
            "Paragraphs B and C compare safety and comfort, but production costs are never mentioned.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Which paragraph mentions an effect of cycling on what people wore? Write A, B, C, D or E.",
          answers: ["d"],
          explanation:
            "Paragraph D says cycling encouraged changes in clothing because long skirts were impractical.",
          type: "Matching information",
        },
        {
          question:
            "Which paragraph explains why front wheels became larger? Write A, B, C, D or E.",
          answers: ["b"],
          explanation:
            "Paragraph B says front wheels were enlarged because one pedal turn gave only one wheel turn.",
          type: "Matching information",
        },
        {
          question:
            "The safety bicycle was different from the high-wheeler because it\nA. had pedals fixed to the front wheel\nB. had two wheels of roughly equal size\nC. was invented by John Boyd Dunlop\nD. was made mainly of wood\nWrite A, B, C or D.",
          answers: ["b"],
          explanation:
            "Paragraph C says the safety bicycle had two wheels of similar size and a chain to the rear wheel.",
          type: "Multiple choice",
        },
        {
          question:
            "Complete using NO MORE THAN TWO WORDS: Cyclists' need for smooth surfaces supported campaigns for _____, which drivers later used.",
          answers: ["better roads", "roads"],
          explanation:
            "Paragraph D says demand for smooth surfaces contributed to campaigns for better roads later used by motorists.",
          type: "Summary completion",
        },
      ],
    },
  },
  {
    key: "r-a4",
    title: "Reading: honeybee navigation",
    skill: "reading",
    testType: "academic",
    minutes: 12,
    content: {
      passage:
        "How honeybees find their way\n\nA. Honeybee foragers regularly fly several kilometres from the hive in search of nectar and pollen, yet they return with remarkable accuracy. Since the early twentieth century, researchers have tried to explain how an insect with a brain of fewer than one million neurons achieves this. The Austrian scientist Karl von Frisch, who shared the Nobel Prize in 1973, showed that bees use the sun as a compass and can compensate for its movement across the sky over the course of the day.\n\nB. Von Frisch is best known, however, for decoding the 'waggle dance'. A forager returning from a rich food source performs a figure-of-eight run on the vertical surface of the comb. The angle of the central waggle run relative to vertical corresponds to the direction of the food relative to the sun, while the duration of the waggle indicates distance. Other bees follow the dancer and then fly out to the location. For several decades, some researchers doubted that recruits actually used the information in the dance rather than following scent, but experiments in the 1990s using robotic bees and, later, radar tracking largely settled the debate in von Frisch's favour.\n\nC. Bees do not rely on the sun alone. When the sky is overcast, they can detect patterns of polarised light invisible to humans, using specialised regions of their compound eyes. Distance, meanwhile, appears to be measured by 'optic flow', the rate at which images move across the eye during flight. In one well-known experiment, bees trained to fly through a narrow tunnel lined with patterns overestimated the distance they had travelled, because the nearby walls produced rapid image motion.\n\nD. Radar studies conducted since the early 2000s have suggested that bees may possess something like a cognitive map. Bees captured at a feeder and released at an unfamiliar site were able, after an initial search, to fly directly back to the hive or to the feeder. However, some scientists argue that the results can be explained by the bees recognising landmarks rather than by a true map, and the question remains contested.\n\nE. This research has practical implications. Pesticides known as neonicotinoids have been shown in some field trials to reduce the proportion of foragers that successfully return home, possibly because they impair navigation. Engineers have also drawn on the bee's use of optic flow when designing guidance systems for small flying robots.",
      questions: [
        {
          question:
            "Von Frisch showed that bees adjust for the sun's changing position during the day. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["true"],
          explanation:
            "Paragraph A says bees compensate for the sun's movement across the sky over the day.",
          type: "True / False / Not Given",
        },
        {
          question:
            "The length of the waggle run tells other bees which direction to fly. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["false"],
          explanation:
            "Paragraph B says the angle shows direction, while the duration of the waggle indicates distance.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Neonicotinoids are now banned in most countries. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["not given"],
          explanation:
            "Paragraph E describes the effects of neonicotinoids but says nothing about bans.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Which paragraph describes a disagreement about whether bees have a mental map of their surroundings? Write A, B, C, D or E.",
          answers: ["d"],
          explanation:
            "Paragraph D says some scientists explain the radar results by landmark recognition, so the question remains contested.",
          type: "Matching information",
        },
        {
          question:
            "How do bees find their direction when clouds hide the sun?\nA. by following the scent of other bees\nB. by recognising landmarks only\nC. by detecting patterns of polarised light\nD. by measuring optic flow\nWrite A, B, C or D.",
          answers: ["c"],
          explanation:
            "Paragraph C says that under an overcast sky bees detect patterns of polarised light.",
          type: "Multiple choice",
        },
        {
          question:
            "Complete using ONE WORD ONLY: Bees judge distance from how quickly _____ move across their eyes as they fly.",
          answers: ["images", "image"],
          explanation:
            "Paragraph C defines optic flow as the rate at which images move across the eye during flight.",
          type: "Sentence completion",
        },
        {
          question:
            "Complete using NO MORE THAN TWO WORDS: Ideas from bee navigation have been used in guidance systems for small _____.",
          answers: ["flying robots", "robots"],
          explanation:
            "Paragraph E says engineers used optic flow when designing guidance systems for small flying robots.",
          type: "Sentence completion",
        },
      ],
    },
  },
  {
    key: "r-a5",
    title: "Reading: procrastination",
    skill: "reading",
    testType: "academic",
    minutes: 11,
    content: {
      passage:
        "The psychology of putting things off\n\nA. Procrastination is commonly defined by psychologists as the voluntary delay of an intended action despite expecting to be worse off as a result. Surveys suggest that around 20 per cent of adults regard themselves as chronic procrastinators, and estimates among university students are considerably higher, with some studies reporting figures above 70 per cent. Importantly, researchers distinguish procrastination from strategic delay, such as postponing a decision until more information is available.\n\nB. For many years, procrastination was treated primarily as a problem of time management: people were thought to delay because they planned poorly or misjudged how long tasks would take. More recent research, however, has emphasised the role of emotion. According to this view, people put off tasks that provoke negative feelings such as boredom, anxiety or self-doubt, and the delay provides short-term relief. The psychologist Timothy Pychyl has described procrastination as giving priority to 'short-term mood repair' over long-term goals.\n\nC. Personality research has linked procrastination most consistently to low conscientiousness, and in particular to impulsiveness. A meta-analysis published in 2007 found only weak links with perfectionism, contradicting the popular belief that perfectionists are especially likely to procrastinate. Some evidence also suggests that people tend to see their future selves almost as strangers, which may make it easier to leave unpleasant work for 'someone else' to complete.\n\nD. The consequences can be significant. Students who procrastinate tend to obtain lower grades, although the size of the effect varies between studies. A longitudinal study of Swedish university students found that higher procrastination scores were associated with later symptoms of stress and poorer sleep quality, though the authors noted that this does not prove that procrastination caused these problems. It is possible, for instance, that people who are already under strain find it harder to begin demanding tasks. Researchers have also observed that habitual procrastinators are less likely to seek medical help promptly, which may affect their health over time.\n\nE. Several interventions show promise. Breaking large tasks into smaller, concrete steps appears to reduce the emotional burden of starting. 'Implementation intentions', which are specific plans stating when and where an action will be carried out, have been found to increase follow-through. There is also evidence that self-forgiveness helps: in one study, students who forgave themselves for procrastinating before a first exam delayed less when studying for the next one.",
      questions: [
        {
          question:
            "Postponing a decision in order to gather more information is considered a type of procrastination. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["false"],
          explanation:
            "Paragraph A says researchers distinguish procrastination from this kind of strategic delay.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Men are more likely to procrastinate than women. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["not given"],
          explanation:
            "Paragraph A gives figures for adults and students, but no comparison between men and women.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Students who forgave themselves for delaying before one exam put off studying less for the following one. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["true"],
          explanation:
            "Paragraph E reports that self-forgiving students delayed less when studying for the next exam.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Which paragraph describes a change in how researchers explain procrastination? Write A, B, C, D or E.",
          answers: ["b"],
          explanation:
            "Paragraph B describes a shift from a time-management explanation to an emotional one.",
          type: "Matching information",
        },
        {
          question:
            "What does the writer say about the Swedish study?\nA. It proved that procrastination causes stress.\nB. It linked procrastination with poorer sleep later on.\nC. It found that procrastination had no effect on grades.\nD. It was a meta-analysis of earlier research.\nWrite A, B, C or D.",
          answers: ["b"],
          explanation:
            "Paragraph D says higher procrastination scores were associated with later poorer sleep, without proving cause.",
          type: "Multiple choice",
        },
        {
          question:
            "Complete using ONE WORD ONLY: Procrastination is most reliably associated with a low level of _____.",
          answers: ["conscientiousness"],
          explanation:
            "Paragraph C links procrastination most consistently to low conscientiousness.",
          type: "Sentence completion",
        },
        {
          question:
            "Complete using NO MORE THAN TWO WORDS: Plans that state exactly when and where a task will be done are known as _____.",
          answers: ["implementation intentions"],
          explanation:
            "Paragraph E names these specific plans 'implementation intentions'.",
          type: "Sentence completion",
        },
      ],
    },
  },
  {
    key: "r-a6",
    title: "Reading: desalination",
    skill: "reading",
    testType: "academic",
    minutes: 11,
    content: {
      passage:
        "Desalination and the search for water security\n\nA. Desalination, the removal of salt from seawater or brackish groundwater, has expanded rapidly over the past three decades. There are now more than 20,000 desalination plants worldwide, with a combined capacity of roughly 100 million cubic metres per day. The Middle East and North Africa account for nearly half of this capacity, and countries such as Saudi Arabia, the United Arab Emirates and Israel depend on desalinated water for a large share of their municipal supply.\n\nB. Early plants relied mainly on thermal distillation, in which seawater is heated and the vapour condensed. Since the 2000s, however, reverse osmosis has become the dominant technology. In this process, seawater is forced at high pressure through semi-permeable membranes that allow water molecules to pass but block most dissolved salts. Improvements in membrane design and energy-recovery devices have reduced the electricity required per cubic metre by more than half since the 1990s, making the water considerably cheaper.\n\nC. Despite these gains, desalination remains energy-intensive compared with most conventional sources, such as treating river water or pumping groundwater, and energy typically represents the largest single element of its running costs. Where electricity is generated from fossil fuels, the process contributes to greenhouse gas emissions. Several new plants in Australia and the Gulf have been linked to solar or wind power, although it is not yet clear whether renewable sources can supply large plants continuously without storage.\n\nD. A further concern is brine, the highly concentrated salt solution left over after treatment. For every litre of fresh water produced, plants generate on average about one and a half litres of brine, which is usually discharged back into the sea. If it is not adequately diluted, brine can sink and accumulate on the seabed, reducing oxygen levels and harming marine organisms. Researchers are investigating ways to extract valuable minerals, such as lithium and magnesium, from brine, but these methods are not yet commercially viable on a large scale.\n\nE. Water experts generally argue that desalination should be seen as one part of a broader strategy rather than a complete solution. Reducing leakage from pipes, recycling wastewater and encouraging more efficient irrigation are often cheaper ways to increase supply. Nevertheless, for coastal cities facing prolonged drought, desalination offers a source of water that does not depend on rainfall, which explains why governments have continued to invest in it.",
      questions: [
        {
          question:
            "Reverse osmosis has replaced heating seawater as the main method of desalination. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["true"],
          explanation:
            "Paragraph B says early plants used thermal distillation but reverse osmosis has been dominant since the 2000s.",
          type: "True / False / Not Given",
        },
        {
          question:
            "The energy needed to produce one cubic metre of desalinated water has increased since the 1990s. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["false"],
          explanation:
            "Paragraph B says the electricity required per cubic metre has fallen by more than half since the 1990s.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Israel produces more desalinated water than Saudi Arabia. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["not given"],
          explanation:
            "Paragraph A names both countries but gives no figures comparing their output.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Which paragraph mentions attempts to obtain useful materials from a waste product? Write A, B, C, D or E.",
          answers: ["d"],
          explanation:
            "Paragraph D describes research into extracting lithium and magnesium from brine.",
          type: "Matching information",
        },
        {
          question:
            "What do water experts generally believe about desalination?\nA. It should replace wastewater recycling.\nB. It is the cheapest way to increase water supply.\nC. It should be combined with other approaches.\nD. It is unsuitable for coastal cities.\nWrite A, B, C or D.",
          answers: ["c"],
          explanation:
            "Paragraph E says experts see desalination as one part of a broader strategy, not a complete solution.",
          type: "Multiple choice",
        },
        {
          question:
            "Complete using ONE WORD ONLY: In reverse osmosis, seawater is pushed through _____ that hold back most of the salt.",
          answers: ["membranes", "membrane"],
          explanation:
            "Paragraph B says seawater is forced through semi-permeable membranes that block dissolved salts.",
          type: "Sentence completion",
        },
        {
          question:
            "Complete using ONE WORD ONLY: Brine that is poorly diluted can lower the amount of _____ on the seabed and harm sea life.",
          answers: ["oxygen"],
          explanation:
            "Paragraph D says undiluted brine can accumulate on the seabed, reducing oxygen levels.",
          type: "Sentence completion",
        },
      ],
    },
  },
];
