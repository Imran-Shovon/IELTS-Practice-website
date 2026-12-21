import type { Exercise } from "../practice";
import type { PracticeQuestion } from "../../db/schema";

const completion = (question: string, answer: string, explanation: string): PracticeQuestion => ({
  question: `${question} Write ONE WORD AND/OR A NUMBER from the text.`,
  answers: [answer, ...({ four: ["4"], five: ["5"], six: ["6"], seven: ["7"], twelve: ["12"], fourteen: ["14"], tuesdays: ["tuesday"] }[answer] ?? [])], explanation, type: "Note completion",
});
const statement = (question: string, answer: string, explanation: string): PracticeQuestion => ({
  question: `${question} Write TRUE, FALSE or NOT GIVEN.`,
  answers: [answer], explanation, type: "True / False / Not Given",
});

// Original General Training material: everyday information, work, then a longer text.
export const generalReading: Exercise[] = [
  {
    key: "exam-general-notices", title: "Community centre notices", skill: "reading", testType: "general", minutes: 20,
    content: {
      passage: `Riverside Community Centre

A. Membership and visits
The centre is open Monday to Friday from 7 am to 9 pm, and on Saturdays from 9 am to 5 pm. It is closed on Sundays. Annual membership costs £24 and includes access to the reading room and discounts on classes. Bring a photograph when you join. Visitors may use the cafe without becoming members. Membership cards are collected from reception, not sent by post.

B. Courses
The beginner photography course meets on Tuesdays at 6 pm. Students must bring a camera; phones are not suitable for this course. There are twelve places, so advance booking is essential. The pottery class meets on Thursdays and includes all materials in its fee. Both courses last six weeks. Children under sixteen may attend pottery only when accompanied by an adult.

C. Borrowing and bookings
Members may borrow up to four books for three weeks. Renewals can be made by telephone unless another member has reserved the book. DVDs must be returned within seven days and cannot be renewed. Meeting rooms can be booked online at least two days in advance. Cancellations made more than 24 hours before a room booking receive a full refund; later cancellations receive no refund.

D. Getting here
Bus 18 stops outside the main entrance. Bicycle parking is behind the building. The small car park is reserved for staff and visitors with a disabled parking permit. Other drivers should use the public car park beside the station. The main entrance has step-free access, and a lift serves the first floor.`,
      questions: [
        completion("Annual membership costs £_____.", "24", "A gives an annual fee of £24."),
        completion("New members must bring a _____.", "photograph", "A asks new members to bring a photograph."),
        completion("Membership cards are collected from _____.", "reception", "A states that cards are collected from reception."),
        completion("The photography course meets on _____.", "tuesdays", "B gives Tuesdays as the course day."),
        completion("The photography course has _____ places.", "twelve", "B specifies twelve places."),
        completion("Both courses last _____ weeks.", "six", "B says both courses last six weeks."),
        completion("Members may borrow up to _____ books.", "four", "C allows four books."),
        completion("DVDs must be returned within _____ days.", "seven", "C gives a seven-day loan period for DVDs."),
        completion("Bus _____ stops at the main entrance.", "18", "D identifies bus 18."),
        statement("The cafe is open only to members.", "false", "A allows visitors to use the cafe without membership."),
        statement("The pottery fee includes materials.", "true", "B explicitly includes all materials in the fee."),
        statement("All centre staff travel to work by car.", "not given", "D describes parking rules, not how staff travel."),
        statement("A room cancellation twelve hours before the booking receives a full refund.", "false", "C gives no refund for cancellations within 24 hours."),
      ],
    },
  },
  {
    key: "exam-general-work", title: "Starting work at Greenway", skill: "reading", testType: "general", minutes: 20,
    content: {
      passage: `Greenway staff handbook: your first weeks

A. Your first day
New employees should report to reception at 8:45 am, even if their normal shift starts later. Bring proof of identity and your bank details. Your supervisor will issue a temporary badge, which must be worn throughout the building. Permanent badges are normally ready within five working days. During your first week, a colleague will act as your buddy and answer questions about everyday routines.

B. Safety and equipment
An induction takes place in the training room at 10 am on your first day. Everyone must attend, including temporary staff. It covers emergency exits, safe lifting and reporting accidents. The assembly point is the courtyard, not the visitor car park. Report damaged equipment to your supervisor immediately; do not attempt repairs yourself. Protective gloves are provided for warehouse work and must remain on site at the end of each shift.

C. Hours and leave
Employees working more than six hours receive an unpaid thirty-minute meal break. Break times are agreed with the supervisor so that customer support remains available. Requests for annual leave should be submitted through the staff portal at least fourteen days before the first day of leave. Approval depends on staffing levels, so booking a holiday before approval is at the employee's own risk. During the first month, staff should discuss any change of shift with their supervisor rather than arranging swaps directly.

D. Training and travel
The company pays for approved courses related to an employee's role. Written approval must be obtained before enrolment. Course fees are reimbursed after the employee submits a receipt. The company does not reimburse ordinary commuting costs. For approved business journeys, keep tickets and submit a claim by the end of the following month. A secure cycle store is available; request its access code from reception.`,
      questions: [
        completion("New employees report to _____.", "reception", "A directs new employees to reception."),
        completion("A temporary badge is issued by the _____.", "supervisor", "A says the supervisor issues it."),
        completion("Permanent badges normally take _____ working days.", "five", "A gives five working days."),
        completion("Induction takes place in the _____ room.", "training", "B identifies the training room."),
        completion("The emergency assembly point is the _____.", "courtyard", "B states that the courtyard is the assembly point."),
        completion("Protective _____ must remain on site.", "gloves", "B requires gloves to remain on site."),
        completion("Leave requests should be made at least _____ days in advance.", "fourteen", "C specifies fourteen days."),
        completion("Course reimbursement requires a _____.", "receipt", "D requires submission of a receipt."),
        statement("Temporary staff may skip induction.", "false", "B says everyone must attend, including temporary staff."),
        statement("Employees may repair damaged equipment themselves.", "false", "B explicitly prohibits attempting repairs."),
        statement("All employees receive the same salary.", "not given", "The handbook does not discuss salaries."),
        statement("Meal breaks for employees working more than six hours are unpaid.", "true", "C describes an unpaid meal break."),
        statement("Written approval is needed before enrolling on a company-funded course.", "true", "D requires written approval before enrolment."),
      ],
    },
  },
  {
    key: "exam-general-repair", title: "The return of repair", skill: "reading", testType: "general", minutes: 20,
    content: {
      passage: `The return of repair

A. On a Saturday morning in a town library, a volunteer opens a broken radio while its owner watches. At another table someone is replacing a zip. These are ordinary scenes at a repair cafe, an event where residents bring damaged household possessions and work alongside volunteers to fix them. The aim is not simply to provide a free repair service. Organisers want owners to understand their possessions and gain the confidence to attempt small repairs themselves. Visitors are encouraged to stay throughout the process rather than leave an item and collect it later.

B. The modern repair cafe movement began in the Netherlands in 2009 and spread through local groups sharing advice. Venues now include libraries, schools and community halls. Most events are run by volunteers and do not charge for their time, although visitors may be asked to pay for replacement parts. Some groups accept donations to cover room hire and insurance. Because volunteers have different skills, organisers often publish a list of the types of item they can examine. They rarely guarantee a successful repair, and equipment that presents a safety risk may be refused.

C. Diagnosing a fault is often more difficult than the repair itself. A lamp may appear to need a new switch when the real problem is a loose wire. Volunteers therefore begin by asking what happened before the item stopped working. They then check simple causes before considering expensive components. This approach prevents unnecessary purchases and teaches visitors how to describe a problem accurately. However, electrical testing requires suitable equipment and training; enthusiasm alone is not enough to make a repair safe. Items are checked before they are returned to use.

D. Product design can make even a straightforward repair difficult. A battery secured with screws can usually be replaced using ordinary tools, whereas one fixed with strong glue may be difficult to remove without damaging the case. Spare parts may be unavailable or sold only as part of a costly assembly. Repair manuals can also be hard to obtain. Campaigners argue that manufacturers should make parts and information available for longer. Some manufacturers reply that controlling repairs helps them maintain safety and quality. The debate therefore concerns access to information as well as the physical construction of products.

E. The environmental case for repair seems clear: keeping an item in use can delay the need to manufacture a replacement and prevent waste. Yet the calculation is not identical for every product. An old refrigerator may use much more electricity than a modern model, and the energy saved by replacing it could eventually outweigh the materials used to make the new one. For products that consume little energy in use, extending their life is more likely to bring a clear benefit. Researchers recommend considering both manufacturing and operating costs rather than assuming that repair is always the best environmental choice.

F. Organisers also report benefits that are harder to measure. Visitors who live alone may value the chance to talk, while volunteers enjoy passing on skills that their regular jobs no longer require. Young people can see practical knowledge being used outside a classroom. These social effects help explain why some events remain popular even when only a modest proportion of items can be fixed. Attendance figures alone, however, cannot show whether participants later repair more things at home. Several groups have begun sending follow-up questionnaires to find out what happens after a visit.

G. Repair cafes are unlikely to replace professional businesses. They usually operate only occasionally, cannot promise completion dates and may refer complex work to specialists. Their broader contribution may be to change expectations. When people see that a failed component can sometimes be replaced, they may begin to ask different questions when shopping: can this be opened, are spare parts sold, and is information available? Over time, such questions could influence what manufacturers choose to design. The success of the movement may therefore depend as much on the purchases it changes as on the number of objects repaired.`,
      questions: [
        statement("Visitors are encouraged to watch and participate in repairs.", "true", "A says owners work alongside volunteers and stay throughout."),
        statement("The modern repair cafe movement began in the Netherlands.", "true", "B explicitly gives the Netherlands as its starting place."),
        statement("Visitors never pay for replacement parts.", "false", "B says they may be asked to pay for parts."),
        statement("Every item brought to an event is guaranteed to be repaired.", "false", "B says repairs are rarely guaranteed and unsafe items may be refused."),
        statement("Repair cafes receive most of their funding from national governments.", "not given", "B mentions donations but gives no national funding figures."),
        statement("Replacing an old refrigerator can sometimes be better for the environment than repairing it.", "true", "E explains that energy savings can outweigh manufacturing costs."),
        completion("Volunteers ask what happened before an item stopped _____.", "working", "C describes this first diagnostic question."),
        completion("A battery held by _____ can usually be replaced using ordinary tools.", "screws", "D contrasts screws with strong glue."),
        completion("Some groups send follow-up _____ to visitors.", "questionnaires", "F describes follow-up questionnaires."),
        completion("Complex repairs may be referred to _____.", "specialists", "G says complex work may be referred to specialists."),
        { question: "Which paragraph describes the social benefits of repair events? Write A–G.", answers: ["f"], explanation: "F discusses conversation, sharing skills and learning.", type: "Matching information" },
        { question: "Which paragraph compares ways of attaching a battery? Write A–G.", answers: ["d"], explanation: "D contrasts screws and glue.", type: "Matching information" },
        { question: "Which paragraph explains why the cause of a fault should be checked before buying components? Write A–G.", answers: ["c"], explanation: "C explains how diagnosis avoids unnecessary purchases.", type: "Matching information" },
        { question: "Which paragraph suggests that repair events could influence future purchasing decisions? Write A–G.", answers: ["g"], explanation: "G describes the questions visitors may ask when shopping.", type: "Matching information" },
      ],
    },
  },
];
