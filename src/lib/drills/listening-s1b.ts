import type { Exercise } from "../practice";

const NOTE =
  "This is an original practice section with a synthetic voice, not an official IELTS recording.";

/** One dialogue line per array entry; the player reads each "Name:" line in its own voice. */
const lines = (...l: string[]) => l.join("\n");

export const listeningS1b: Exercise[] = [
  {
    key: "l-s1-4",
    title: "Listening: car rental enquiry",
    skill: "listening",
    testType: "academic",
    minutes: 10,
    content: {
      passage: `Questions 1–5: Complete the form below. Write ONE WORD AND/OR A NUMBER for each answer. Questions 6–7: Choose the correct letter, A, B or C. Questions 8–10: Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer. ${NOTE}`,
      transcript: lines(
        "Agent: Good morning, Swift Car Hire, this is Paula. How can I help you?",
        "Customer: Hi, I'd like to book a car for a family holiday next month, please.",
        "Agent: Certainly. I'll take a few details and then we can look at what's available. Could I have your surname first?",
        "Customer: Yes, it's Brannigan.",
        "Agent: Could you spell that for me?",
        "Customer: B-R-A-N-N-I-G-A-N.",
        "Agent: B-R-A-N-N-I-G-A-N. Thank you, Mr Brannigan. And when would you like to pick the car up?",
        "Customer: We land on the ninth of August, so… oh, hang on. No, the ninth is when we leave home. We spend two nights with my sister first, so we'd need the car on the eleventh.",
        "Agent: So that's pick-up on the eleventh of August. And for how long?",
        "Customer: I was going to say a week, but we fly home on the Saturday, so it's really only five days.",
        "Agent: Five days, returning on the sixteenth. That's fine. Now, how many people will be travelling?",
        "Customer: There are five of us. My wife and I, our two teenagers, and my father-in-law is joining us too.",
        "Agent: Oh, I see. And will you have much luggage?",
        "Customer: Quite a lot, I'm afraid. Two big suitcases, and my son is bringing his golf clubs.",
        "Agent: Well, a small hatchback is out of the question, then. An estate car would seat five, but it would be a very tight squeeze with all those bags. I'd really recommend a people carrier. It has seven seats, so you can fold two of them down for the luggage.",
        "Customer: That makes sense. Let's go for the people carrier.",
        "Agent: Good choice. Now, the standard rate for that model is forty-six pounds a day, but because you're booking more than four weeks ahead, you get our early booking rate, which is thirty-nine pounds a day.",
        "Customer: Thirty-nine. Is that thirty-nine or thirty-five?",
        "Agent: Thirty-nine. Three, nine.",
        "Customer: Great. Does that include insurance?",
        "Agent: Basic cover is included, but you'd pay the first eight hundred pounds of any damage. Or there's full cover for an extra twelve pounds a day, and then you'd pay nothing at all.",
        "Customer: Hmm. I'd normally just take the basic, but my wife made me promise. After what happened last year in Spain, she said never again. So, full cover, please.",
        "Agent: I'll add full cover. Is there anything else you'd like with the car? We can supply a satnav, roof boxes, that kind of thing.",
        "Customer: We'll use our phones for directions. But my nephew might come along for a day or two, and he's only four, so could we have a child seat?",
        "Agent: Of course. A child seat is five pounds a day, or you can just pay for the days you need it.",
        "Customer: Let's have it for the whole time. It's easier.",
        "Agent: No problem. Now, where would you like to collect the car? Our airport desk is closed for refurbishment until September, I'm afraid.",
        "Customer: Oh. Where's the nearest branch, then?",
        "Agent: It's in town, on Marlow Street. That's M-A-R-L-O-W. It's right next to the bus station, and there's a shuttle bus from the airport every twenty minutes.",
        "Customer: M-A-R-L-O-W. Fine. What time do you open?",
        "Agent: We open at eight, but the cars for the morning aren't usually ready until nine. What time would suit you?",
        "Customer: Could we say half past nine? That gives us time to get breakfast.",
        "Agent: Half past nine it is. And when you come, you'll need to bring your driving licence, of course.",
        "Customer: Anything else?",
        "Agent: Yes. As your licence was issued outside the country, we'll also need to see your passport. And payment has to be by credit card; we can't accept debit cards for the security deposit.",
        "Customer: Licence, passport, credit card. Got it.",
        "Agent: Lovely. I'll send the confirmation by email in the next few minutes. Is there anything else I can help with?",
        "Customer: No, that's everything. Thanks, Paula.",
        "Agent: You're welcome. Enjoy your holiday, Mr Brannigan.",
      ),
      questions: [
        {
          question: "CAR HIRE BOOKING — Customer's surname: _____",
          answers: ["brannigan"],
          explanation: "The customer spells it: \"B-R-A-N-N-I-G-A-N.\"",
          type: "Form completion",
        },
        {
          question: "Pick-up date: _____ August",
          answers: ["11", "11th", "eleventh", "the 11th", "the eleventh"],
          explanation:
            "The ninth is when they leave home; \"we'd need the car on the eleventh.\"",
          type: "Form completion",
        },
        {
          question: "Length of hire: _____ days",
          answers: ["5", "five"],
          explanation:
            "He was going to say a week, but \"it's really only five days.\"",
          type: "Form completion",
        },
        {
          question: "Number of passengers (including driver): _____",
          answers: ["5", "five"],
          explanation: "\"There are five of us.\"",
          type: "Form completion",
        },
        {
          question: "Daily rate: £_____",
          answers: ["39", "£39", "thirty-nine", "thirty nine"],
          explanation:
            "The standard rate is forty-six pounds, but the early booking rate is \"thirty-nine pounds a day… Three, nine.\"",
          type: "Form completion",
        },
        {
          question:
            "Which type of car does the customer choose? A a small hatchback B an estate car C a people carrier",
          answers: ["c"],
          explanation:
            "The hatchback is too small and the estate would be a tight squeeze, so he chooses the people carrier.",
          type: "Multiple choice",
        },
        {
          question:
            "Which insurance does the customer take? A full cover B basic cover only C no insurance",
          answers: ["a"],
          explanation:
            "He would normally take basic cover, but his wife made him promise: \"So, full cover, please.\"",
          type: "Multiple choice",
        },
        {
          question: "Extra item: a child _____",
          answers: ["seat", "car seat"],
          explanation:
            "They don't need a satnav, but ask for \"a child seat\" for the nephew.",
          type: "Note completion",
        },
        {
          question: "Collect from branch on _____ Street",
          answers: ["marlow"],
          explanation:
            "The airport desk is closed; the branch is on Marlow Street, spelt \"M-A-R-L-O-W.\"",
          type: "Note completion",
        },
        {
          question: "Bring: driving licence, credit card and _____",
          answers: ["passport", "a passport", "your passport"],
          explanation:
            "Because the licence was issued abroad, \"we'll also need to see your passport.\"",
          type: "Note completion",
        },
      ],
    },
  },
  {
    key: "l-s1-5",
    title: "Listening: registering at a medical clinic",
    skill: "listening",
    testType: "academic",
    minutes: 10,
    content: {
      passage: `Questions 1–6: Complete the form below. Write ONE WORD AND/OR A NUMBER for each answer. Questions 7–8: Choose the correct letter, A, B or C. Questions 9–10: Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer. ${NOTE}`,
      transcript: lines(
        "Receptionist: Good afternoon, Parkside Medical Centre. How can I help?",
        "Hannah: Hello. I've just moved to the area and I'd like to register as a new patient, please.",
        "Receptionist: Of course. Normally we'd ask you to fill in a form online, but I can take the details over the phone now if that's easier.",
        "Hannah: That would be great, thank you.",
        "Receptionist: Right. Can I have your full name?",
        "Hannah: Hannah Fairclough.",
        "Receptionist: And how do you spell your surname?",
        "Hannah: F-A-I-R-C-L-O-U-G-H.",
        "Receptionist: F-A-I-R-C-L-O-U-G-H. Thank you. And your date of birth?",
        "Hannah: The twenty-third of March, nineteen ninety-eight. Oh, sorry, I'm getting mixed up with my brother's birthday. Mine's the twenty-second. Twenty-second of March, nineteen ninety-eight.",
        "Receptionist: Twenty-second of March. And what's your new address?",
        "Hannah: It's Flat four, Quayside Court.",
        "Receptionist: Is that Q-U-A-Y?",
        "Hannah: Yes, Q-U-A-Y-S-I-D-E. It's one of the new buildings down by the river.",
        "Receptionist: Oh yes, I know them. That's well within our area, so there's no problem there. Can I ask your occupation?",
        "Hannah: Well, I trained as a teacher, but I haven't taught for a few years. I work as an engineer now, for the water company.",
        "Receptionist: Engineer. Thank you. And where were you registered before?",
        "Hannah: I grew up in Manchester, but for the last five years I've been living in Leeds, so my previous doctor was in Leeds.",
        "Receptionist: Leeds. We'll request your records from them, so you don't need to do anything about that. It usually takes about six weeks for them to arrive.",
        "Hannah: OK, that's good.",
        "Receptionist: Now, do you have any allergies?",
        "Hannah: Just one. I'm allergic to penicillin. I had quite a bad reaction to it when I was a child.",
        "Receptionist: Penicillin. I'll put that at the top of your record so the doctors see it straight away. Are you taking any regular medication?",
        "Hannah: No, nothing.",
        "Receptionist: Fine. Now, we send out reminders before appointments. Most people choose a text message. Would that suit you?",
        "Hannah: Actually, I'm about to change my phone contract, so my mobile number will be different next week. Could you use email instead?",
        "Receptionist: Of course. We'll send reminders by email, then. And you can update your number with us whenever you've got the new one.",
        "Hannah: Thanks.",
        "Receptionist: The last thing is the new-patient health check. We offer it to everyone who registers.",
        "Hannah: Do I have to have it?",
        "Receptionist: It's not compulsory, but we do recommend it. It only takes about twenty minutes, and it's with one of our practice nurses rather than a doctor. They'll check your blood pressure, your weight, that sort of thing.",
        "Hannah: That sounds sensible. When could I come in?",
        "Receptionist: Let me see… The first free appointment is next Tuesday morning.",
        "Hannah: Tuesday's no good, I'm afraid, I'm at a training course all day. Is there anything later in the week?",
        "Receptionist: There's Friday morning. I've got ten fifteen or ten forty.",
        "Hannah: Ten fifteen would be a bit of a rush, because I have to drop my car at the garage first. Could I have the later one?",
        "Receptionist: Ten forty on Friday, then. Please arrive five minutes early and come to the main reception desk.",
        "Hannah: Ten forty, Friday. Do I need to bring anything?",
        "Receptionist: Just some photo ID, and if you have one, a recent letter showing your new address.",
        "Hannah: I can do that. Thanks so much.",
        "Receptionist: You're welcome, Hannah. We'll see you on Friday.",
      ),
      questions: [
        {
          question: "NEW PATIENT REGISTRATION — Surname: _____",
          answers: ["fairclough"],
          explanation: "Hannah spells it: \"F-A-I-R-C-L-O-U-G-H.\"",
          type: "Form completion",
        },
        {
          question: "Date of birth: _____ March 1998",
          answers: [
            "22",
            "22nd",
            "twenty-second",
            "twenty second",
            "the 22nd",
            "the twenty-second",
          ],
          explanation:
            "She first says the twenty-third (her brother's birthday), then corrects it: \"Mine's the twenty-second.\"",
          type: "Form completion",
        },
        {
          question: "Address: Flat 4, _____ Court",
          answers: ["quayside"],
          explanation: "She spells it: \"Q-U-A-Y-S-I-D-E.\"",
          type: "Form completion",
        },
        {
          question: "Occupation: _____",
          answers: ["engineer", "an engineer"],
          explanation:
            "She trained as a teacher, but \"I work as an engineer now.\"",
          type: "Form completion",
        },
        {
          question: "Previous doctor was in: _____",
          answers: ["leeds"],
          explanation:
            "She grew up in Manchester, but \"my previous doctor was in Leeds.\"",
          type: "Form completion",
        },
        {
          question: "Allergic to: _____",
          answers: ["penicillin"],
          explanation: "\"I'm allergic to penicillin.\"",
          type: "Form completion",
        },
        {
          question:
            "How will the clinic send appointment reminders? A by text message B by email C by phone call",
          answers: ["b"],
          explanation:
            "Most people choose text, but her number is changing, so she asks for email instead.",
          type: "Multiple choice",
        },
        {
          question:
            "What does the receptionist say about the health check? A Every new patient must have one. B It takes about an hour. C It is done by a nurse.",
          answers: ["c"],
          explanation:
            "It is not compulsory and takes about twenty minutes; \"it's with one of our practice nurses rather than a doctor.\"",
          type: "Multiple choice",
        },
        {
          question: "HEALTH CHECK — Day: _____",
          answers: ["friday"],
          explanation:
            "Tuesday is offered first, but she has a training course, so she takes Friday.",
          type: "Note completion",
        },
        {
          question: "Time: _____ a.m.",
          answers: ["10.40", "10:40", "ten forty", "10 40", "10.40am", "10:40am"],
          explanation:
            "Ten fifteen would be a rush, so she takes the later appointment: \"Ten forty on Friday.\"",
          type: "Note completion",
        },
      ],
    },
  },
  {
    key: "l-s1-6",
    title: "Listening: furniture delivery",
    skill: "listening",
    testType: "academic",
    minutes: 10,
    content: {
      passage: `Questions 1–5: Complete the form below. Write ONE WORD AND/OR A NUMBER for each answer. Questions 6–7: Choose the correct letter, A, B or C. Questions 8–10: Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer. ${NOTE}`,
      transcript: lines(
        "Assistant: Good morning, Oakwood Furniture, customer orders. My name's Daniel. How can I help?",
        "Customer: Hello. I placed an order in your shop on Saturday, and I need to make a couple of changes and arrange the delivery.",
        "Assistant: No problem at all. Can I have the name the order is under?",
        "Customer: It's Pemberton. Lucy Pemberton.",
        "Assistant: Could you spell the surname, please?",
        "Customer: P-E-M-B-E-R-T-O-N.",
        "Assistant: P-E-M-B-E-R-T-O-N. Yes, here it is. A dining table and six matching chairs.",
        "Customer: That's right. The thing is, when I got home and measured the room, I realised six chairs won't fit. So could I change it to four chairs?",
        "Assistant: Certainly. I'll change that to four. And the table, you chose the walnut finish, didn't you?",
        "Customer: I did, but the salesman said walnut might take a long time to come in.",
        "Assistant: Yes, I'm afraid walnut is out of stock until October. The oak and the white painted versions are both available now.",
        "Customer: I definitely don't want white; it'd show every mark. Oak is fine. Could you change it to oak?",
        "Assistant: Oak it is. The price is the same, so there's nothing extra to pay. Now, let's arrange the delivery. Can I confirm the address?",
        "Customer: It's seventeen Hazelmere Lane.",
        "Assistant: Is that H-A-Z-E-L?",
        "Customer: Yes, H-A-Z-E-L-M-E-R-E. Lane.",
        "Assistant: Thank you. Now, the first available delivery date is Wednesday the fifteenth of May.",
        "Customer: Hmm. I'm at work all day on Wednesdays, and I can't really take time off at the moment. My flat was being painted last week, so I took a lot of days off then. Is there a weekend slot?",
        "Assistant: Let me look… Yes, there's Saturday the eighteenth.",
        "Customer: The eighteenth is perfect. I go on holiday at the beginning of June, so I'd like it all done before then.",
        "Assistant: Saturday the eighteenth of May, then. Now, there's a small issue with the delivery charge. Delivery is free for orders over five hundred pounds, but now that you've removed two chairs, the order comes to four hundred and sixty.",
        "Customer: Oh no. So how much is delivery?",
        "Assistant: Normally it's thirty-five pounds, but as you'd originally qualified for free delivery, I can reduce that to twenty-five pounds.",
        "Customer: Twenty-five. That's kind of you, thanks.",
        "Assistant: Not at all. Is there easy access to the property? Is it a house or a flat?",
        "Customer: It's a flat. I'm on the third floor. There used to be a lift, but it's been out of order for months.",
        "Assistant: Third floor, no lift. I'll put that on the note, so they send two people. Will you need the table assembling?",
        "Customer: Yes, please. I'm hopeless at that sort of thing.",
        "Assistant: Assembly is included in the price. Is there anything else they should know?",
        "Customer: Well, I've got an old table that I'd like to get rid of. Do you take old furniture?",
        "Assistant: We do. We don't offer storage or anything like that, but the team can take your old table away for recycling. There's no charge as long as it's in one piece.",
        "Customer: Oh, brilliant. I was worried I'd have to leave it outside for the council.",
        "Assistant: No need. I'll add that to the order. Now, on the day, the driver will phone you before they arrive.",
        "Customer: How much warning will I get?",
        "Assistant: It used to be about twenty minutes, but customers said that wasn't enough, so now they ring thirty minutes before they arrive.",
        "Customer: Thirty minutes. That's great. Thanks very much, Daniel.",
        "Assistant: You're welcome, Ms Pemberton. You'll get an email confirming all these changes later today.",
      ),
      questions: [
        {
          question: "ORDER AMENDMENT — Customer's surname: _____",
          answers: ["pemberton"],
          explanation: "She spells it: \"P-E-M-B-E-R-T-O-N.\"",
          type: "Form completion",
        },
        {
          question: "New number of chairs: _____",
          answers: ["4", "four"],
          explanation:
            "Six chairs won't fit, so she asks to \"change it to four chairs.\"",
          type: "Form completion",
        },
        {
          question: "Table finish: _____",
          answers: ["oak"],
          explanation:
            "Walnut is out of stock and she doesn't want white, so she chooses oak.",
          type: "Form completion",
        },
        {
          question: "Delivery address: 17 _____ Lane",
          answers: ["hazelmere"],
          explanation: "She spells it: \"H-A-Z-E-L-M-E-R-E.\"",
          type: "Form completion",
        },
        {
          question: "Delivery date: Saturday _____ May",
          answers: ["18", "18th", "eighteenth", "the 18th", "the eighteenth"],
          explanation:
            "Wednesday the fifteenth doesn't suit her, so delivery is \"Saturday the eighteenth of May.\"",
          type: "Form completion",
        },
        {
          question:
            "Why can't the customer accept the first delivery date? A She will be at work. B Her flat is being painted. C She will be on holiday.",
          answers: ["a"],
          explanation:
            "\"I'm at work all day on Wednesdays\"; the painting was last week and her holiday is in June.",
          type: "Multiple choice",
        },
        {
          question:
            "What will happen to the customer's old table? A It will be put into storage. B It will be taken away for recycling. C It will be left outside for the council.",
          answers: ["b"],
          explanation:
            "\"The team can take your old table away for recycling.\"",
          type: "Multiple choice",
        },
        {
          question: "DELIVERY NOTES — Delivery charge: £_____",
          answers: ["25", "£25", "twenty-five", "twenty five"],
          explanation:
            "Delivery is normally thirty-five pounds, but Daniel reduces it \"to twenty-five pounds.\"",
          type: "Note completion",
        },
        {
          question: "Flat is on the _____ floor (no lift)",
          answers: ["third", "3rd", "3"],
          explanation: "\"I'm on the third floor.\" The lift is out of order.",
          type: "Note completion",
        },
        {
          question: "Driver will phone _____ minutes before arrival",
          answers: ["30", "thirty"],
          explanation:
            "\"It used to be about twenty minutes… now they ring thirty minutes before they arrive.\"",
          type: "Note completion",
        },
      ],
    },
  },
];
