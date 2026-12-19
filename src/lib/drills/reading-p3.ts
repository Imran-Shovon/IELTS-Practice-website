import type { Exercise } from "../practice";

// Passage 3-style drills: argumentative, abstract, focused on the writer's views.
// Each has 13 questions: 5 multiple choice, 4 Yes/No/Not Given, 4 sentence endings.

export const readingP3: Exercise[] = [
  {
    key: "r-p3-1",
    title: "Reading: measuring happiness",
    skill: "reading",
    testType: "academic",
    minutes: 20,
    content: {
      passage: [
        [
          "Questions 1–5: Choose the correct letter, A, B, C or D.",
          "Questions 6–9: Do the following statements agree with the claims of the writer? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.",
          "Questions 10–13: Complete each sentence with the correct ending, A–F, below.",
          "A. can be affected by the weather on the day it is given.",
          "B. could tempt governments to manage feelings instead of tackling the causes of dissatisfaction.",
          "C. is weakest for conditions such as chronic noise and loneliness.",
          "D. combines subjective and objective indicators.",
          "E. depends largely on how much the respondent earns.",
          "F. are combined with indicators of income, health, education and freedom.",
        ].join("\n"),
        "Measuring the immeasurable? Happiness and public policy",
        "A. For most of the twentieth century, governments judged their success largely by a single figure: gross domestic product. The appeal of GDP was its apparent objectivity; it could be calculated, compared across countries and tracked from quarter to quarter. Yet critics have long pointed out that it counts the sale of security alarms and the cost of cleaning up oil spills as contributions to national welfare, while ignoring unpaid care, leisure and the quality of personal relationships. In recent decades a growing number of economists and psychologists have proposed an alternative, or at least a supplement: asking people directly how satisfied they are with their lives, and treating the answers as a measure of progress. Several national statistics offices now publish such figures, and at least one government has explicitly built its budget around them. Whether this represents a genuine advance or merely a fashionable relabelling of old problems is less clear than its advocates tend to suggest.",
        "B. The case for measuring subjective well-being rests on a deceptively simple claim: people are the best judges of their own lives. Rather than presuming that higher incomes or longer commutes make people better or worse off, researchers can ask them, typically on a scale from zero to ten. The economist Richard Layard has argued that such data reveal priorities that conventional statistics obscure. Mental illness, for instance, appears to depress reported life satisfaction far more than unemployment or low income, which suggests that spending on psychological treatment may yield greater returns in well-being than many traditional programmes. Proponents also note that the surveys are cheap to administer and that the results are surprisingly stable: the same individual tends to give similar answers months apart, and national averages move only slowly.",
        "C. Sceptics, however, question whether a single number can bear the weight being placed on it. The philosopher Martha Nussbaum has warned that self-reports are shaped by expectations, and that people who have grown accustomed to deprivation may report contentment precisely because they have learned not to want more. If this is so, a policy designed to maximise reported happiness might inadvertently reward the suppression of aspirations rather than their fulfilment. Others point to more technical difficulties. Answers vary with the wording and order of questions, with the weather on the day of the survey and even with whether the respondent has just been asked about politics. Such sensitivity does not render the data worthless, but it does mean that small differences between groups or years should be interpreted with considerable caution.",
        "D. A further objection concerns what economists call adaptation. Studies of lottery winners and of people who have suffered serious injuries suggest that, after an initial shock, reported satisfaction often drifts back towards its previous level. Some researchers conclude that happiness is largely governed by temperament and that governments can do little to shift it. This inference strikes me as too hasty. Adaptation is rarely complete, and it appears to be weakest for exactly those conditions that public policy can influence, such as chronic noise, long-term unemployment and loneliness. Far from showing that policy is irrelevant, the adaptation literature may help identify where intervention matters most.",
        "E. Perhaps the most serious concern is political rather than methodological. Once happiness becomes an official target, there is a risk that it will be pursued in ways that bypass people's own choices. A government seeking higher scores might be tempted to promote contentment through persuasion or distraction rather than by addressing the causes of dissatisfaction. The economist Amartya Sen's emphasis on 'capabilities' – the real freedoms people have to live lives they value – is partly a response to this danger. On his view, the proper aim of policy is to expand what people are able to do and to be, leaving it to them to decide whether this makes them happy. I find this argument persuasive as a corrective, though not as a reason to abandon well-being data altogether.",
        "F. What, then, is the appropriate role for such measures? The most defensible position, I would suggest, lies between the enthusiasts and the critics. Reported life satisfaction is too fragile to serve as the sole objective of government, and treating it as such would invite both statistical manipulation and paternalism. But it is also too informative to ignore. Used alongside measures of income, health, education and freedom, it can draw attention to sources of suffering that other indicators miss and can help test whether policies produce the benefits claimed for them. New Zealand's well-being budget, which combines subjective and objective indicators, is sometimes cited as a model of this approach, although it is still too early to judge its effects.",
        "G. In the end, the debate over measuring happiness is less about statistics than about the purpose of government. Those who favour a single happiness target tend to see the state as a provider of good outcomes; those who resist it see the state as a guarantor of conditions within which citizens pursue their own ends. Neither view is entirely satisfactory on its own, and the value of well-being research may lie less in settling this dispute than in forcing both sides to state their assumptions more clearly.",
      ].join("\n\n"),
      questions: [
        {
          question:
            "In paragraph A, what does the writer suggest about the move towards measuring happiness?\nA. It has now been adopted by most national governments.\nB. It was first proposed by national statistics offices.\nC. It may be less of an improvement than its supporters claim.\nD. It will eventually replace GDP as a measure of progress.",
          answers: ["c"],
          explanation:
            "Paragraph A ends by saying whether it is a genuine advance 'is less clear than its advocates tend to suggest'.",
          type: "Multiple choice",
        },
        {
          question:
            "According to paragraph B, what do Layard's findings imply?\nA. Treating mental illness may do more for well-being than some conventional spending.\nB. Income is the most important influence on life satisfaction.\nC. Unemployment causes more unhappiness than mental illness.\nD. Well-being surveys are too expensive for most governments.",
          answers: ["a"],
          explanation:
            "Paragraph B says mental illness depresses satisfaction more than unemployment or low income, so psychological treatment 'may yield greater returns in well-being than many traditional programmes'.",
          type: "Multiple choice",
        },
        {
          question:
            "What is Nussbaum's main concern about self-reported happiness?\nA. People rarely answer survey questions honestly.\nB. Surveys are not carried out often enough to be reliable.\nC. The questions are usually worded in a political way.\nD. People used to hardship may say they are content because they expect little.",
          answers: ["d"],
          explanation:
            "Paragraph C reports Nussbaum's warning that people accustomed to deprivation 'may report contentment precisely because they have learned not to want more'.",
          type: "Multiple choice",
        },
        {
          question:
            "What is the writer's view of research on adaptation in paragraph D?\nA. It proves that governments cannot change how happy people are.\nB. It may show where government action would make the biggest difference.\nC. It is based on too few studies to be taken seriously.\nD. It applies only to unusual events such as winning the lottery.",
          answers: ["b"],
          explanation:
            "Paragraph D says the adaptation literature 'may help identify where intervention matters most'.",
          type: "Multiple choice",
        },
        {
          question:
            "Sen's idea of 'capabilities' is presented in paragraph E as\nA. a technique for raising national happiness scores.\nB. a way of making surveys more accurate.\nC. an alternative that focuses on people's freedom to choose how to live.\nD. a proof that well-being data should be abandoned.",
          answers: ["c"],
          explanation:
            "Paragraph E describes capabilities as 'the real freedoms people have to live lives they value', with people left to decide whether this makes them happy.",
          type: "Multiple choice",
        },
        {
          question:
            "Small differences in reported happiness between groups or years should be treated with care. Write YES, NO or NOT GIVEN.",
          answers: ["yes"],
          explanation:
            "Paragraph C says small differences 'should be interpreted with considerable caution'.",
          type: "Yes / No / Not Given",
        },
        {
          question:
            "Studies of adaptation show that governments can do little to influence people's happiness. Write YES, NO or NOT GIVEN.",
          answers: ["no"],
          explanation:
            "In paragraph D the writer calls this conclusion 'too hasty' and says adaptation is weakest for conditions policy can influence.",
          type: "Yes / No / Not Given",
        },
        {
          question:
            "Loneliness has become a more serious problem than it was in the past. Write YES, NO or NOT GIVEN.",
          answers: ["not given"],
          explanation:
            "Paragraph D mentions loneliness only as a condition policy can influence; the writer says nothing about whether it has increased.",
          type: "Yes / No / Not Given",
        },
        {
          question:
            "Sen's argument is a useful correction to an exclusive focus on happiness. Write YES, NO or NOT GIVEN.",
          answers: ["yes"],
          explanation:
            "Paragraph E: 'I find this argument persuasive as a corrective'.",
          type: "Yes / No / Not Given",
        },
        {
          question:
            "Complete the sentence with the correct ending, A–F: A person's answer to a life-satisfaction question …",
          answers: ["a"],
          explanation:
            "Paragraph C says answers vary 'with the weather on the day of the survey'.",
          type: "Matching sentence endings",
        },
        {
          question:
            "Complete the sentence with the correct ending, A–F: The tendency of satisfaction to return to its earlier level …",
          answers: ["c"],
          explanation:
            "Paragraph D says adaptation 'appears to be weakest' for chronic noise, long-term unemployment and loneliness.",
          type: "Matching sentence endings",
        },
        {
          question:
            "Complete the sentence with the correct ending, A–F: Making happiness an official policy target …",
          answers: ["b"],
          explanation:
            "Paragraph E warns a government might promote contentment 'through persuasion or distraction rather than by addressing the causes of dissatisfaction'.",
          type: "Matching sentence endings",
        },
        {
          question:
            "Complete the sentence with the correct ending, A–F: The writer believes well-being measures are most useful when they …",
          answers: ["f"],
          explanation:
            "Paragraph F says life satisfaction is valuable when 'used alongside measures of income, health, education and freedom'.",
          type: "Matching sentence endings",
        },
      ],
    },
  },
  {
    key: "r-p3-2",
    title: "Reading: de-extinction",
    skill: "reading",
    testType: "academic",
    minutes: 20,
    content: {
      passage: [
        [
          "Questions 1–5: Choose the correct letter, A, B, C or D.",
          "Questions 6–9: Do the following statements agree with the claims of the writer? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.",
          "Questions 10–13: Complete each sentence with the correct ending, A–F, below.",
          "A. would technically be a new kind of animal rather than a true copy.",
          "B. might protect more species if it were spent on existing programmes.",
          "C. was cloned from cells of the last known member of its species.",
          "D. could reduce the pressure to protect species that are still alive.",
          "E. should be assessed individually rather than as a general solution.",
          "F. is likely to become cheaper as the techniques improve.",
        ].join("\n"),
        "Bringing back the dead: the uncertain promise of de-extinction",
        "A. In 2003, a team of Spanish and French scientists briefly achieved something that had previously belonged to science fiction. Using cells preserved from the last known Pyrenean ibex, a wild goat that had died three years earlier, they produced a cloned kid. The animal lived for only a few minutes, succumbing to a lung defect, but the experiment is often cited as the first instance of 'de-extinction'. Since then, advances in genetic engineering have encouraged more ambitious projects, from efforts to recreate something resembling the woolly mammoth to plans to restore the passenger pigeon, once the most numerous bird in North America. Supporters describe these schemes as a chance to undo some of the damage humanity has caused; critics regard them as an expensive distraction. Both positions, in my view, contain more assumption than evidence.",
        "B. It is worth being clear about what de-extinction can and cannot achieve. For most extinct species, no living cells survive, and DNA degrades over time, so a perfect copy is out of reach. What scientists propose instead is to edit the genome of a close living relative – the Asian elephant in the case of the mammoth – so that it carries some of the extinct animal's traits. The result would be, strictly speaking, a new organism: a cold-tolerant elephant rather than a mammoth. The geneticist Beth Shapiro has argued that this distinction matters less than it seems, since what conservationists usually care about is the ecological role an animal plays rather than its exact genetic identity. This is a reasonable point, although it sits uneasily with the language of resurrection that many projects use to attract funding.",
        "C. The ecological argument is the strongest one advanced by proponents. Some researchers believe that large grazing animals once maintained the grasslands of the Arctic by trampling snow and toppling trees, and that their return could slow the thawing of permafrost, which stores vast quantities of carbon. Others argue that restoring a missing species could help to repair food webs that have been disrupted for centuries. These hypotheses are intriguing, but they remain largely untested, and the timescales involved are daunting. Even optimistic estimates suggest that it would take decades to produce a population large enough to have any measurable effect on a landscape, by which time the climate those animals were adapted to may have changed beyond recognition.",
        "D. Critics raise a different set of concerns. The ecologist Douglas McCauley and others have warned of 'moral hazard': if extinction comes to seem reversible, the public and governments may feel less urgency about protecting endangered species that still exist. There is also the question of cost. Research by conservation economists in New Zealand concluded that the money needed to maintain a revived species in the wild could, if spent on existing programmes, save a considerably larger number of living species from decline. Such calculations depend on contestable assumptions, yet they highlight a genuine dilemma, since conservation budgets are limited and rarely grow to meet new demands.",
        "E. Animal welfare presents further difficulties that are often passed over. Cloning remains an inefficient process, involving many failed pregnancies, and the surrogate mothers of an engineered species would themselves be members of a different, sometimes endangered, species. A revived animal would also lack parents of its own kind from which to learn. For social species such as elephants or pigeons, which depend heavily on learned behaviour for feeding and migration, this is no small matter. It is quite possible that the first generations of revived animals would survive only in captivity, which would undermine the ecological case on which the entire enterprise rests. Some ethicists add that deliberately creating an animal likely to spend its life in isolation raises questions that no ecological benefit can easily answer.",
        "F. Nevertheless, it would be a mistake to dismiss de-extinction research outright. The techniques being developed – such as methods for editing genes for disease resistance or for preserving genetic diversity – may prove most valuable not for reviving lost species but for supporting endangered ones. The black-footed ferret, a North American species reduced to a handful of individuals in the 1980s, has already benefited from a clone made using cells frozen decades earlier, which introduced genetic variation absent from the surviving population. Examples like this suggest that the boundary between de-extinction and conventional conservation is less sharp than public debate implies.",
        "G. The most sensible conclusion, I believe, is that de-extinction should be judged not as a solution to the extinction crisis but as one tool among many, to be assessed case by case. Where a species' ecological role is well understood, suitable habitat exists and the costs do not divert resources from more pressing needs, a revival project may be justified. Where these conditions are absent, enthusiasm should give way to restraint. What seems least defensible is to allow the spectacle of resurrection to set the agenda for conservation as a whole. Such a framework will not satisfy those who see revival as a moral duty to repair past harm, nor those who regard any manipulation of genomes as an act of hubris. But it has the merit of placing de-extinction where it arguably belongs: within the ordinary, unglamorous business of weighing likely costs against likely benefits.",
      ].join("\n\n"),
      questions: [
        {
          question:
            "What does the writer say about supporters and critics of de-extinction in paragraph A?\nA. The critics have stronger evidence than the supporters.\nB. The supporters underestimate the cost of the projects.\nC. Both groups agree that the ibex experiment was a success.\nD. Neither group's position is well supported by evidence.",
          answers: ["d"],
          explanation:
            "Paragraph A: 'Both positions, in my view, contain more assumption than evidence.'",
          type: "Multiple choice",
        },
        {
          question:
            "According to paragraph B, Beth Shapiro believes that\nA. an exact genetic copy of the mammoth is essential.\nB. editing the elephant genome is not yet possible.\nC. an animal's role in its ecosystem matters more than its precise genetic identity.\nD. de-extinction projects should stop using the language of resurrection.",
          answers: ["c"],
          explanation:
            "Paragraph B says Shapiro argues conservationists care about 'the ecological role an animal plays rather than its exact genetic identity'.",
          type: "Multiple choice",
        },
        {
          question:
            "How does the writer regard the ecological argument for de-extinction?\nA. It is the most convincing argument, but it rests on ideas that are mostly unproven.\nB. It has been confirmed by research on Arctic grasslands.\nC. It is weaker than the argument based on animal welfare.\nD. It could produce results within a few years.",
          answers: ["a"],
          explanation:
            "Paragraph C calls it 'the strongest one advanced by proponents' but says the hypotheses 'remain largely untested'.",
          type: "Multiple choice",
        },
        {
          question:
            "In paragraph D, 'moral hazard' refers to the risk that\nA. scientists will exaggerate the results of their experiments.\nB. conservation budgets will grow too quickly.\nC. people will care less about protecting species that still exist.\nD. surrogate mothers will be harmed during cloning.",
          answers: ["c"],
          explanation:
            "Paragraph D: if extinction seems reversible, people 'may feel less urgency about protecting endangered species that still exist'.",
          type: "Multiple choice",
        },
        {
          question:
            "The writer mentions the black-footed ferret in order to show that\nA. cloning has become a highly efficient process.\nB. techniques developed for de-extinction can help endangered species.\nC. the ferret had become extinct before it was cloned.\nD. frozen cells lose their value after a few decades.",
          answers: ["b"],
          explanation:
            "Paragraph F says the techniques may be most valuable 'for supporting endangered ones', and the ferret clone added genetic variation to the surviving population.",
          type: "Multiple choice",
        },
        {
          question:
            "Projects that describe their goal as 'resurrection' are using entirely accurate language. Write YES, NO or NOT GIVEN.",
          answers: ["no"],
          explanation:
            "Paragraph B says the result would be 'strictly speaking, a new organism', which 'sits uneasily with the language of resurrection'.",
          type: "Yes / No / Not Given",
        },
        {
          question:
            "Permafrost is likely to thaw completely within the next hundred years. Write YES, NO or NOT GIVEN.",
          answers: ["not given"],
          explanation:
            "Paragraph C mentions slowing the thaw of permafrost but the writer gives no view on when, or whether, it will thaw completely.",
          type: "Yes / No / Not Given",
        },
        {
          question:
            "Cost calculations by conservation economists point to a real problem, even though their assumptions can be questioned. Write YES, NO or NOT GIVEN.",
          answers: ["yes"],
          explanation:
            "Paragraph D: the calculations 'depend on contestable assumptions, yet they highlight a genuine dilemma'.",
          type: "Yes / No / Not Given",
        },
        {
          question:
            "Research into de-extinction should be abandoned entirely. Write YES, NO or NOT GIVEN.",
          answers: ["no"],
          explanation:
            "Paragraph F: 'it would be a mistake to dismiss de-extinction research outright'.",
          type: "Yes / No / Not Given",
        },
        {
          question:
            "Complete the sentence with the correct ending, A–F: The cloned Pyrenean ibex …",
          answers: ["c"],
          explanation:
            "Paragraph A says it was produced using 'cells preserved from the last known Pyrenean ibex', which died three years earlier.",
          type: "Matching sentence endings",
        },
        {
          question:
            "Complete the sentence with the correct ending, A–F: An elephant edited to carry some mammoth traits …",
          answers: ["a"],
          explanation:
            "Paragraph B says the result would be 'strictly speaking, a new organism: a cold-tolerant elephant rather than a mammoth'.",
          type: "Matching sentence endings",
        },
        {
          question:
            "Complete the sentence with the correct ending, A–F: The money needed to maintain a revived species in the wild …",
          answers: ["b"],
          explanation:
            "Paragraph D says this money could, 'if spent on existing programmes, save a considerably larger number of living species'.",
          type: "Matching sentence endings",
        },
        {
          question:
            "Complete the sentence with the correct ending, A–F: In the writer's view, each proposed revival project …",
          answers: ["e"],
          explanation:
            "Paragraph G says de-extinction should be 'one tool among many, to be assessed case by case'.",
          type: "Matching sentence endings",
        },
      ],
    },
  },
  {
    key: "r-p3-3",
    title: "Reading: algorithms and creativity",
    skill: "reading",
    testType: "academic",
    minutes: 20,
    content: {
      passage: [
        [
          "Questions 1–5: Choose the correct letter, A, B, C or D.",
          "Questions 6–9: Do the following statements agree with the claims of the writer? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.",
          "Questions 10–13: Complete each sentence with the correct ending, A–F, below.",
          "A. produces new combinations of existing ideas.",
          "B. may cause works to converge on a small number of successful formulas.",
          "C. has given some lesser-known artists access to new audiences.",
          "D. depends partly on decisions made by galleries, publishers and educators.",
          "E. was criticised for being technically inferior to human work.",
          "F. could become less highly valued as machines master it.",
        ].join("\n"),
        "The machine in the studio: algorithms and the meaning of creativity",
        "A. When a portrait produced with the help of a machine-learning program sold at a major auction house in 2018 for more than four hundred thousand dollars, the price attracted as much attention as the image itself. Since then, systems capable of generating paintings, poems and musical compositions from brief written prompts have become widely available, and their output now circulates alongside human work on streaming platforms and social media. Much of the resulting debate has centred on a seemingly straightforward question: can a machine be creative? I want to suggest that this question, though understandable, may be the wrong one. The more consequential change is not that algorithms have begun to produce art, but that they are quietly altering the criteria by which art of any kind is judged.",
        "B. Consider first the familiar philosophical position. The cognitive scientist Margaret Boden distinguishes between combinational creativity, which produces unfamiliar combinations of familiar ideas, and transformational creativity, which alters the rules of a domain so that previously unthinkable works become possible. On this account, current generative systems are highly proficient at the first kind, since they are trained on vast collections of existing works and excel at recombining their features. Whether they are capable of the second kind is far less certain. A system that learns what music has been is not obviously equipped to imagine what music might become. Boden herself is cautious on this point, noting that the distinction is not always easy to draw even in human art, where many apparently revolutionary works turn out, on closer inspection, to extend existing conventions rather than overturn them.",
        "C. Defenders of computational art respond that human creativity is itself largely recombinant. Composers absorb the styles of their predecessors, and novelists borrow structures, themes and turns of phrase from the books they have read. The difference between a human and a machine, on this view, is one of degree rather than kind. There is something to this argument, but it overlooks the role of intention and context. When a composer departs from convention, the departure usually means something: it responds to a tradition, a personal history or a social moment. A statistical model may produce an identical sequence of notes, but it is unclear in what sense the result is a response to anything at all.",
        "D. The influence of algorithms extends well beyond the generation of new works. Recommendation systems on streaming services now determine, to a significant extent, which songs and images reach large audiences. Several musicologists have observed that popular songs have become shorter and that their choruses tend to arrive earlier, changes they attribute partly to services that pay artists only when a track is played for more than a few seconds. If this explanation is correct, musicians are already adapting their work to the preferences of software. Some producers openly admit that the opening seconds of a track are now designed with the listener's skip button in mind. Such adaptation is not new in itself, since radio formats and record lengths shaped popular music throughout the twentieth century, but the scale and precision of algorithmic feedback appear to be without precedent.",
        "E. This leads to a subtler concern. Algorithms trained to predict what audiences will enjoy tend to favour the familiar, because familiarity is what past data can measure. The media theorist Kyle Chayka has described the result as a 'flattening' of culture, in which works converge on a narrow set of proven formulas. Not everyone accepts this diagnosis. Some researchers argue that algorithmic recommendation has exposed listeners to more genres than ever before, and that niche artists can now find audiences that traditional gatekeepers would have denied them. The evidence so far is mixed, and it is possible that both effects are occurring at once, among different groups of listeners.",
        "F. What, then, becomes of creativity as a value? One possibility is that the qualities most easily automated – technical polish, stylistic fluency, the ability to produce work quickly – will come to be regarded as less impressive, while qualities that machines find harder to imitate will rise in esteem. These might include a recognisable personal voice, a willingness to risk failure, and a demonstrable connection between a work and the life of the person who made it. If so, the arrival of generative systems could paradoxically make audiences more interested in human biography, and in the circumstances of artistic production, than they have been for some time.",
        "G. It would be premature, however, to treat this as a reassuring conclusion. Audiences frequently cannot distinguish between human and machine-made work, and commercial pressures may favour whichever is cheaper to produce. The value we attach to human authorship will survive only if institutions – galleries, publishers, record labels and educators – choose to defend it, for example by requiring the disclosure of algorithmic involvement. Whether they will do so is far from certain, given that several of these institutions are themselves experimenting with automated tools. Creativity, in other words, has never been simply a property of objects; it is also a judgement that societies make, and the terms of that judgement are now being negotiated.",
      ].join("\n\n"),
      questions: [
        {
          question:
            "In paragraph A, the writer suggests that the question 'can a machine be creative?'\nA. has finally been answered by recent technology.\nB. distracts attention from a more significant change.\nC. was first raised by the auction sale in 2018.\nD. is of interest mainly to philosophers.",
          answers: ["b"],
          explanation:
            "Paragraph A says the question 'may be the wrong one' and that 'the more consequential change' is in how art is judged.",
          type: "Multiple choice",
        },
        {
          question:
            "According to Boden's distinction, current generative systems\nA. are unable to combine familiar ideas in new ways.\nB. have already changed the rules of music.\nC. are less skilled than humans at recombining features.\nD. may be unable to alter the rules of an artistic field.",
          answers: ["d"],
          explanation:
            "Paragraph B says whether they are capable of transformational creativity, which alters the rules of a domain, 'is far less certain'.",
          type: "Multiple choice",
        },
        {
          question:
            "How does the writer respond to the claim that human creativity is also largely recombinant?\nA. The writer rejects it as completely mistaken.\nB. The writer accepts it without reservation.\nC. The writer partly accepts it but says it ignores the meaning behind artistic choices.\nD. The writer argues that it applies to novelists but not to composers.",
          answers: ["c"],
          explanation:
            "Paragraph C: 'There is something to this argument, but it overlooks the role of intention and context.'",
          type: "Multiple choice",
        },
        {
          question:
            "Musicologists partly explain the changes to popular songs described in paragraph D by\nA. the way streaming services pay artists.\nB. the decline of radio as a source of music.\nC. listeners' growing preference for longer choruses.\nD. the influence of machine-generated music.",
          answers: ["a"],
          explanation:
            "Paragraph D says the changes are attributed partly to services 'that pay artists only when a track is played for more than a few seconds'.",
          type: "Multiple choice",
        },
        {
          question:
            "What is the writer's view of the 'flattening' of culture in paragraph E?\nA. It has clearly been proven by recent research.\nB. The evidence is inconclusive, and opposing trends may coexist.\nC. It affects niche artists more than popular ones.\nD. It is a myth created by traditional gatekeepers.",
          answers: ["b"],
          explanation:
            "Paragraph E: 'The evidence so far is mixed, and it is possible that both effects are occurring at once'.",
          type: "Multiple choice",
        },
        {
          question:
            "Musicians adjusting their work to suit technology is an entirely new development. Write YES, NO or NOT GIVEN.",
          answers: ["no"],
          explanation:
            "Paragraph D says such adaptation 'is not new in itself', since radio formats and record lengths shaped music in the twentieth century.",
          type: "Yes / No / Not Given",
        },
        {
          question:
            "Streaming services ought to pay artists more than they do at present. Write YES, NO or NOT GIVEN.",
          answers: ["not given"],
          explanation:
            "Paragraph D describes how streaming services pay artists, but the writer never says whether the payments are fair or should rise.",
          type: "Yes / No / Not Given",
        },
        {
          question:
            "Generative systems might make audiences more interested in the lives of artists. Write YES, NO or NOT GIVEN.",
          answers: ["yes"],
          explanation:
            "Paragraph F says generative systems 'could paradoxically make audiences more interested in human biography'.",
          type: "Yes / No / Not Given",
        },
        {
          question:
            "Most audiences can easily tell whether a work was made by a person or a machine. Write YES, NO or NOT GIVEN.",
          answers: ["no"],
          explanation:
            "Paragraph G: 'Audiences frequently cannot distinguish between human and machine-made work'.",
          type: "Yes / No / Not Given",
        },
        {
          question:
            "Complete the sentence with the correct ending, A–F: Combinational creativity, in Boden's account, …",
          answers: ["a"],
          explanation:
            "Paragraph B defines it as creativity 'which produces unfamiliar combinations of familiar ideas'.",
          type: "Matching sentence endings",
        },
        {
          question:
            "Complete the sentence with the correct ending, A–F: According to Chayka, algorithms that favour the familiar …",
          answers: ["b"],
          explanation:
            "Paragraph E reports Chayka's 'flattening' of culture, 'in which works converge on a narrow set of proven formulas'.",
          type: "Matching sentence endings",
        },
        {
          question:
            "Complete the sentence with the correct ending, A–F: Technical polish …",
          answers: ["f"],
          explanation:
            "Paragraph F lists technical polish among qualities easily automated that 'will come to be regarded as less impressive'.",
          type: "Matching sentence endings",
        },
        {
          question:
            "Complete the sentence with the correct ending, A–F: Whether human authorship keeps its value …",
          answers: ["d"],
          explanation:
            "Paragraph G says its value 'will survive only if institutions – galleries, publishers, record labels and educators – choose to defend it'.",
          type: "Matching sentence endings",
        },
      ],
    },
  },
];
