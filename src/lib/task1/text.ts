import type { ChartSpec, ChartTask } from "./types";

const CURRENCY = new Set(["$", "US$", "£", "€"]);

/** Formats a value with its unit: "$180", "45%", "1.5 tonnes". */
export function formatValue(value: number | string, unit = ""): string {
  if (typeof value === "string") return value;
  const n = value.toLocaleString("en-GB", { maximumFractionDigits: 2 });
  if (!unit) return n;
  if (CURRENCY.has(unit)) return `${unit}${n}`;
  if (unit === "%") return `${n}%`;
  return `${n} ${unit}`;
}

const POSITIONS = [
  ["north-west", "north", "north-east"],
  ["west", "centre", "east"],
  ["south-west", "south", "south-east"],
];

/** Plain-text version of the chart, so the AI examiner (and screen readers) get the data. */
export function chartToText(chart: ChartSpec): string {
  switch (chart.kind) {
    case "line":
      return [
        `${chart.title}`,
        ...chart.series.map(
          (s) =>
            `${s.name}: ${s.values.map((v, i) => `${chart.xLabels[i]} ${formatValue(v, chart.unit)}`).join(", ")}`,
        ),
      ].join("\n");
    case "bar":
      return [
        `${chart.title}`,
        ...chart.categories.map(
          (c, i) =>
            `${c}: ${chart.series.map((s) => (chart.series.length > 1 ? `${s.name} ${formatValue(s.values[i], chart.unit)}` : formatValue(s.values[i], chart.unit))).join(", ")}`,
        ),
      ].join("\n");
    case "pie":
      return [
        `${chart.title}`,
        ...chart.charts.map(
          (c) =>
            `${c.label}: ${c.slices.map((s) => `${s.name} ${s.value}%`).join(", ")}`,
        ),
      ].join("\n");
    case "table":
      return [
        `${chart.title}`,
        chart.columns.join(" | "),
        ...chart.rows.map((r) => r.join(" | ")),
      ].join("\n");
    case "process":
      return [
        `${chart.title}`,
        chart.steps.map((s, i) => `${i + 1}. ${s}`).join(" → ") +
          (chart.cycle ? " → (back to stage 1)" : ""),
      ].join("\n");
    case "map":
      return [
        `${chart.title} (north at the top)`,
        ...chart.panels.map(
          (p) =>
            `${p.label}: ${p.grid
              .flatMap((row, r) =>
                row.map((cell, c) =>
                  cell ? `${POSITIONS[r]?.[c] ?? `row ${r + 1}`}: ${cell}` : "",
                ),
              )
              .filter(Boolean)
              .join("; ")}`,
        ),
      ].join("\n");
  }
}

const INSTRUCTION: Record<ChartSpec["kind"], string> = {
  line: "Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  bar: "Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  pie: "Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  table:
    "Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  process:
    "Summarise the information by selecting and reporting the main features.",
  map: "Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
};

export function chartTaskPrompt(task: ChartTask): string {
  return `${task.intro}\n\n${INSTRUCTION[task.chart.kind]} Write at least 150 words.\n\n${chartToText(task.chart)}`;
}

export const KIND_LABEL: Record<ChartSpec["kind"], string> = {
  line: "Line graph",
  bar: "Bar chart",
  pie: "Pie charts",
  table: "Table",
  process: "Process",
  map: "Maps",
};
