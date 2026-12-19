import type { Exercise } from "../practice";

const NOTE =
  "This is an original short drill with a synthetic voice, not an official IELTS recording.";

export const listeningA: Exercise[] = [
  {
    key: "l-a1",
    title: "Listening: bike-share membership",
    skill: "listening",
    testType: "academic",
    minutes: 6,
    content: {
      passage: `Questions 1–3: Complete the form. Write ONE WORD AND/OR A NUMBER for each answer. Questions 4–5: Choose the correct letter, A, B or C. Question 6: Complete the sentence. Write ONE WORD ONLY. ${NOTE}`,
      transcript:
        "Assistant: Good morning, City Cycle Share. How can I help? Customer: Hi, I'd like to sign up for a membership. Assistant: Of course. Can I take your surname? Customer: It's Hartley. That's H-A-R-T-L-E-Y. Assistant: Thank you. And which plan were you thinking of? We have monthly and annual. Customer: I was going to go monthly, but I'll be here for the whole year, so annual makes more sense. Assistant: Good choice. The annual plan is ninety pounds. Oh, sorry, that's last year's price. It's eighty-four pounds now. Customer: Even better. How long can I ride each time? Assistant: Every journey is free for the first forty-five minutes. It used to be thirty, but we extended it in the spring. After that it's one pound for each extra half hour. Customer: And if I lose my card? Assistant: A replacement is five pounds, so keep it somewhere safe. Customer: Will you post the card to me? Assistant: We can, but post takes about ten days at the moment. Most people collect it from our office at the central station. It's ready the next morning. Customer: I'll do that, then. I pass the station every day. Assistant: Perfect. One last thing: you'll need to download our app to unlock the bikes. Customer: What's it called? Assistant: Pedal. P-E-D-A-L. Customer: Great, thanks for your help.",
      questions: [
        {
          question: "Surname: _____",
          answers: ["hartley"],
          explanation: "The customer spells the name: H-A-R-T-L-E-Y.",
          type: "Form completion",
        },
        {
          question: "Type of plan: _____",
          answers: ["annual", "yearly"],
          explanation:
            "The customer considered monthly but decided annual makes more sense.",
          type: "Form completion",
        },
        {
          question: "Price of plan: £_____",
          answers: ["84", "£84", "eighty-four", "eighty four"],
          explanation:
            "Ninety pounds was last year's price; the assistant corrects it to eighty-four pounds.",
          type: "Form completion",
        },
        {
          question:
            "How long is each journey free? A 30 minutes B 60 minutes C 45 minutes",
          answers: ["c"],
          explanation:
            "Journeys are free for the first forty-five minutes; thirty was the old limit.",
          type: "Multiple choice",
        },
        {
          question:
            "How will the customer get the membership card? A by post B from the central station office C from the bike dock",
          answers: ["b"],
          explanation:
            "Post takes ten days, so the customer will collect it from the office at the central station.",
          type: "Multiple choice",
        },
        {
          question:
            "To unlock the bikes, members need an app called _____.",
          answers: ["pedal"],
          explanation: "The assistant says the app is called Pedal and spells it.",
          type: "Sentence completion",
        },
      ],
    },
  },
  {
    key: "l-a2",
    title: "Listening: sports centre induction",
    skill: "listening",
    testType: "academic",
    minutes: 7,
    content: {
      passage: `Questions 1, 3 and 4: Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer. Questions 2 and 5: Choose the correct letter, A, B or C. Question 6: Complete the sentence. Write ONE WORD ONLY. ${NOTE}`,
      transcript:
        "Hello everyone, and welcome to the Westfield University Sports Centre. My name's Dana, and I'll be running your induction today. First, opening hours. During term we open at half past six in the morning. Some of the leaflets say seven, but that's out of date. We close at ten at night. The only days we're completely closed are public holidays. People often assume we shut on Sundays, but we're open then, just with shorter hours. Now, the gym. Before you can use it, you must attend a safety session. These run every Wednesday afternoon in Studio 2. Sorry, Studio 3. Studio 2 is being repainted. Lockers are free, but you'll need to bring your own padlock. Towels can be hired at reception for one pound fifty. Moving on to classes. The most popular class is spinning, which fills up within minutes, so book through the website at least two days in advance. We also offer yoga and boxing, though boxing is suspended this term while we find a new instructor. If you'd like to join a sports team, the person to talk to is our clubs officer, Mr Okafor. That's O-K-A-F-O-R. His office is next to the swimming pool. Finally, please remember your student card: you'll need to scan it every time you enter the building.",
      questions: [
        {
          question: "Opening time during term: _____ a.m.",
          answers: ["6:30", "6.30", "half past six"],
          explanation:
            "The centre opens at half past six; seven is the out-of-date time on old leaflets.",
          type: "Note completion",
        },
        {
          question:
            "When is the centre completely closed? A on Sundays B on public holidays C on Mondays",
          answers: ["b"],
          explanation:
            "Dana says it is only completely closed on public holidays and is open on Sundays.",
          type: "Multiple choice",
        },
        {
          question: "Gym safety sessions are held in Studio _____",
          answers: ["3", "three"],
          explanation:
            "Dana corrects herself from Studio 2 to Studio 3 because Studio 2 is being repainted.",
          type: "Note completion",
        },
        {
          question: "Cost of towel hire: £_____",
          answers: ["1.50", "£1.50", "1.5"],
          explanation: "Towels can be hired for one pound fifty.",
          type: "Note completion",
        },
        {
          question:
            "Which class is NOT available this term? A spinning B yoga C boxing",
          answers: ["c"],
          explanation:
            "Boxing is suspended this term while a new instructor is found.",
          type: "Multiple choice",
        },
        {
          question: "To join a sports team, students should speak to Mr _____.",
          answers: ["okafor"],
          explanation: "The clubs officer is Mr Okafor, spelled O-K-A-F-O-R.",
          type: "Sentence completion",
        },
      ],
    },
  },
  {
    key: "l-a3",
    title: "Listening: hotel booking changes",
    skill: "listening",
    testType: "academic",
    minutes: 7,
    content: {
      passage: `Questions 1, 2 and 4: Complete the booking notes. Write ONE WORD AND/OR A NUMBER for each answer. Questions 3 and 5: Choose the correct letter, A, B or C. Question 6: Complete the sentence. Write ONE WORD AND/OR A NUMBER. ${NOTE}`,
      transcript:
        "Receptionist: Good afternoon, Harbour View Hotel, Lena speaking. Caller: Hello, I booked a room last week and I need to make a few changes. Receptionist: Certainly. What name is the booking under? Caller: Prescott. P-R-E-S-C-O-T-T. Receptionist: Yes, I have it here: a double room arriving on the fourteenth of May for two nights. Caller: That's the first change. Our plans have changed, so we'd like to stay three nights instead of two. Receptionist: That's fine. You'll now check out on the seventeenth. Caller: And my sister's coming too, so I was thinking of a twin room with an extra bed. Actually, no, a family room would be easier. Receptionist: We have one family room free. It's a hundred and twenty pounds a night. Oh, wait, there's a spring discount, so it's a hundred and five. Caller: Great. Is breakfast included? Receptionist: Breakfast is included, but parking isn't. It's eight pounds a day in the underground car park. Caller: We're coming by train anyway, so we won't need it. And what time can we check in? Receptionist: For family rooms, from two o'clock. Normally it's three, but those rooms are ready earlier. Caller: Lovely. Receptionist: I'll send a new confirmation to your email this afternoon.",
      questions: [
        {
          question: "Surname: _____",
          answers: ["prescott"],
          explanation: "The caller spells the name P-R-E-S-C-O-T-T.",
          type: "Note completion",
        },
        {
          question: "New length of stay: _____ nights",
          answers: ["3", "three"],
          explanation:
            "The caller changes the booking from two nights to three nights.",
          type: "Note completion",
        },
        {
          question: "Which room will they have? A double B twin C family",
          answers: ["c"],
          explanation:
            "The caller rejects the twin room idea and chooses a family room.",
          type: "Multiple choice",
        },
        {
          question: "Price per night: £_____",
          answers: ["105", "£105"],
          explanation:
            "The receptionist says £120 then applies a spring discount, making it £105.",
          type: "Note completion",
        },
        {
          question: "How will the guests travel to the hotel? A by car B by train C by coach",
          answers: ["b"],
          explanation:
            "The caller says they are coming by train, so they will not need parking.",
          type: "Multiple choice",
        },
        {
          question: "Guests in family rooms can check in from _____ o'clock.",
          answers: ["2", "two"],
          explanation:
            "Family rooms are ready from two o'clock; three is the normal time.",
          type: "Sentence completion",
        },
      ],
    },
  },
  {
    key: "l-a4",
    title: "Listening: museum tour schedule",
    skill: "listening",
    testType: "academic",
    minutes: 7,
    content: {
      passage: `Questions 1, 3 and 5: Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer. Questions 2 and 6: Choose the correct letter, A, B or C. Question 4: Complete the sentence. Write ONE WORD ONLY. ${NOTE}`,
      transcript:
        "Good morning and welcome to the Calder Museum of Science. I'm Pavel, your guide for today. Let me run through the schedule. We'll begin in the Space Gallery on the ground floor, where you'll see a real piece of a meteorite. We'll spend about forty minutes there. At half past ten, we move upstairs to the Ocean Hall. Originally we planned to visit the Robot Workshop at that time, but it's closed for repairs today, so the Ocean Hall replaces it. The highlight there is a model of a blue whale, which is twenty-five metres long. Some guidebooks say thirty, but that was an older model. Lunch is at twelve fifteen in the museum café on the second floor. If you've brought your own food, you're welcome to eat in the picnic room next to the main entrance instead. After lunch, there's a free talk on climate at one thirty in the lecture theatre. The speaker is Dr Imogen Vance. That's V-A-N-C-E. The talk lasts about forty-five minutes. Then you'll have free time until the museum shop closes at four. Please don't be late for the coach. It leaves from the north gate, not the main entrance, at quarter past four. If anyone gets lost, go to the information desk and ask for me.",
      questions: [
        {
          question: "First stop: the _____ Gallery",
          answers: ["space"],
          explanation: "The tour begins in the Space Gallery on the ground floor.",
          type: "Note completion",
        },
        {
          question:
            "Why will the group visit the Ocean Hall at 10.30? A It is the most popular area. B The Robot Workshop is closed. C The whale model has just arrived.",
          answers: ["b"],
          explanation:
            "Pavel says the Robot Workshop is closed for repairs, so the Ocean Hall replaces it.",
          type: "Multiple choice",
        },
        {
          question: "Length of the whale model: _____ metres",
          answers: ["25", "twenty-five", "twenty five"],
          explanation:
            "The model is twenty-five metres long; thirty refers to an older model.",
          type: "Note completion",
        },
        {
          question: "Visitors with their own food can eat in the _____ room.",
          answers: ["picnic"],
          explanation:
            "People who bring food can eat in the picnic room next to the main entrance.",
          type: "Sentence completion",
        },
        {
          question: "Climate talk speaker: Dr Imogen _____",
          answers: ["vance"],
          explanation: "Pavel spells the speaker's name: V-A-N-C-E.",
          type: "Note completion",
        },
        {
          question:
            "Where does the coach leave from? A the north gate B the main entrance C the museum shop",
          answers: ["a"],
          explanation:
            "The coach leaves from the north gate, not the main entrance.",
          type: "Multiple choice",
        },
      ],
    },
  },
  {
    key: "l-a5",
    title: "Listening: café job enquiry",
    skill: "listening",
    testType: "academic",
    minutes: 7,
    content: {
      passage: `Questions 1 and 5: Choose the correct letter, A, B or C. Questions 2–4: Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer. Question 6: Complete the sentence. Write ONE WORD ONLY. ${NOTE}`,
      transcript:
        "Student: Hi, I saw the sign in your window about a part-time job. Is it still available? Manager: Yes, it is. Are you a student? Student: I am, at the university, so I could only work evenings and weekends. Manager: That's fine. The position is for a barista. Actually, no, we filled that last week. What we need now is a kitchen assistant. Student: That's okay. I've worked in a kitchen before. How many hours a week would it be? Manager: Around fifteen. It could drop to twelve during exam periods, if you need that. Student: And the pay? Manager: Eleven pounds forty an hour, and you get a free meal on every shift. Student: Sounds good. When would I start? Manager: We'd like someone from the first of March. Before that, you'd do a short training session. It's usually on a Monday, but this month it's on Thursday because the chef is away. Student: Thursday is fine. Do I need any special clothes? Manager: We provide the apron and the hat. You just need to bring black trousers and comfortable shoes, non-slip ones ideally. Student: Okay. How do I apply? Manager: Just email your CV to our supervisor. Her name's Rosa Delgado. That's D-E-L-G-A-D-O. Student: Great. Thanks very much.",
      questions: [
        {
          question:
            "Which job is available now? A barista B kitchen assistant C waiter",
          answers: ["b"],
          explanation:
            "The barista job was filled last week; they now need a kitchen assistant.",
          type: "Multiple choice",
        },
        {
          question: "Usual hours per week: _____",
          answers: ["15", "fifteen"],
          explanation:
            "The manager says around fifteen hours; twelve is only during exam periods.",
          type: "Note completion",
        },
        {
          question: "Pay per hour: £_____",
          answers: ["11.40", "£11.40", "11.4"],
          explanation: "The pay is eleven pounds forty an hour.",
          type: "Note completion",
        },
        {
          question: "Day of training session this month: _____",
          answers: ["thursday"],
          explanation:
            "Training is usually on Monday, but this month it is on Thursday.",
          type: "Note completion",
        },
        {
          question:
            "What must staff bring themselves? A an apron B a hat C black trousers",
          answers: ["c"],
          explanation:
            "The café provides the apron and hat; staff bring black trousers.",
          type: "Multiple choice",
        },
        {
          question: "Applicants should email their CV to Rosa _____.",
          answers: ["delgado"],
          explanation: "The supervisor's name is spelled D-E-L-G-A-D-O.",
          type: "Sentence completion",
        },
      ],
    },
  },
  {
    key: "l-a6",
    title: "Listening: community garden briefing",
    skill: "listening",
    testType: "academic",
    minutes: 7,
    content: {
      passage: `Questions 1, 4 and 6: Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer. Questions 2 and 5: Choose the correct letter, A, B or C. Question 3: Complete the sentence. Write ONE WORD ONLY. ${NOTE}`,
      transcript:
        "Right, thanks for coming, everyone. I'm Gail, the coordinator here at Millbrook Community Garden, and this is a quick briefing for new volunteers. We meet every Saturday morning, starting at nine. The old poster says half past nine, but we've moved it earlier because of the summer heat. The first job is always watering, which we do before the sun gets too strong. Please use the rainwater from the tanks rather than the hose. The tap water is only for emergencies. Today's main task is planting. We were going to plant tomatoes, but it's still a bit too cold at night, so instead we'll be putting in beans along the east fence. Tools are kept in the green shed. The code for the padlock is four-seven-two-one. Sorry, four-seven-one-two. Please put tools back clean; we've lost quite a few trowels this year. For safety, gloves are essential, and we have spare pairs, but sturdy boots you'll need to bring yourself. At around eleven we stop for a tea break in the greenhouse. Anything we harvest goes to the food bank on Elm Street, apart from a small basket volunteers can take home. If you have questions during the week, contact our secretary, Mr Thwaite. That's T-H-W-A-I-T-E. His number is on the noticeboard.",
      questions: [
        {
          question: "Saturday start time: _____ a.m.",
          answers: ["9", "nine", "9:00", "9.00"],
          explanation:
            "Gail says they start at nine; half past nine is on the old poster.",
          type: "Note completion",
        },
        {
          question:
            "What should volunteers use to water the plants? A the hose B rainwater from the tanks C tap water",
          answers: ["b"],
          explanation:
            "Gail asks volunteers to use rainwater from the tanks; tap water is only for emergencies.",
          type: "Multiple choice",
        },
        {
          question: "Today, volunteers will plant _____ along the east fence.",
          answers: ["beans"],
          explanation:
            "Tomatoes were planned, but it is too cold, so they will plant beans instead.",
          type: "Sentence completion",
        },
        {
          question: "Shed padlock code: _____",
          answers: ["4712"],
          explanation:
            "Gail first says 4721, then corrects it to four-seven-one-two.",
          type: "Note completion",
        },
        {
          question:
            "What must volunteers bring themselves? A boots B gloves C trowels",
          answers: ["a"],
          explanation:
            "Spare gloves are provided, but volunteers must bring their own sturdy boots.",
          type: "Multiple choice",
        },
        {
          question: "Secretary: Mr _____",
          answers: ["thwaite"],
          explanation: "The secretary's name is spelled T-H-W-A-I-T-E.",
          type: "Note completion",
        },
      ],
    },
  },
];
