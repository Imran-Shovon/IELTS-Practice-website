import type { ChartSpec } from "@/lib/task1/types";
import { chartToText, formatValue } from "@/lib/task1/text";

// Fixed series order (identity follows the series, never its rank).
const COLORS = [
  "var(--skill-listening)",
  "var(--skill-reading)",
  "var(--skill-writing)",
  "var(--skill-vocabulary)",
  "var(--skill-speaking)",
  "var(--chart-1)",
];

function niceScale(max: number) {
  if (max <= 0) return { top: 1, step: 0.25 };
  const raw = max / 5;
  const exp = 10 ** Math.floor(Math.log10(raw));
  const step =
    [1, 2, 2.5, 5, 10].map((m) => m * exp).find((s) => s >= raw) ?? 10 * exp;
  return { top: Math.ceil(max / step) * step, step };
}

function wrap(label: string, max = 13): string[] {
  const lines: string[] = [];
  for (const word of label.split(" ")) {
    const last = lines.at(-1);
    if (last && (last + " " + word).length <= max)
      lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines.slice(0, 3);
}

function Legend({ names }: { names: string[] }) {
  if (names.length < 2) return null;
  return (
    <div className="mb-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
      {names.map((name, i) => (
        <span key={name} className="flex items-center gap-1.5">
          <span
            className="size-3 rounded-sm"
            style={{ background: COLORS[i % COLORS.length] }}
          />
          {name}
        </span>
      ))}
    </div>
  );
}

const W = 600;
const H = 320;
const PAD = { left: 56, right: 16, top: 16, bottom: 58 };
const PLOT_W = W - PAD.left - PAD.right;
const PLOT_H = H - PAD.top - PAD.bottom;

function Axes({
  top,
  step,
  unit,
}: {
  top: number;
  step: number;
  unit: string;
}) {
  const ticks: number[] = [];
  for (let v = 0; v <= top + step / 1000; v += step) ticks.push(+v.toFixed(6));
  return (
    <>
      {ticks.map((v) => {
        const y = PAD.top + PLOT_H - (v / top) * PLOT_H;
        return (
          <g key={v}>
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={y}
              y2={y}
              stroke="var(--border)"
              strokeWidth={v === 0 ? 1.5 : 1}
            />
            <text
              x={PAD.left - 8}
              y={y + 4}
              textAnchor="end"
              fontSize="12.5"
              fill="currentColor"
            >
              {formatValue(v, unit === "%" || unit.length <= 2 ? unit : "")}
            </text>
          </g>
        );
      })}
    </>
  );
}

function XLabel({ x, label }: { x: number; label: string }) {
  return (
    <text
      x={x}
      y={PAD.top + PLOT_H + 18}
      textAnchor="middle"
      fontSize="12.5"
      fill="currentColor"
    >
      {wrap(label).map((line, i) => (
        <tspan key={i} x={x} dy={i === 0 ? 0 : 13}>
          {line}
        </tspan>
      ))}
    </text>
  );
}

function LineChart({ chart }: { chart: Extract<ChartSpec, { kind: "line" }> }) {
  const { top, step } = niceScale(
    Math.max(...chart.series.flatMap((s) => s.values)),
  );
  const n = chart.xLabels.length;
  const x = (i: number) =>
    PAD.left + 20 + (i * (PLOT_W - 40)) / Math.max(1, n - 1);
  const y = (v: number) => PAD.top + PLOT_H - (v / top) * PLOT_H;
  return (
    <>
      <Legend names={chart.series.map((s) => s.name)} />
      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full min-w-[30rem] text-muted-foreground"
          aria-hidden
        >
          <Axes top={top} step={step} unit={chart.unit} />
          {chart.xLabels.map((l, i) => (
            <XLabel key={l + i} x={x(i)} label={l} />
          ))}
          {chart.series.map((s, si) => (
            <g key={s.name}>
              <polyline
                points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(" ")}
                fill="none"
                stroke={COLORS[si % COLORS.length]}
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {s.values.map((v, i) => (
                <circle
                  key={i}
                  cx={x(i)}
                  cy={y(v)}
                  r="4"
                  fill={COLORS[si % COLORS.length]}
                  stroke="var(--card)"
                  strokeWidth="2"
                >
                  <title>{`${s.name}, ${chart.xLabels[i]}: ${formatValue(v, chart.unit)}`}</title>
                </circle>
              ))}
            </g>
          ))}
        </svg>
      </div>
    </>
  );
}

function BarChart({ chart }: { chart: Extract<ChartSpec, { kind: "bar" }> }) {
  const { top, step } = niceScale(
    Math.max(...chart.series.flatMap((s) => s.values)),
  );
  const groupW = PLOT_W / chart.categories.length;
  const barW = Math.min(36, (groupW * 0.7) / chart.series.length);
  const gap = 2;
  return (
    <>
      <Legend names={chart.series.map((s) => s.name)} />
      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full min-w-[30rem] text-muted-foreground"
          aria-hidden
        >
          <Axes top={top} step={step} unit={chart.unit} />
          {chart.categories.map((c, ci) => {
            const total = chart.series.length * (barW + gap) - gap;
            const start = PAD.left + ci * groupW + (groupW - total) / 2;
            return (
              <g key={c}>
                {chart.series.map((s, si) => {
                  const v = s.values[ci] ?? 0;
                  const h = (v / top) * PLOT_H;
                  return (
                    <rect
                      key={s.name}
                      x={start + si * (barW + gap)}
                      y={PAD.top + PLOT_H - h}
                      width={barW}
                      height={Math.max(0, h)}
                      rx="2"
                      fill={COLORS[si % COLORS.length]}
                    >
                      <title>{`${c}${chart.series.length > 1 ? `, ${s.name}` : ""}: ${formatValue(v, chart.unit)}`}</title>
                    </rect>
                  );
                })}
                <XLabel x={PAD.left + ci * groupW + groupW / 2} label={c} />
              </g>
            );
          })}
        </svg>
      </div>
    </>
  );
}

function PieCharts({ chart }: { chart: Extract<ChartSpec, { kind: "pie" }> }) {
  // Colour follows the slice name across every pie.
  const names = [
    ...new Set(chart.charts.flatMap((c) => c.slices.map((s) => s.name))),
  ];
  const color = (name: string) => COLORS[names.indexOf(name) % COLORS.length];
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {chart.charts.map((pie) => {
        const total = pie.slices.reduce((a, s) => a + s.value, 0) || 1;
        let angle = -Math.PI / 2;
        return (
          <div key={pie.label} className="flex flex-col items-center gap-2">
            <p className="text-sm font-medium">{pie.label}</p>
            <svg viewBox="0 0 200 200" className="w-40" aria-hidden>
              {pie.slices.map((s) => {
                const a0 = angle;
                const a1 = (angle += (s.value / total) * Math.PI * 2);
                const large = a1 - a0 > Math.PI ? 1 : 0;
                const p = (a: number) =>
                  `${100 + 95 * Math.cos(a)},${100 + 95 * Math.sin(a)}`;
                return (
                  <path
                    key={s.name}
                    d={`M100,100 L${p(a0)} A95,95 0 ${large} 1 ${p(a1)} Z`}
                    fill={color(s.name)}
                    stroke="var(--card)"
                    strokeWidth="2"
                  >
                    <title>{`${s.name}: ${s.value}%`}</title>
                  </path>
                );
              })}
            </svg>
            <ul className="grid w-full max-w-60 gap-1 text-xs">
              {pie.slices.map((s) => (
                <li key={s.name} className="flex items-center gap-2">
                  <span
                    className="size-3 shrink-0 rounded-sm"
                    style={{ background: color(s.name) }}
                  />
                  <span className="flex-1">{s.name}</span>
                  <span className="font-medium tabular-nums">{s.value}%</span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

function Table({ chart }: { chart: Extract<ChartSpec, { kind: "table" }> }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr>
            {chart.columns.map((c) => (
              <th key={c} className="border bg-muted p-2 text-left">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {chart.rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, i) => (
                <td
                  key={i}
                  className={
                    i ? "border p-2 tabular-nums" : "border p-2 font-medium"
                  }
                >
                  {typeof cell === "number"
                    ? cell.toLocaleString("en-GB")
                    : cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Process({
  chart,
}: {
  chart: Extract<ChartSpec, { kind: "process" }>;
}) {
  return (
    <>
      <ol className="grid gap-2 sm:grid-cols-3">
        {chart.steps.map((step, i) => (
          <li key={i} className="flex gap-2 rounded-xl bg-accent p-3 text-sm">
            <span className="font-bold">{i + 1}</span>
            <span className="flex-1">{step}</span>
            {(i < chart.steps.length - 1 || chart.cycle) && (
              <span aria-hidden className="text-muted-foreground">
                →
              </span>
            )}
          </li>
        ))}
      </ol>
      {chart.cycle && (
        <p className="mt-2 text-xs text-muted-foreground">
          ↻ The cycle returns to stage 1.
        </p>
      )}
    </>
  );
}

function Maps({ chart }: { chart: Extract<ChartSpec, { kind: "map" }> }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {chart.panels.map((panel) => (
        <div key={panel.label} className="rounded-xl border p-3">
          <p className="mb-2 flex justify-between text-sm font-semibold">
            {panel.label}
            <span className="text-xs text-muted-foreground">N ↑</span>
          </p>
          <div className="grid grid-cols-3 gap-1.5 text-center text-xs">
            {panel.grid.flatMap((row, r) =>
              row.map((cell, c) => (
                <div
                  key={`${r}-${c}`}
                  className={
                    cell
                      ? /river|lake|sea|beach/i.test(cell)
                        ? "flex min-h-16 items-center justify-center rounded-lg bg-[color-mix(in_oklch,var(--skill-listening)_15%,transparent)] p-2"
                        : /park|farm|wood|forest|field|garden|green/i.test(
                              cell,
                            ) && !/car park|parking/i.test(cell)
                          ? "flex min-h-16 items-center justify-center rounded-lg bg-success/15 p-2"
                          : "flex min-h-16 items-center justify-center rounded-lg bg-muted p-2"
                      : "min-h-16 rounded-lg border border-dashed"
                  }
                >
                  {cell}
                </div>
              )),
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export function ChartFigure({ chart }: { chart: ChartSpec }) {
  return (
    <figure
      className="mt-4 rounded-xl border p-3"
      aria-label={chartToText(chart)}
    >
      <figcaption className="mb-3 text-sm font-medium">
        {chart.title}
      </figcaption>
      {chart.kind === "line" && <LineChart chart={chart} />}
      {chart.kind === "bar" && <BarChart chart={chart} />}
      {chart.kind === "pie" && <PieCharts chart={chart} />}
      {chart.kind === "table" && <Table chart={chart} />}
      {chart.kind === "process" && <Process chart={chart} />}
      {chart.kind === "map" && <Maps chart={chart} />}
    </figure>
  );
}
