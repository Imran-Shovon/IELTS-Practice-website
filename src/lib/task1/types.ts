/** Data for an Academic Writing Task 1 visual. Rendered by <ChartFigure>. */
export type ChartSpec =
  | {
      kind: "line";
      title: string; // e.g. "Average monthly rainfall (mm)"
      unit: string; // shown after values in the text version, e.g. "mm", "%", "million"
      xLabels: string[]; // e.g. years
      series: { name: string; values: number[] }[]; // 1–4 series, values.length === xLabels.length
    }
  | {
      kind: "bar";
      title: string;
      unit: string;
      categories: string[]; // groups along the x axis
      series: { name: string; values: number[] }[]; // 1–4 series, values.length === categories.length
    }
  | {
      kind: "pie";
      title: string;
      charts: { label: string; slices: { name: string; value: number }[] }[]; // 1–3 pies; each sums to 100
    }
  | {
      kind: "table";
      title: string;
      columns: string[]; // header row, first is the row label column
      rows: (string | number)[][]; // each row: label then values
    }
  | {
      kind: "process";
      title: string;
      steps: string[]; // 6–10 short stages, in order (a cycle if `cycle` is true)
      cycle?: boolean;
    }
  | {
      kind: "map";
      title: string;
      /** Two (or three) plans of the same place. Each grid is rows of cells, north at the top. */
      panels: { label: string; grid: string[][] }[];
    };

export type ChartTask = {
  id: string; // unique, kebab-case, e.g. "rainfall-line"
  /** Opening sentence(s) of the task, e.g. "The line graph below shows …" (no data, no instruction line). */
  intro: string;
  chart: ChartSpec;
};
