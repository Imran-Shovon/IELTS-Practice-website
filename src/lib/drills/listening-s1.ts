import type { Exercise } from "../practice";

const NOTE =
  "This is an original practice section with a synthetic voice, not an official IELTS recording.";

/** One dialogue line per array entry; the player reads each "Name:" line in its own voice. */
const lines = (...l: string[]) => l.join("\n");

export const listeningS1: Exercise[] = [
  {
    key: "l-s1-1",
    title: "Listening: renting a room",
    skill: "listening",
    testType: "academic",
    minutes: 10,
    content: {
      passage: `Questions 1–6: Complete the form below. Write ONE WORD AND/OR A NUMBER for each answer. Questions 7–10: Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer. ${NOTE}`,
      transcript: lines(
        "Mrs Kendall: Hello, Kendall speaking.",
        "Ravi: Oh, hello. I'm calling about the room you advertised in the local paper. Is it still available?",
        "Mrs Kendall: It is, yes. You're the third person to ring this morning, actually, so you've done well to catch me. Let me just find a pen… Right, here we are. Can I take your name first?",
        "Ravi: Yes, it's Ravi Desai.",
        "Mrs Kendall: Could you spell the surname for me?",
        "Ravi: Sure. That's D-E-S-A-I.",
        "Mrs Kendall: D-E-S-A-I. Lovely. And are you a student, Ravi? We get a lot of students from the university.",
        "Ravi: Not any more, no. I finished my degree last summer. I've just been offered a job at the hospital, in the pharmacy department, so I'm moving to the city next month.",
        "Mrs Kendall: Oh, congratulations! Well, the hospital's only a ten-minute walk from the house, so that would suit you very well.",
        "Ravi: That's good to hear. Could you tell me a bit about the rent?",
        "Mrs Kendall: Of course. It's a hundred and fifteen pounds a week.",
        "Ravi: Sorry, was that a hundred and fifty?",
        "Mrs Kendall: No, no, fifteen. One, one, five. The bigger room at the front was a hundred and fifty, but that one went last week.",
        "Ravi: Ah, OK. And what does the rent include?",
        "Mrs Kendall: Let me see… Water and heating are included, and so is the internet. Electricity is separate, I'm afraid. There's a meter for each room, so you only pay for what you actually use.",
        "Ravi: That sounds fair. Is there a deposit?",
        "Mrs Kendall: Yes. I used to ask for six weeks' rent, but people found that a bit much, so now it's four weeks' rent, paid before you move in. You get it all back when you leave, as long as the room's in good condition.",
        "Ravi: Right. And how many people live in the house at the moment?",
        "Mrs Kendall: There are three others. Two of them are nurses, funnily enough, so you'll have plenty in common, and the third is doing a master's degree. They're all very quiet and tidy. I don't live there myself; I'm just around the corner if anything goes wrong.",
        "Ravi: That's reassuring. Oh, and is there anywhere to park? I'm hoping to bring my car with me.",
        "Mrs Kendall: There's no garage or driveway, unfortunately. I did think about renting a space in the car park behind the shops for tenants, but it was far too expensive. Parking on the street is free, though, and there's usually a space in the evenings.",
        "Ravi: That's fine. I'll mostly walk to work anyway.",
        "Mrs Kendall: Now, can I take a phone number, in case I need to contact you?",
        "Ravi: Yes, my mobile is oh-seven-seven-oh-oh, nine-oh-oh, five-one-six.",
        "Mrs Kendall: Oh-seven-seven-oh-oh, nine-oh-oh, five-one-six. Got it.",
        "Ravi: Would it be possible to come and see the room before I decide?",
        "Mrs Kendall: Of course, I'd recommend it. Let me give you the address. It's twenty-three Fenwick Road.",
        "Ravi: How do you spell Fenwick?",
        "Mrs Kendall: F-E-N-W-I-C-K. It's just off the main road, opposite a small park.",
        "Ravi: And the postcode, for my phone's map?",
        "Mrs Kendall: It's B-S-seven, then nine-Q-J. So that's B, S, seven, space, nine, Q, J.",
        "Ravi: BS7 9QJ. Thanks. When would be convenient for a visit?",
        "Mrs Kendall: Well, I could do Wednesday evening, if that suits you.",
        "Ravi: Hmm, Wednesday's difficult. I've got my induction day at the hospital and I won't be back until late. Could we make it Thursday instead?",
        "Mrs Kendall: Thursday's fine for me. What time are you thinking?",
        "Ravi: My train gets in at about half past five, so maybe six o'clock?",
        "Mrs Kendall: Let's say quarter past six, to give you time to get across town. The traffic can be terrible at that hour.",
        "Ravi: Quarter past six on Thursday. Perfect. Should I bring anything with me?",
        "Mrs Kendall: If you could bring a reference from your current landlord, that would be very helpful. And some photo identification, of course.",
        "Ravi: No problem. I'll ask my landlord today.",
        "Mrs Kendall: Lovely. And if you're running late, just give me a ring on this number. I'll look forward to meeting you, Ravi.",
        "Ravi: Me too. Thanks very much, Mrs Kendall. Goodbye.",
      ),
      questions: [
        {
          question: "ROOM ENQUIRY FORM — Caller's surname: _____",
          answers: ["desai"],
          explanation: "Ravi spells his surname: \"That's D-E-S-A-I.\"",
          type: "Form completion",
        },
        {
          question: "Reason for moving: new job at the _____",
          answers: ["hospital"],
          explanation:
            "Ravi says, \"I've just been offered a job at the hospital, in the pharmacy department.\"",
          type: "Form completion",
        },
        {
          question: "Rent: £_____ per week",
          answers: ["115", "£115", "one hundred and fifteen", "a hundred and fifteen"],
          explanation:
            "The rent is \"a hundred and fifteen\" (\"One, one, five\"); a hundred and fifty was the price of the front room, which has gone.",
          type: "Form completion",
        },
        {
          question: "Rent includes: water, heating and _____",
          answers: ["internet", "the internet", "wifi", "wi-fi", "broadband"],
          explanation:
            "Mrs Kendall says water and heating are included, \"and so is the internet\"; electricity is separate.",
          type: "Form completion",
        },
        {
          question: "Deposit: _____ weeks' rent",
          answers: ["4", "four"],
          explanation:
            "She used to ask for six weeks' rent, \"but now it's four weeks' rent.\"",
          type: "Form completion",
        },
        {
          question: "Parking: free on the _____",
          answers: ["street", "road"],
          explanation:
            "Renting a car park space was rejected as too expensive; \"Parking on the street is free.\"",
          type: "Form completion",
        },
        {
          question: "VIEWING — Address: 23 _____ Road",
          answers: ["fenwick"],
          explanation: "Mrs Kendall spells it: \"F-E-N-W-I-C-K.\"",
          type: "Note completion",
        },
        {
          question: "Postcode: _____",
          answers: ["bs7 9qj", "bs79qj"],
          explanation: "The postcode is given as \"B, S, seven, space, nine, Q, J.\"",
          type: "Note completion",
        },
        {
          question: "Day of viewing: _____",
          answers: ["thursday"],
          explanation:
            "Wednesday was offered, but Ravi has his induction day, so they agree on Thursday.",
          type: "Note completion",
        },
        {
          question: "Time of viewing: _____ p.m.",
          answers: ["6.15", "6:15", "quarter past six", "6 15", "6.15pm", "6:15pm"],
          explanation:
            "Ravi suggests six o'clock, but Mrs Kendall says, \"Let's say quarter past six.\"",
          type: "Note completion",
        },
      ],
    },
  },
  {
    key: "l-s1-2",
    title: "Listening: summer activity club",
    skill: "listening",
    testType: "academic",
    minutes: 10,
    content: {
      passage: `Questions 1–5: Complete the form below. Write ONE WORD AND/OR A NUMBER for each answer. Questions 6–10: Complete the table below. Write ONE WORD AND/OR A NUMBER for each answer. ${NOTE}`,
      transcript: lines(
        "Clare: Good afternoon, Hillside Summer Activity Club, Clare speaking. How can I help?",
        "Michael: Hi there. I'd like to book a place for my daughter for the summer holidays, if there's still room.",
        "Clare: There certainly is, though some weeks are filling up fast. I'll just need to take a few details. Could I have your daughter's name?",
        "Michael: Yes, her first name's Ella, and the surname is Whitlock.",
        "Clare: Could you spell that for me?",
        "Michael: Sure. W-H-I-T-L-O-C-K.",
        "Clare: W-H-I-T-L-O-C-K. Thank you. And how old is Ella?",
        "Michael: She's eight. Oh, no, wait, she turned nine in May. Sorry, I keep forgetting. She'd be very upset with me!",
        "Clare: Ha, don't worry, it happens all the time. Nine is perfect, because our groups are for children aged seven to twelve. Does Ella have any allergies or medical conditions we should know about?",
        "Michael: Just one. She's allergic to eggs. It's not serious, but she does get quite unwell if she eats them.",
        "Clare: Eggs. I'll make a note of that, and I'll let the kitchen staff know. They're very careful. Now, a contact number for you during the day?",
        "Michael: My mobile's best. It's oh-seven-seven-oh-oh, nine-oh-oh, three-eight-two.",
        "Clare: Let me read that back. Oh-seven-seven-oh-oh, nine-oh-oh, three-eight-two.",
        "Michael: That's right.",
        "Clare: And who'll be collecting Ella at the end of each day? We only release children to people named on the form.",
        "Michael: Well, I'd planned to do it myself, but I've realised I won't finish work in time. So it'll be her grandmother. My mother, that is.",
        "Clare: That's fine. We'll just ask her to show some ID on the first day. Now, which week were you interested in?",
        "Michael: Let me see… The school holidays start on the fourteenth of July, so I was thinking of the first full week. That's the week beginning Monday the fifteenth?",
        "Clare: Hmm, I think you'll find the fifteenth is a Sunday this year. Let me check the calendar… Yes, the first week starts on Monday the sixteenth.",
        "Michael: Oh, of course. The sixteenth, then.",
        "Clare: Lovely. Each day is split into two sessions. In the morning, the children choose one main activity. This year we're offering drama, climbing and football.",
        "Michael: Ella did drama at school last term, and she said she'd like to try something different. And she's not keen on football at all. So I think climbing. We have a climbing wall at our local leisure centre and she's always asking to go.",
        "Clare: Climbing it is. We use the indoor wall at the sports hall, and all the instructors are qualified. Then in the afternoon there's a creative session. That week it's pottery.",
        "Michael: Oh, she'll love that. She's always making things.",
        "Clare: The children take home whatever they make on the Friday, so you might end up with a few bowls!",
        "Michael: I'll look forward to it. And what does the week cost?",
        "Clare: The full price for one week is ninety-five pounds. But as you're booking before the end of June, there's an early booking discount of ten pounds, so it comes to eighty-five pounds.",
        "Michael: Eighty-five. Is that eight-five?",
        "Clare: Yes, eight-five. Not to be confused with the fifteen-pound deposit, which we take today and which is included in that total.",
        "Michael: That's very reasonable. Does that include lunch?",
        "Clare: A hot lunch is provided every day, and there's fruit and juice in the afternoons. So there's no need to send a packed lunch.",
        "Michael: Great. Is there anything she does need to bring?",
        "Clare: Some of the activities are outdoors, so she'll need sun cream and a hat every day, especially if it's as hot as last summer. And comfortable trainers for the climbing, of course.",
        "Michael: A hat. I'll make sure she's got one. What time does the day start?",
        "Clare: Doors open at half past eight and we finish at four. Your mother can collect Ella from the main entrance.",
        "Michael: That works. Thank you, Clare, you've been very helpful.",
        "Clare: My pleasure. I'll email you the booking confirmation this afternoon. Bye for now!",
      ),
      questions: [
        {
          question: "BOOKING FORM — Child's surname: _____",
          answers: ["whitlock"],
          explanation: "Michael spells the surname: \"W-H-I-T-L-O-C-K.\"",
          type: "Form completion",
        },
        {
          question: "Child's age: _____",
          answers: ["9", "nine"],
          explanation:
            "Michael first says eight, then corrects himself: \"she turned nine in May.\"",
          type: "Form completion",
        },
        {
          question: "Allergy: _____",
          answers: ["eggs", "egg"],
          explanation: "Michael says, \"She's allergic to eggs.\"",
          type: "Form completion",
        },
        {
          question: "Parent's mobile number: _____",
          answers: ["07700 900382", "07700900382", "07700 900 382"],
          explanation:
            "Michael gives \"oh-seven-seven-oh-oh, nine-oh-oh, three-eight-two\" and Clare reads it back.",
          type: "Form completion",
        },
        {
          question: "Child will be collected by her _____",
          answers: ["grandmother", "grandma", "granny", "nan"],
          explanation:
            "Michael planned to collect her himself but won't finish work in time, \"So it'll be her grandmother.\"",
          type: "Form completion",
        },
        {
          question: "Week beginning: Monday _____ July",
          answers: ["16", "16th", "sixteenth", "the 16th", "the sixteenth"],
          explanation:
            "Michael suggests the fifteenth, but Clare corrects it: \"the first week starts on Monday the sixteenth.\"",
          type: "Table completion",
        },
        {
          question: "Morning activity: _____",
          answers: ["climbing"],
          explanation:
            "Drama and football are rejected; Michael says, \"So I think climbing.\"",
          type: "Table completion",
        },
        {
          question: "Afternoon activity: _____",
          answers: ["pottery"],
          explanation: "Clare says the creative session that week \"is pottery.\"",
          type: "Table completion",
        },
        {
          question: "Cost for the week: £_____",
          answers: ["85", "£85", "eighty-five", "eighty five"],
          explanation:
            "The full price is ninety-five pounds, but with the early booking discount \"it comes to eighty-five pounds.\"",
          type: "Table completion",
        },
        {
          question: "Child must bring: sun cream and a _____",
          answers: ["hat", "sunhat", "sun hat"],
          explanation:
            "Clare says, \"she'll need sun cream and a hat every day\"; a packed lunch is not needed.",
          type: "Table completion",
        },
      ],
    },
  },
  {
    key: "l-s1-3",
    title: "Listening: lost suitcase report",
    skill: "listening",
    testType: "academic",
    minutes: 10,
    content: {
      passage: `Questions 1–6: Complete the form below. Write ONE WORD AND/OR A NUMBER for each answer. Questions 7–10: Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer. ${NOTE}`,
      transcript: lines(
        "Assistant: Good evening, this is the baggage services desk. How can I help you?",
        "Passenger: Hello. I'm afraid my suitcase hasn't arrived. I've been waiting at the carousel for nearly an hour, and everyone else from my flight has gone.",
        "Assistant: Oh dear, I'm sorry to hear that. Don't worry, most missing bags turn up within a day or two. Let me take some details and we'll start tracing it. Can I have your surname, please?",
        "Passenger: Yes, it's Hallworth.",
        "Assistant: And how is that spelt?",
        "Passenger: H-A-L-L-W-O-R-T-H.",
        "Assistant: H-A-L-L-W-O-R-T-H. Thank you, Mr Hallworth. And which flight were you on?",
        "Passenger: Let me just check my boarding pass… It was LX three-eight-one. Oh, no, sorry, I'm reading it wrong. Three-one-eight. LX three-one-eight.",
        "Assistant: LX three-one-eight. That's the evening flight from Zurich, is that right?",
        "Passenger: Yes, from Zurich. I changed planes there, though. I actually started the journey in Oslo this morning.",
        "Assistant: Ah, that may explain it. Bags often get left behind when the connection is short. How long did you have in Zurich?",
        "Passenger: Only about forty minutes, and the first flight was late.",
        "Assistant: Then it's quite possible the bag is still in Zurich. Now, can you describe the suitcase for me?",
        "Passenger: It's a large one, hard-sided, with four wheels. The colour is… well, my wife's is grey, and we have a matching pair, so I always get them confused. No, mine is the green one. Definitely green.",
        "Assistant: Green. And is there anything that would help us recognise it? A label, a sticker, anything like that?",
        "Passenger: Yes, my wife tied a yellow ribbon on the handle so we could spot it easily on the carousel. Not that it helped today!",
        "Assistant: A yellow ribbon on the handle. That's very useful, actually. And roughly what was inside the case?",
        "Passenger: Mostly clothes, and my walking boots. We're here for a hiking holiday, so the boots are the main thing I need. I can buy a few T-shirts, but good boots are expensive.",
        "Assistant: I understand. I'll note the boots. Now, where would you like us to deliver the bag when it arrives? We can send it straight to you, free of charge.",
        "Passenger: Could I just come back to the airport and collect it?",
        "Assistant: You could, but it's an hour from the city by bus, so most people prefer delivery.",
        "Passenger: Yes, that makes more sense. We're staying at the Belmont Hotel for the first three nights.",
        "Assistant: Is that B-E-L-M-O-N-T?",
        "Passenger: That's right. It's on Castle Street, near the station.",
        "Assistant: And do you know your room number?",
        "Passenger: Yes, it's on the key card they sent us. Room fifteen. Hang on, no, I'm looking at the old booking. It's fifty. Five-oh.",
        "Assistant: Room fifty. And a phone number we can reach you on? A mobile is best, as the driver will call before delivery.",
        "Passenger: It's oh-seven-seven-oh-oh, nine-oh-oh, one-four-seven.",
        "Assistant: Oh-seven-seven-oh-oh, nine-oh-oh, one-four-seven. Lovely. Now, one more thing you should know. While you're waiting, you can buy essential items, like toiletries and a change of clothes, and the airline will pay you back.",
        "Passenger: Oh, that's good. Is there a limit?",
        "Assistant: There is. It used to be thirty pounds a day, but it's now forty pounds a day, for up to five days. Just keep all your receipts and send them in with the claim form.",
        "Passenger: Forty pounds a day. And what if the bag never turns up?",
        "Assistant: That's very rare, but if it hasn't been found after twenty-one days, you can make a full claim for the contents. I'll give you a leaflet that explains it all.",
        "Passenger: Thanks. Will I get any kind of reference?",
        "Assistant: Yes, here's your file reference. It's printed at the top of this sheet. You can use it to check the progress online, and we'll text you as soon as the bag is located.",
        "Passenger: Thank you. You've been very kind.",
        "Assistant: Not at all. I hope you get your boots back in time for your first walk. Enjoy your stay.",
      ),
      questions: [
        {
          question: "MISSING BAGGAGE REPORT — Passenger's surname: _____",
          answers: ["hallworth"],
          explanation: "The passenger spells it: \"H-A-L-L-W-O-R-T-H.\"",
          type: "Form completion",
        },
        {
          question: "Flight number: LX _____",
          answers: ["318", "lx318", "lx 318"],
          explanation:
            "He first reads \"three-eight-one\" but corrects it: \"Three-one-eight. LX three-one-eight.\"",
          type: "Form completion",
        },
        {
          question: "Flight arrived from: _____",
          answers: ["zurich"],
          explanation:
            "The assistant confirms it is the evening flight from Zurich; Oslo is where the journey started.",
          type: "Form completion",
        },
        {
          question: "Colour of suitcase: _____",
          answers: ["green"],
          explanation:
            "Grey is his wife's case; he says, \"mine is the green one.\"",
          type: "Form completion",
        },
        {
          question: "Distinguishing feature: a yellow _____ on the handle",
          answers: ["ribbon"],
          explanation:
            "\"My wife tied a yellow ribbon on the handle.\"",
          type: "Form completion",
        },
        {
          question: "Most important contents: walking _____",
          answers: ["boots"],
          explanation:
            "He says the case holds clothes and \"my walking boots… the boots are the main thing I need.\"",
          type: "Form completion",
        },
        {
          question: "DELIVERY — Hotel name: the _____ Hotel",
          answers: ["belmont"],
          explanation:
            "Collecting from the airport is rejected; the bag goes to the Belmont Hotel, spelt \"B-E-L-M-O-N-T.\"",
          type: "Note completion",
        },
        {
          question: "Room number: _____",
          answers: ["50", "fifty"],
          explanation:
            "He first says fifteen from the old booking, then corrects it: \"It's fifty. Five-oh.\"",
          type: "Note completion",
        },
        {
          question: "Mobile number: _____",
          answers: ["07700 900147", "07700900147", "07700 900 147"],
          explanation:
            "He gives \"oh-seven-seven-oh-oh, nine-oh-oh, one-four-seven\" and the assistant reads it back.",
          type: "Note completion",
        },
        {
          question: "Money for essential items: up to £_____ per day",
          answers: ["40", "£40", "forty"],
          explanation:
            "\"It used to be thirty pounds a day, but it's now forty pounds a day.\"",
          type: "Note completion",
        },
      ],
    },
  },
];
