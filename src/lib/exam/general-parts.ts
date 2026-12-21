import type { Exercise } from "../practice";

type Detail = readonly [question: string, answer: string, evidence: string];
function part(key: string, title: string, passage: string, details: Detail[]): Exercise {
  return {
    key, title, skill: "reading", testType: "general", minutes: 20,
    content: {
      passage,
      questions: details.map(([question, answer, evidence]) => ({
        question: `${question} Write NO MORE THAN THREE WORDS AND/OR A NUMBER from the text.`,
        answers: [answer, ...answerAlternatives(answer)], explanation: evidence, type: "Short answer",
      })),
    },
  };
}

function answerAlternatives(answer: string): string[] {
  const numbers: Record<string, string> = {
    two: "2", three: "3", four: "4", six: "6", seven: "7", eight: "8",
    fourteen: "14", fifteen: "15", twenty: "20", "twenty-one": "21",
    "twenty-eight": "28", thirty: "30", forty: "40", sixty: "60",
  };
  if (numbers[answer]) return [numbers[answer], answer.replaceAll("-", " ")];
  if (/^(monday|tuesday|wednesday|thursday|friday|saturday|sunday)s$/.test(answer))
    return [answer.slice(0, -1)];
  return [];
}

export const GENERAL_NOTICES: Exercise[] = [
  part("general-library", "Westfield Library visitor guide", `Westfield Library

Joining and borrowing
Membership is free for people living in Westfield. Bring a utility bill showing your current address when you register. Your card is issued at the information desk. Members can borrow eight books at once for twenty-one days. Books can be renewed online unless they have been reserved by another reader. Magazines are available for reading inside the library but cannot be borrowed. If you lose a book, report it to a librarian before buying a replacement: a suitable edition must be agreed first.

Using the building
The library closes at 7 pm on weekdays and at 4 pm on Saturdays. It does not open on Sundays. Public computers must be booked through the website; each booking lasts sixty minutes. Printing costs 20 pence per black-and-white page. The quiet study room is upstairs, while group discussions are welcome in the ground-floor community room. The lift is beside the stairs. Food is allowed only in the cafe; drinks with secure lids may be taken into other areas.

Events and access
The children's story session takes place every Wednesday at 10 am. Parents must remain with their children throughout the session. The monthly repair club meets in the community room and welcomes small household items, but not large appliances. Entry is through the side door after normal opening hours. Bicycle racks are next to that door. Visitors arriving by bus should use service 26, which stops opposite the library.`, [
    ["Which document proves a new member's address?", "utility bill", "The registration instructions require a utility bill."],
    ["Where are membership cards issued?", "information desk", "Cards are issued at the information desk."],
    ["How many books can be borrowed at once?", "eight", "The borrowing limit is eight books."],
    ["For how many days can books be borrowed?", "twenty-one", "Books are lent for twenty-one days."],
    ["Which publications cannot be borrowed?", "magazines", "Magazines must remain inside the library."],
    ["At what time does the library close on weekdays (pm)?", "7", "Weekday closing time is 7 pm."],
    ["On which day is the library closed?", "sundays", "It does not open on Sundays."],
    ["How many minutes does a computer booking last?", "sixty", "Each booking lasts sixty minutes."],
    ["How much does a black-and-white page cost, in pence?", "20", "Printing costs 20 pence per page."],
    ["Where is the quiet study room?", "upstairs", "The quiet study room is upstairs."],
    ["On which day is the children's story session?", "wednesday", "The session takes place every Wednesday."],
    ["Which entrance is used after normal opening hours?", "side door", "After-hours entry is through the side door."],
    ["Which bus service stops opposite the library?", "26", "Visitors should use service 26."],
  ]),
  part("general-museum", "Harbour Museum visitor information", `Harbour Museum

Tickets and opening
The museum is housed in a former warehouse beside the harbour. Doors open at 10 am and close at 6 pm from Tuesday to Sunday; the building is closed on Mondays for maintenance. Adult admission is £12 and includes all permanent galleries. Children under twelve enter free with a paying adult. Tickets for the temporary exhibition must be purchased separately. Online tickets can be shown on a phone, so there is no need to print them.

Planning your visit
Large bags must be placed in lockers near reception. A refundable deposit of £2 is needed for each locker. Photography without flash is permitted in the permanent galleries but prohibited in the temporary exhibition. A free guided tour starts at reception at 11 am and lasts forty minutes. Places are limited to fifteen visitors and must be reserved on arrival. Visitors who prefer to explore independently can borrow an audio guide in six languages.

Facilities and events
The cafe on the first floor serves sandwiches and hot drinks until 5 pm. It uses locally supplied ingredients where possible. The gift shop remains open until the museum closes. Families can join a model-building workshop on Saturdays; children must be at least seven years old and accompanied by an adult. Workshop places are booked by telephone. Wheelchairs are available from reception at no charge, and every public floor is served by a lift. The nearest railway station is Dockside, a ten-minute walk away. There is no visitor car park at the museum.`, [
    ["What type of building originally housed the museum?", "warehouse", "The museum occupies a former warehouse."],
    ["On which day is the museum closed?", "mondays", "Mondays are reserved for maintenance."],
    ["What does adult admission cost in pounds?", "12", "Adult admission is £12."],
    ["Which exhibition requires a separate ticket?", "temporary exhibition", "The temporary exhibition is not included in admission."],
    ["Where must large bags be placed?", "lockers", "Large bags must be stored in lockers."],
    ["What deposit is required for a locker, in pounds?", "2", "Each locker needs a refundable £2 deposit."],
    ["Where does the guided tour start?", "reception", "Tours start at reception."],
    ["How many minutes does the tour last?", "forty", "The guided tour lasts forty minutes."],
    ["What is the maximum number of visitors on a tour?", "fifteen", "Tours are limited to fifteen visitors."],
    ["On which floor is the cafe?", "first floor", "The cafe is on the first floor."],
    ["On which day is the model-building workshop?", "saturdays", "Family workshops take place on Saturdays."],
    ["How are workshop places booked?", "telephone", "Workshop bookings are made by telephone."],
    ["What is the nearest railway station called?", "dockside", "Dockside is the nearest station."],
  ]),
  part("general-sports", "Oakwood Sports Centre membership", `Oakwood Sports Centre

Membership
Monthly membership costs £35 and includes the gym and swimming pool. Fitness classes carry an additional charge, though members receive a discount. New members must complete an induction before using the gym without supervision. Inductions take place on Tuesday and Thursday evenings and can be booked at reception. A towel is required in the gym, and indoor shoes must be worn. Equipment should be wiped down after use.

Pool and classes
The pool is 25 metres long. During school term, lanes are reserved for lessons between 3 pm and 5 pm on weekdays, so general swimming is unavailable then. The first public session each morning begins at 6 am. Children under eight must be accompanied in the water by an adult. A maximum of two children may be supervised by one adult. Swimming caps are recommended but not compulsory. Lockers need a £1 coin, which is returned when the locker is opened.

Bookings and facilities
Classes may be booked seven days ahead through the centre's app. Please cancel at least four hours before the class starts; later cancellations are charged at the full rate. A waiting list operates for popular classes, and places are offered by email. The cafe is next to the pool viewing area. The centre provides free bicycle parking but charges for car parking after the first ninety minutes. Lost property is held at reception for thirty days before being donated to charity. Valuables are kept separately and must be described accurately before collection.`, [
    ["What is the monthly membership fee, in pounds?", "35", "Monthly membership costs £35."],
    ["What must new members complete before using the gym alone?", "induction", "New members must complete an induction."],
    ["What must members bring to use in the gym?", "towel", "A towel is required in the gym."],
    ["What type of shoes must be worn?", "indoor shoes", "Indoor shoes must be worn in the gym."],
    ["How long is the pool, in metres?", "25", "The pool is 25 metres long."],
    ["At what time does public swimming begin each morning (am)?", "6", "The first public session begins at 6 am."],
    ["Children below what age must be accompanied in the water?", "eight", "Children under eight must be accompanied."],
    ["What is the maximum number of children one adult may supervise?", "two", "One adult may supervise up to two children."],
    ["Which recommended item is not compulsory for swimming?", "swimming caps", "Swimming caps are recommended but not compulsory."],
    ["How many days ahead can classes be booked?", "seven", "Bookings open seven days ahead."],
    ["How many hours before a class must a booking be cancelled to avoid the full charge?", "four", "Cancellations must be made at least four hours ahead."],
    ["How are waiting-list places offered?", "email", "Places are offered by email."],
    ["For how many days is lost property held?", "thirty", "Lost property is held for thirty days."],
  ]),
];

export const GENERAL_WORK: Exercise[] = [
  part("general-hotel", "Working at Seaview Hotel", `Seaview Hotel: employee information

Arrival and appearance
On your first morning, report to the staff entrance at 8 am. Your manager will introduce you to your team and provide a uniform. Employees must wear a name badge whenever they are on duty. Uniforms are cleaned by the hotel laundry, but staff must provide their own black shoes. Personal belongings should be placed in the lockers in the basement; bags are not allowed in guest service areas.

Guest service and safety
All employees attend a customer service workshop during their first week. The workshop is held in the conference room and lasts three hours. If a guest reports a lost item, record the details in the reception log and inform the duty manager. Found valuables are placed in the office safe. Staff must never give a guest's room number to a caller without permission. In an evacuation, direct guests to the garden assembly point and do not use the lifts. Any injury, however minor, must be entered in the accident book.

Rotas and benefits
The following week's rota is published every Friday. Requests to swap shifts must be approved by the department supervisor before arrangements are made. A meal is provided without charge for every shift lasting more than five hours. Meals must be eaten in the staff dining room. Applications for annual leave should be submitted at least three weeks in advance. After six months of employment, staff can apply for discounted stays at partner hotels. Discounts depend on room availability and cannot be used during public holidays.`, [
    ["Which entrance should new staff use?", "staff entrance", "New staff report to the staff entrance."],
    ["At what time should new employees arrive (am)?", "8", "The first-morning arrival time is 8 am."],
    ["What must be worn whenever employees are on duty?", "name badge", "A name badge is required on duty."],
    ["What colour must employees' own shoes be?", "black", "Staff must provide their own black shoes."],
    ["Where are staff lockers located?", "basement", "The lockers are in the basement."],
    ["Where is the customer service workshop held?", "conference room", "The workshop takes place in the conference room."],
    ["How many hours does the workshop last?", "three", "The workshop lasts three hours."],
    ["Where are lost-item reports recorded?", "reception log", "Lost-item details go in the reception log."],
    ["Where are found valuables stored?", "office safe", "Found valuables are placed in the office safe."],
    ["Where is the evacuation assembly point?", "garden", "The assembly point is in the garden."],
    ["On which day is the next rota published?", "friday", "The next week's rota is published every Friday."],
    ["Where must staff meals be eaten?", "staff dining room", "Meals must be eaten in the staff dining room."],
    ["After how many months can employees apply for discounted hotel stays?", "six", "Discount eligibility begins after six months."],
  ]),
  part("general-delivery", "Northline delivery team handbook", `Northline: information for delivery staff

Before departure
Drivers begin each shift by collecting a route sheet from dispatch. Check the vehicle's tyres, lights and mirrors before leaving the depot. Any defect must be reported to the fleet manager; a replacement vehicle will be arranged if necessary. Fuel cards are kept in the glove compartment. They can be used only for the assigned vehicle, and receipts must be submitted at the end of the shift. Drivers must carry their licence while working.

Deliveries
Parcels are scanned using a handheld device at every delivery. If a customer is absent, leave a calling card and return the parcel to the depot unless the route sheet authorises a safe place. Parcels containing medicine must never be left unattended. A signature is required for all items valued above £100. Customers wishing to change their delivery address should contact the service centre; drivers cannot accept address changes themselves. For heavy parcels, use the trolley provided in the vehicle rather than lifting alone.

Breaks and communication
A thirty-minute break must be taken before completing six hours of work. Inform dispatch when starting and finishing your break so urgent collections can be reassigned. Company phones must not be used while the vehicle is moving. Calls should be returned only after parking safely. Report a road accident to the emergency services first if anyone is injured, then contact dispatch. The monthly safety briefing is held on the first Monday of each month. Attendance is compulsory, and any employee unable to attend must arrange a replacement session with their supervisor.`, [
    ["What document is collected from dispatch?", "route sheet", "Drivers collect a route sheet."],
    ["Who should receive reports of vehicle defects?", "fleet manager", "Defects are reported to the fleet manager."],
    ["Where are fuel cards kept?", "glove compartment", "Fuel cards are kept in the glove compartment."],
    ["What proof of fuel purchases must be submitted?", "receipts", "Drivers submit receipts at the end of each shift."],
    ["What must drivers carry while working?", "licence", "Drivers must carry their licence."],
    ["What should be left if a customer is absent?", "calling card", "A calling card must be left."],
    ["What type of contents must never be left unattended?", "medicine", "Parcels containing medicine must not be left unattended."],
    ["Above what value, in pounds, is a signature required?", "100", "A signature is required for items above £100."],
    ["Who should customers contact to change an address?", "service centre", "Customers must contact the service centre."],
    ["What equipment should be used for heavy parcels?", "trolley", "A trolley is supplied for heavy parcels."],
    ["How many minutes must the break last?", "thirty", "A thirty-minute break is required."],
    ["Who must be informed when a break starts and finishes?", "dispatch", "Dispatch must be informed about breaks."],
    ["On which day is the monthly safety briefing held?", "monday", "It takes place on the first Monday of each month."],
  ]),
  part("general-shop", "Meadow Books staff guide", `Meadow Books: starting your job

Opening the shop
The opening team arrives at 8:30 am, half an hour before customers are admitted. Two employees must be present before the front door is unlocked. Collect the till float from the manager and check it before taking any payments. Deliveries are accepted at the rear entrance. Compare every delivery against the invoice and mark damaged books before placing them in the stockroom. Do not put damaged copies on display.

Serving customers
Books not held in stock can be ordered through the supplier portal. Give customers an estimated arrival date, but explain that it is not guaranteed. A deposit is required for special orders costing more than £40. Customers receive a text message when an order is ready. Orders are held for fourteen days unless another arrangement has been agreed. Refunds for unwanted books require a receipt and must be requested within twenty-eight days. This policy does not affect customers' rights concerning faulty goods. Gift cards cannot be exchanged for cash.

Working arrangements
Employees receive a twenty-minute paid break during a four-hour shift. Longer shifts include an additional unpaid meal break. Personal phone calls should be made in the staff room, and phones must remain silent on the shop floor. Staff discounts begin after the probation period, which lasts three months. Discounts apply to books but not stationery or gift cards. All staff attend a stocktaking session twice a year. The dates are announced six weeks ahead so employees can plan their availability. Training in the new ordering system takes place in the office on Wednesdays.`, [
    ["How many employees must be present before the front door is unlocked?", "two", "Two employees must be present."],
    ["What must be collected from the manager before payments are taken?", "till float", "The opening team collects and checks the till float."],
    ["Which entrance is used for deliveries?", "rear entrance", "Deliveries are accepted at the rear entrance."],
    ["Which document should each delivery be checked against?", "invoice", "Deliveries are compared with the invoice."],
    ["Which system is used to order books not in stock?", "supplier portal", "Staff use the supplier portal."],
    ["Above what special-order price, in pounds, is a deposit required?", "40", "Deposits are needed for special orders over £40."],
    ["How are customers notified that an order is ready?", "text message", "Customers receive a text message."],
    ["For how many days are orders normally held?", "fourteen", "Orders are held for fourteen days."],
    ["What is required for a refund on an unwanted book?", "receipt", "A receipt is required for an unwanted-book refund."],
    ["Within how many days must a refund for an unwanted book be requested?", "twenty-eight", "The refund window is twenty-eight days."],
    ["How many minutes is the paid break during a four-hour shift?", "twenty", "The paid break lasts twenty minutes."],
    ["How many months does probation last?", "three", "Probation lasts three months."],
    ["On which day is ordering-system training held?", "wednesdays", "Training takes place on Wednesdays."],
  ]),
];
