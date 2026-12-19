import type { AnswerResult, ExerciseContent } from "@/db/schema";
export type Exercise = {
  key: string;
  title: string;
  skill: "reading" | "listening";
  testType: "academic" | "general";
  minutes: number;
  content: ExerciseContent;
};
export type PublicExercise = Omit<Exercise, "content"> & {
  content: Omit<ExerciseContent, "questions" | "transcript"> & {
    questions: { question: string; type: string }[];
    syntheticAudio?: string;
  };
};
export const STARTER_EXERCISES: Exercise[] = [
  {
    key: "urban-trees",
    title: "Reading: urban trees",
    skill: "reading",
    testType: "academic",
    minutes: 8,
    content: {
      passage:
        "Urban trees and summer heat\n\nA. A research team compared twelve city streets during one summer. Six streets had mature trees and six had few trees. Air temperatures on the shaded streets were, on average, two degrees Celsius lower in the afternoon. The researchers measured air temperature rather than the temperature of the pavement.\n\nB. Trees cool their surroundings in two ways. Their leaves block sunlight, and water released through the leaves removes heat from the air. However, newly planted trees offer less shade than mature ones. City planners therefore need to protect existing trees as well as plant new ones.\n\nC. The project did not measure winter temperatures or residents' electricity bills. The team plans to study electricity use next year. It cautions that results from one summer cannot establish whether all tree species provide the same cooling effect.",
      questions: [
        {
          question:
            "The researchers compared twelve streets. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["true"],
          explanation:
            "Paragraph A explicitly states twelve streets were compared.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Temperatures were measured on the surface of the pavement. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["false"],
          explanation:
            "Paragraph A says air temperature was measured rather than pavement temperature.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Residents on shaded streets paid lower electricity bills. Write TRUE, FALSE or NOT GIVEN.",
          answers: ["not given"],
          explanation:
            "Electricity bills were not measured; a plausible claim is not evidence.",
          type: "True / False / Not Given",
        },
        {
          question:
            "Which paragraph explains the two cooling mechanisms? Write A, B or C.",
          answers: ["b"],
          explanation:
            "Paragraph B describes shade and water released through leaves.",
          type: "Matching information",
        },
        {
          question:
            "Complete using ONE WORD: City planners should protect _____ trees.",
          answers: ["existing", "mature"],
          explanation:
            "Paragraph B recommends protecting existing trees alongside new planting.",
          type: "Sentence completion",
        },
      ],
    },
  },
  {
    key: "library-visit",
    title: "Listening: library registration",
    skill: "listening",
    testType: "academic",
    minutes: 6,
    content: {
      passage:
        "Complete the registration notes. Write ONE WORD AND/OR A NUMBER for each answer. This is an original short drill with a synthetic voice, not an official IELTS recording.",
      transcript:
        "Welcome to the Riverside Library. To register, please bring a photograph and something showing your address. There is no membership fee. You can borrow up to eight books at a time. We used to close at six on weekdays, but now we stay open until seven. On Saturdays, we close at four. Our next workshop is about photography. It will take place on Tuesday in the upstairs room. Please book at reception, because there are only twelve places available.",
      questions: [
        {
          question: "Maximum number of books: _____",
          answers: ["8", "eight"],
          explanation: "The speaker says you can borrow up to eight books.",
          type: "Note completion",
        },
        {
          question: "Weekday closing time: _____ p.m.",
          answers: ["7", "seven", "7:00", "7.00"],
          explanation:
            "Six is the old closing time; the corrected time is seven.",
          type: "Note completion",
        },
        {
          question: "Workshop topic: _____",
          answers: ["photography"],
          explanation: "The next workshop is about photography.",
          type: "Note completion",
        },
        {
          question: "Workshop day: _____",
          answers: ["tuesday"],
          explanation: "The workshop takes place on Tuesday.",
          type: "Note completion",
        },
        {
          question: "Number of workshop places: _____",
          answers: ["12", "twelve"],
          explanation: "The speaker says there are only twelve places.",
          type: "Note completion",
        },
      ],
    },
  },
];
export function normalizeAnswer(value: string) {
  return value
    .normalize("NFKC")
    .trim()
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, " ")
    .replace(/^[£$€]\s*/, "")
    .replace(/[.,;!?]+$/, "");
}
export function gradeAnswers(
  content: ExerciseContent,
  answers: string[],
): AnswerResult[] {
  return content.questions.map((question, index) => ({
    ...question,
    answer: answers[index]?.trim() || "",
    correct: question.answers.some(
      (answer) =>
        normalizeAnswer(answer) === normalizeAnswer(answers[index] || ""),
    ),
  }));
}
export function publicExercise(exercise: Exercise): PublicExercise {
  const { transcript, questions, ...content } = exercise.content;
  return {
    ...exercise,
    content: {
      ...content,
      syntheticAudio: transcript,
      questions: questions.map(({ question, type }) => ({ question, type })),
    },
  };
}
