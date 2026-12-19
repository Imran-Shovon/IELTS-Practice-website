import type { Exercise } from "../practice";

// Full-length Passage 1 drills: factual, descriptive texts with
// 13 questions each (TRUE/FALSE/NOT GIVEN + completion), as in the real test.
export const readingP1: Exercise[] = [
  {
    key: "r-p1-1",
    title: "Reading: history of the umbrella",
    skill: "reading",
    testType: "academic",
    minutes: 20,
    content: {
      passage:
        "Questions 1–6: Do the following statements agree with the information in the passage? Write TRUE, FALSE or NOT GIVEN. Questions 7–13: Complete the notes below. Choose ONE WORD ONLY from the passage for each answer.\n\nA short history of the umbrella\n\nA. Today the umbrella is so ordinary that few people give it a second thought, yet for most of its long history it was neither cheap nor intended for protection against rain. The earliest evidence comes from the ancient civilisations of Egypt and Mesopotamia, where carvings dating back more than 3,000 years show servants holding shades over the heads of kings and nobles. These early devices were designed to keep off the sun, not the rain, and they functioned mainly as symbols of rank. In some societies, the number of shades carried in a procession indicated the importance of the person walking beneath them.\n\nB. It was in China that the umbrella first became a practical tool against wet weather. Chinese craftsmen are believed to have produced collapsible frames as early as the fourth century BC, and they later discovered that coating paper or silk with wax and lacquer made the canopy waterproof. Bamboo was the preferred material for the handle and ribs because it was light, strong and widely available. Chinese records also show that, for centuries, the colour and decoration of an umbrella could reveal the social position of its owner, with certain colours reserved for the imperial family. From China, the design spread to Korea and Japan, where oiled-paper umbrellas remain a traditional craft and are still used in some festivals and tea ceremonies.\n\nC. In ancient Greece and Rome, sunshades were carried mainly by wealthy women, and it was considered unusual for a man to be seen with one. After the fall of the Roman Empire, the umbrella almost disappeared from Western Europe for several centuries, surviving mostly in religious ceremonies, where a canopy might be held over a bishop or a sacred object. It was only in the sixteenth century that it returned to everyday life, first in Italy and then in France, where fashionable ladies used small parasols made of silk. These were decorative items with heavy frames of wood or whalebone, and some weighed several kilograms. Their purpose was as much to display wealth as to provide shade.\n\nD. The man most often credited with making the rain umbrella acceptable in Britain is Jonas Hanway, a merchant and travel writer who had seen umbrellas in Persia. From the 1750s onwards, he regularly carried one through the streets of London, and for many years he was mocked by passers-by. His most hostile critics were the drivers of hired coaches, who earned much of their income on rainy days and feared that umbrellas would reduce demand for their services. Some are said to have deliberately driven through puddles to splash him. By the time Hanway died in 1786, however, umbrellas had become a common sight, and for a period they were even known in Britain as \"Hanways\".\n\nE. During the nineteenth century, the umbrella became an industrial product. Before this, umbrella makers had worked largely in small workshops, producing each item by hand. In 1830, one of the first shops devoted entirely to umbrellas opened in London, and it continues to trade today. A more important change came in 1852, when the English manufacturer Samuel Fox introduced a frame with ribs made of steel. Fox had found a use for surplus steel originally intended for women's corsets, and his design was both lighter and stronger than the whalebone frames it replaced. Steel ribs also allowed mass production, which brought prices down so that ordinary workers, not only the wealthy, could afford an umbrella.\n\nF. The twentieth century brought further improvements in convenience. In 1928, the inventor Hans Haupt developed a pocket umbrella with a telescopic shaft that could be folded to a fraction of its open length. After the Second World War, cotton and silk canopies were gradually replaced by nylon, which dried quickly and did not rot. Automatic opening mechanisms, operated by a button on the handle, also became common in the second half of the century. More recently, designers have experimented with aerodynamic shapes intended to resist strong winds, as well as canopies that change colour when wet.\n\nG. Despite these advances, the basic structure of the umbrella has changed little in a thousand years: a central shaft, a set of hinged ribs and a flexible cover. Estimates suggest that more than a billion umbrellas are now sold worldwide every year, most of them manufactured in China. Many are cheaply made and quickly discarded, which has led some environmental groups to call for more durable designs and for repair services similar to those that existed in European cities a century ago. Some cities have even introduced umbrella-sharing schemes, in which umbrellas can be borrowed at one station and returned at another.",
      questions: [
        {
          question:
            "The first umbrellas were mainly used to protect people from rain. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["false"],
          explanation:
            "Paragraph A says the early devices were designed to keep off the sun, not the rain.",
          type: "True / False / Not Given",
        },
        {
          question:
            "In some ancient societies, a more important person was accompanied by a greater number of shades. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["true"],
          explanation:
            "Paragraph A states that the number of shades carried in a procession indicated the importance of the person beneath them.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Umbrellas reached Korea at the same time as collapsible frames were first made in China. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["not given"],
          explanation:
            "Paragraph B says the design spread to Korea and Japan but gives no date for when this happened.",
          type: "True / False / Not Given",
        },
        {
          question:
            "In ancient Rome, it was normal for men to carry sunshades. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["false"],
          explanation:
            "Paragraph C says it was considered unusual for a man to be seen with a sunshade.",
          type: "True / False / Not Given",
        },
        {
          question:
            "London coach drivers believed that umbrellas would cause them to lose business. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["true"],
          explanation:
            "Paragraph D says the coach drivers feared umbrellas would reduce demand for their services.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Jonas Hanway earned money by selling umbrellas to the public. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["not given"],
          explanation:
            "Paragraph D describes Hanway carrying an umbrella and being mocked, but never mentions him selling umbrellas.",
          type: "True / False / Not Given",
        },
        {
          question:
            "The umbrella as an industrial product. 1830: a London ________ devoted only to umbrellas opened and is still trading. Write ONE WORD ONLY.",
          answers: ["shop"],
          explanation:
            "Paragraph E says one of the first shops devoted entirely to umbrellas opened in London in 1830.",
          type: "Note completion",
        },
        {
          question:
            "1852: Samuel Fox introduced ribs made of ________. Write ONE WORD ONLY.",
          answers: ["steel"],
          explanation:
            "Paragraph E says Samuel Fox introduced a frame with ribs made of steel.",
          type: "Note completion",
        },
        {
          question:
            "The material Fox used was left over from the production of ________. Write ONE WORD ONLY.",
          answers: ["corsets", "corset"],
          explanation:
            "Paragraph E says Fox used surplus steel originally intended for women's corsets.",
          type: "Note completion",
        },
        {
          question:
            "His frames were lighter and stronger than earlier ones made of ________. Write ONE WORD ONLY.",
          answers: ["whalebone"],
          explanation:
            "Paragraph E says his design was lighter and stronger than the whalebone frames it replaced.",
          type: "Note completion",
        },
        {
          question:
            "Mass production led to lower ________, so ordinary workers could buy umbrellas. Write ONE WORD ONLY.",
          answers: ["prices", "price"],
          explanation:
            "Paragraph E says mass production brought prices down so ordinary workers could afford an umbrella.",
          type: "Note completion",
        },
        {
          question:
            "1928: Hans Haupt designed a pocket umbrella with a ________ shaft. Write ONE WORD ONLY.",
          answers: ["telescopic"],
          explanation:
            "Paragraph F says Haupt's pocket umbrella had a telescopic shaft.",
          type: "Note completion",
        },
        {
          question:
            "After the Second World War, canopies began to be made of ________, which dried fast. Write ONE WORD ONLY.",
          answers: ["nylon"],
          explanation:
            "Paragraph F says cotton and silk canopies were replaced by nylon, which dried quickly and did not rot.",
          type: "Note completion",
        },
      ],
    },
  },
  {
    key: "r-p1-2",
    title: "Reading: making and recycling glass",
    skill: "reading",
    testType: "academic",
    minutes: 20,
    content: {
      passage:
        "Questions 1–6: Do the following statements agree with the information in the passage? Write TRUE, FALSE or NOT GIVEN. Questions 7–13: Complete the notes below. Choose ONE WORD ONLY from the passage for each answer.\n\nGlass: from sand to bottle and back again\n\nA. Glass is one of the oldest materials manufactured by humans, and one of the most widely used. Archaeologists have found glass beads in Mesopotamia that date from around 3500 BC, although for many centuries glass objects were small, costly and produced in limited quantities. Early glass was often coloured and opaque, and it was valued in a similar way to precious stones. The major breakthrough came in the first century BC, when craftsmen on the eastern coast of the Mediterranean discovered that a bubble of molten glass could be inflated by blowing through a hollow tube. Glassblowing made it possible to create thin-walled containers quickly, and within a few generations glass vessels were in everyday use across the Roman Empire.\n\nB. The basic recipe has changed surprisingly little since then. The main ingredient is silica, usually in the form of sand, which makes up around 70 per cent of ordinary window and bottle glass. Pure silica, however, melts only at temperatures above 1,700°C, which are extremely expensive to reach. Manufacturers therefore add soda ash, or sodium carbonate, which lowers the melting point considerably. Because soda on its own would produce glass that dissolves slowly in water, limestone is also added to make the finished material stable and durable. Small amounts of other substances may be included to change the colour: iron compounds, for example, give glass a green tint.\n\nC. In a modern factory, the raw materials are weighed, mixed and fed into a furnace, where they are heated to about 1,500°C until they form a thick, glowing liquid. The furnace usually runs continuously, day and night, for many years, because allowing it to cool down and restarting it would be costly and could damage its walls. To make bottles and jars, this liquid is cut into measured lumps known as gobs, each of which drops into a metal mould. Compressed air is then used to force the glass against the sides of the mould, giving the container its final shape. Machines operating in this way can produce several hundred bottles per minute.\n\nD. Freshly shaped glass cannot simply be left to cool. If the outer surface hardens faster than the inside, stresses develop within the material, and the object may crack later. For this reason, newly formed containers pass through a long oven called a lehr, where they are reheated and then cooled slowly and evenly over a period that may last up to an hour. This process, known as annealing, greatly increases the strength of the finished product. Glass that has not been annealed properly may shatter when exposed to a sudden change in temperature.\n\nE. Flat glass for windows is produced differently. Until the mid-twentieth century, sheets had to be ground and polished by hand or machine to remove distortions, which was slow and wasteful. In the 1950s, the British engineer Alastair Pilkington developed the float process, in which molten glass is poured onto a bath of liquid tin. The glass spreads out across the surface of the metal and forms a perfectly level sheet without any need for polishing. Today, most of the world's window glass is manufactured using this method. The float method took seven years to perfect and was later made available to other manufacturers under licence.\n\nF. One of the great advantages of glass is that it can be recycled repeatedly without any loss of quality. Used containers are collected, sorted by colour, and crushed into small fragments known as cullet. Colour sorting is essential because clear glass, the most valuable type, can be made only from clear cullet. Before melting, the cullet must also be cleaned of contaminants such as labels, metal caps and ceramics. Ceramics are a particular problem: a cup or plate placed in a recycling bin does not melt at the same temperature as glass and can leave solid flaws that ruin an entire batch.\n\nG. Recycling brings significant energy savings. Cullet melts at a lower temperature than the raw materials, and industry estimates suggest that each 10 per cent of cullet added to a furnace reduces energy consumption by around 3 per cent. Using recycled glass also reduces the amount of sand that has to be extracted and cuts carbon dioxide emissions, since less limestone and soda ash must be heated. Recycling rates vary widely between countries: some northern European nations recover more than 90 per cent of their glass containers, while rates in other parts of the world remain well below half. In many countries, glass is collected through bottle banks in public places, while others rely on deposit schemes, in which consumers pay a small extra charge that is refunded when the empty bottle is returned.",
      questions: [
        {
          question:
            "The glass beads found in Mesopotamia are older than the technique of glassblowing. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["true"],
          explanation:
            "Paragraph A dates the beads to around 3500 BC and the discovery of glassblowing to the first century BC.",
          type: "True / False / Not Given",
        },
        {
          question:
            "The first glassblowers were trained in workshops run by the Roman government. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["not given"],
          explanation:
            "Paragraph A says where glassblowing was discovered and that glass spread across the Roman Empire, but says nothing about how glassblowers were trained.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Sand makes up less than half of ordinary bottle glass. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["false"],
          explanation:
            "Paragraph B says silica, usually sand, makes up around 70 per cent of ordinary window and bottle glass.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Glass made with soda but without limestone would gradually break down in water. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["true"],
          explanation:
            "Paragraph B says soda on its own would produce glass that dissolves slowly in water, so limestone is added.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Most bottles sold today are made from green glass. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["not given"],
          explanation:
            "Paragraph B only says iron compounds give glass a green tint; it gives no information about how common green bottles are.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Bottle-making machines can produce only a few dozen bottles each minute. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["false"],
          explanation:
            "Paragraph C says such machines can produce several hundred bottles per minute.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Cooling and strengthening: if glass cools unevenly, ________ form inside it and may cause cracks. Write ONE WORD ONLY.",
          answers: ["stresses", "stress"],
          explanation:
            "Paragraph D says that if the outer surface hardens faster than the inside, stresses develop and the object may crack.",
          type: "Note completion",
        },
        {
          question:
            "New containers are reheated and slowly cooled in an oven called a ________. Write ONE WORD ONLY.",
          answers: ["lehr"],
          explanation:
            "Paragraph D says newly formed containers pass through a long oven called a lehr.",
          type: "Note completion",
        },
        {
          question:
            "Window glass: in the float process, molten glass is poured onto liquid ________. Write ONE WORD ONLY.",
          answers: ["tin"],
          explanation:
            "Paragraph E says molten glass is poured onto a bath of liquid tin.",
          type: "Note completion",
        },
        {
          question:
            "This method produces a level sheet with no need for ________. Write ONE WORD ONLY.",
          answers: ["polishing"],
          explanation:
            "Paragraph E says the glass forms a perfectly level sheet without any need for polishing.",
          type: "Note completion",
        },
        {
          question:
            "Recycling: used glass is crushed into fragments known as ________. Write ONE WORD ONLY.",
          answers: ["cullet"],
          explanation:
            "Paragraph F says used containers are crushed into small fragments known as cullet.",
          type: "Note completion",
        },
        {
          question:
            "Items such as cups and plates are a problem because ________ do not melt at the same temperature as glass. Write ONE WORD ONLY.",
          answers: ["ceramics", "ceramic"],
          explanation:
            "Paragraph F says ceramics are a particular problem because they do not melt at the same temperature as glass.",
          type: "Note completion",
        },
        {
          question:
            "Each 10 per cent of cullet added to a furnace cuts ________ use by about 3 per cent. Write ONE WORD ONLY.",
          answers: ["energy"],
          explanation:
            "Paragraph G says each 10 per cent of cullet reduces energy consumption by around 3 per cent.",
          type: "Note completion",
        },
      ],
    },
  },
  {
    key: "r-p1-3",
    title: "Reading: the Arctic tern",
    skill: "reading",
    testType: "academic",
    minutes: 20,
    content: {
      passage:
        "Questions 1–6: Do the following statements agree with the information in the passage? Write TRUE, FALSE or NOT GIVEN. Questions 7–13: Complete the sentences below. Choose NO MORE THAN TWO WORDS from the passage for each answer.\n\nThe Arctic tern: a life spent chasing summer\n\nA. The Arctic tern is a slender seabird with pale grey wings, a black cap and a bright red bill. Adults weigh only around 100 grams, little more than a large bar of chocolate, and have a wingspan of roughly 75 centimetres. Its tail is long and deeply forked, which once earned the tern the nickname \"sea swallow\". Yet this small bird is famous for undertaking the longest regular migration of any animal on Earth, travelling each year between its breeding grounds in the Arctic and its feeding areas off the coast of Antarctica.\n\nB. Arctic terns breed in colonies across the far north, from Canada and Greenland to Scandinavia and Siberia. Colonies may contain anything from a few pairs to several thousand. They arrive at their nesting sites in late May or early June, and pairs often return to the same colony, and sometimes to the same partner, year after year. The nest is little more than a shallow scrape in the ground, sometimes lined with shells or grass, and the female usually lays two eggs. Both parents share the task of incubation, which lasts about three weeks. Because the nests are exposed, adults defend them fiercely, diving at foxes, gulls and even humans that come too close and often striking intruders on the head with their sharp bills.\n\nC. The chicks are able to leave the nest within a few days of hatching, but they depend on their parents for food for several weeks. The adults feed mainly on small fish such as sand eels, together with shrimp-like crustaceans, which they catch by hovering above the water and then plunging in head first. Chicks are fed whole fish, and a parent may make dozens of feeding trips in a single day. Young terns make their first flights at about three to four weeks old. Only a minority survive their first year, but those that reach adulthood can live for a remarkably long time: a ringed bird found in Britain was at least 34 years old.\n\nD. By late August, adults and young begin to head south. For many years, scientists could only guess at the routes the birds took, because conventional rings attached to their legs revealed little more than where a bird had been caught. This changed in 2007, when a research team fitted around fifty terns in Greenland and Iceland with tiny geolocators, each weighing just 1.4 grams. These devices record light levels, from which the time of sunrise and sunset, and therefore the bird's approximate position, can be calculated. Because the devices were too small to transmit data, the birds had to be recaptured the following year so that the information could be downloaded.\n\nE. The results, published in 2010, surprised even the researchers. Rather than flying directly south, the terns followed a winding, S-shaped route across the Atlantic Ocean. Many stopped for about a month in an area of open ocean north-west of the Azores, where plankton and fish are abundant, before continuing. Off West Africa, the birds divided: some followed the coast of Africa, while others crossed the Atlantic to travel along the coast of Brazil. The average round trip was around 70,900 kilometres, far longer than earlier estimates, and one bird travelled more than 80,000 kilometres. The researchers concluded that the birds made use of the prevailing wind systems, accepting a longer route in exchange for a lower energy cost.\n\nF. The terns spend the northern winter in the Weddell Sea, at the edge of the Antarctic pack ice, where they feed and replace their worn feathers. In April they begin the return journey, which is faster and more direct than the journey south, and some birds were found to cover more than 500 kilometres in a single day. Because they move between the two polar summers, Arctic terns are thought to experience more daylight than any other creature. Over a lifetime of thirty years, a single bird may fly about 2.4 million kilometres, equivalent to around three return trips to the Moon.\n\nG. Although the species is not currently considered endangered, some populations have declined sharply. In parts of Scotland and Iceland, breeding success has fallen as rising sea temperatures have reduced the supply of sand eels on which chicks depend. Disturbance from tourism and from predators introduced to islands, such as rats and mink, also threatens some colonies. Scientists continue to monitor colonies closely, since the Arctic tern's vast range means that it may act as an early indicator of changes in ocean ecosystems at both ends of the planet.",
      questions: [
        {
          question:
            "Arctic tern pairs always choose a different colony each breeding season. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["false"],
          explanation:
            "Paragraph B says pairs often return to the same colony year after year.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Only the female tern keeps the eggs warm until they hatch. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["false"],
          explanation:
            "Paragraph B says both parents share the task of incubation.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Arctic terns may attack people who approach their nests. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["true"],
          explanation:
            "Paragraph B says adults dive at foxes, gulls and even humans that come too close, often striking them on the head.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Male terns bring food to the chicks more often than females do. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["not given"],
          explanation:
            "Paragraph C says chicks depend on their parents for food but does not compare how much each parent provides.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Most young Arctic terns die before they are a year old. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["true"],
          explanation:
            "Paragraph C says only a minority survive their first year.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Before 2007, leg rings gave scientists detailed information about the terns' migration routes. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["false"],
          explanation:
            "Paragraph D says conventional rings revealed little more than where a bird had been caught, so scientists could only guess at the routes.",
          type: "True / False / Not Given",
        },
        {
          question:
            "The geolocators fitted to the birds worked by recording ________. Write NO MORE THAN TWO WORDS.",
          answers: ["light levels", "light level"],
          explanation:
            "Paragraph D says the devices record light levels, from which a bird's position can be calculated.",
          type: "Sentence completion",
        },
        {
          question:
            "Instead of flying straight south, the terns took a ________ route across the Atlantic. Write NO MORE THAN TWO WORDS.",
          answers: ["s-shaped", "s shaped", "winding", "winding, s-shaped", "winding s-shaped"],
          explanation:
            "Paragraph E says the terns followed a winding, S-shaped route across the Atlantic Ocean.",
          type: "Sentence completion",
        },
        {
          question:
            "Many birds stopped for about a month in an area of ocean north-west of the ________. Write NO MORE THAN TWO WORDS.",
          answers: ["azores", "the azores"],
          explanation:
            "Paragraph E says many terns stopped for about a month north-west of the Azores.",
          type: "Sentence completion",
        },
        {
          question:
            "After dividing off West Africa, some terns flew along the coast of ________. Write NO MORE THAN TWO WORDS.",
          answers: ["brazil"],
          explanation:
            "Paragraph E says some birds crossed the Atlantic to travel along the coast of Brazil.",
          type: "Sentence completion",
        },
        {
          question:
            "Researchers believe the longer route allows the birds to take advantage of the prevailing ________. Write NO MORE THAN TWO WORDS.",
          answers: ["wind systems", "wind system"],
          explanation:
            "Paragraph E says the birds made use of the prevailing wind systems to lower their energy cost.",
          type: "Sentence completion",
        },
        {
          question:
            "In the Weddell Sea, the terns feed and replace their ________. Write NO MORE THAN TWO WORDS.",
          answers: ["worn feathers", "feathers"],
          explanation:
            "Paragraph F says the terns feed and replace their worn feathers at the edge of the Antarctic pack ice.",
          type: "Sentence completion",
        },
        {
          question:
            "In parts of Scotland and Iceland, warmer seas have reduced the supply of ________, which chicks rely on. Write NO MORE THAN TWO WORDS.",
          answers: ["sand eels", "sand eel", "sandeels", "sandeel"],
          explanation:
            "Paragraph G says rising sea temperatures have reduced the supply of sand eels on which chicks depend.",
          type: "Sentence completion",
        },
      ],
    },
  },
];
