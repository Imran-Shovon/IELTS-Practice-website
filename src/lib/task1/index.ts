import { chartsA } from "./charts-a";
import { chartsB } from "./charts-b";
import type { ChartTask } from "./types";

// Interleave the two batches so variety shows up early in lists.
export const CHART_TASKS: ChartTask[] = chartsA
  .flatMap((t, i) => (chartsB[i] ? [t, chartsB[i]] : [t]))
  .concat(chartsB.slice(chartsA.length));

export const CHART_BY_ID = new Map(CHART_TASKS.map((t) => [t.id, t]));
