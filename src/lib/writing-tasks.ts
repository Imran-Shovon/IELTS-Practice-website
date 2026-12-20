import { WRITING_TASK1 } from "./prompts";
import { CHART_TASKS } from "./task1";
import { KIND_LABEL, chartTaskPrompt } from "./task1/text";
import { LETTERS } from "./task2/letters";

export type VisualTask = { id: string; title: string; prompt: string };

const BUILT_IN: VisualTask[] = [
  { id: "internet-table", title: "Table", prompt: WRITING_TASK1[0] },
  { id: "transport-line", title: "Line graph", prompt: WRITING_TASK1[1] },
  { id: "leisure-bar", title: "Bar chart", prompt: WRITING_TASK1[2] },
  {
    id: "recycling-process",
    title: "Process",
    prompt:
      "The diagram shows how used glass bottles are recycled: collection → sorting by colour → washing → crushing → melting at 1,500°C → moulding new bottles → delivery to shops. Summarise the information by selecting and reporting the main features. Write at least 150 words.",
  },
  {
    id: "town-map",
    title: "Maps",
    prompt:
      "The maps show a town centre in 2000 and 2025. In 2000: park in the northwest, library in the northeast, car park in the southwest, shops in the southeast, and a road running west–east through the centre. In 2025: the park remains in the northwest; the library has been replaced by a community centre; the car park has become a bus station; the shops have expanded; the central road is now a pedestrian street. Summarise the changes and make comparisons. Write at least 150 words.",
  },
];

export const VISUAL_TASKS: VisualTask[] = [
  ...BUILT_IN,
  ...CHART_TASKS.map((t) => ({
    id: t.id,
    title: `${KIND_LABEL[t.chart.kind]} · ${t.chart.title}`,
    prompt: chartTaskPrompt(t),
  })),
];

export const GENERAL_TASK1 = [
  "You recently stayed at a hotel and left an important item in your room. Write a letter to the hotel manager. Describe the item, explain where you think you left it, and say how you would like it returned. Write at least 150 words. You do not need to write any addresses. Begin: Dear Sir or Madam,",
  "A friend is moving to your city and has asked for advice. Write a letter to your friend. Suggest an area to live in, describe transport options, and offer to help with the move. Write at least 150 words. Begin: Dear Alex,",
  "There have been problems with a course you are attending. Write a letter to the course organiser. Explain the problems, describe how they affect you, and suggest improvements. Write at least 150 words. Begin: Dear Sir or Madam,",
  ...LETTERS,
];
