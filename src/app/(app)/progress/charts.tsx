"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipContentProps,
} from "recharts";
import { SKILL_COLORS, SKILL_LABELS, formatMinutes } from "@/lib/skills";
import type { Skill } from "@/db/schema";

const AXIS = { fill: "var(--color-muted-foreground)", fontSize: 12 };
const GRID = "var(--color-border)";

export type BandPoint = { date: string; label: string } & Partial<
  Record<Skill, number>
>;
export type WeekPoint = { week: string; label: string } & Record<Skill, number>;

function Legend({ skills }: { skills: readonly Skill[] }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
      {skills.map((s) => (
        <li key={s} className="flex items-center gap-1.5">
          <span
            aria-hidden
            className="size-2.5 rounded-full"
            style={{ backgroundColor: SKILL_COLORS[s] }}
          />
          {SKILL_LABELS[s]}
        </li>
      ))}
    </ul>
  );
}

function TooltipBox({
  title,
  rows,
}: {
  title: string;
  rows: { skill: Skill; value: string }[];
}) {
  if (!rows.length) return null;
  return (
    <div className="rounded-lg border bg-popover px-3 py-2 text-xs shadow-md">
      <p className="mb-1 font-medium">{title}</p>
      {rows.map((r) => (
        <p key={r.skill} className="flex items-center gap-1.5">
          <span
            aria-hidden
            className="size-2 rounded-full"
            style={{ backgroundColor: SKILL_COLORS[r.skill] }}
          />
          <span className="text-muted-foreground">{SKILL_LABELS[r.skill]}</span>
          <span className="ml-auto pl-3 font-medium">{r.value}</span>
        </p>
      ))}
    </div>
  );
}

const BAND_SKILLS = ["listening", "reading", "writing", "speaking"] as const;

export function BandTrendChart({
  data,
  target,
}: {
  data: BandPoint[];
  target: number;
}) {
  const present = BAND_SKILLS.filter((s) => data.some((d) => d[s] != null));
  const values = data.flatMap((d) =>
    present.map((s) => d[s]).filter((v): v is number => v != null),
  );
  const min = Math.max(0, Math.floor(Math.min(target, ...values) - 1));

  // Index of each skill's last point, for a direct end label.
  const lastIdx = Object.fromEntries(
    present.map((s) => [s, data.findLastIndex((d) => d[s] != null)]),
  ) as Record<Skill, number>;

  // The legend names the skills; the end label is just the latest band (shown once when points coincide).
  const endLabel: Partial<Record<Skill, string>> = {};
  for (const s of present) {
    const value = data[lastIdx[s]][s];
    const same = present.filter(
      (o) => lastIdx[o] === lastIdx[s] && data[lastIdx[o]][o] === value,
    );
    if (same[0] === s && value != null) endLabel[s] = value.toFixed(1);
  }

  return (
    <div className="flex flex-col gap-3">
      <Legend skills={present} />
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 8, right: 36, bottom: 0, left: -16 }}
          >
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis
              dataKey="label"
              tick={AXIS}
              tickLine={false}
              axisLine={{ stroke: GRID }}
              minTickGap={24}
            />
            <YAxis
              domain={[min, 9]}
              ticks={range(min, 9)}
              tick={AXIS}
              tickLine={false}
              axisLine={false}
            />
            <ReferenceLine
              y={target}
              stroke="var(--color-foreground)"
              strokeDasharray="4 4"
              label={{
                value: `Target ${target.toFixed(1)}`,
                position: "insideTopLeft",
                fontSize: 11,
                fill: "var(--color-muted-foreground)",
              }}
            />
            <Tooltip
              cursor={{
                stroke: "var(--color-muted-foreground)",
                strokeWidth: 1,
              }}
              content={(p: TooltipContentProps) => (
                <TooltipBox
                  title={String(p.label ?? "")}
                  rows={(p.payload ?? [])
                    .filter((r) => r.value != null)
                    .map((r) => ({
                      skill: r.dataKey as Skill,
                      value: Number(r.value).toFixed(1),
                    }))}
                />
              )}
            />
            {present.map((s) => (
              <Line
                key={s}
                type="monotone"
                dataKey={s}
                stroke={SKILL_COLORS[s]}
                strokeWidth={2}
                connectNulls
                dot={{
                  r: 4,
                  strokeWidth: 2,
                  stroke: "var(--color-background)",
                  fill: SKILL_COLORS[s],
                }}
                activeDot={{
                  r: 5,
                  strokeWidth: 2,
                  stroke: "var(--color-background)",
                }}
                isAnimationActive={false}
                label={(props: {
                  index?: number;
                  x?: unknown;
                  y?: unknown;
                  value?: unknown;
                }) =>
                  props.index === lastIdx[s] && endLabel[s] ? (
                    <text
                      key={`${s}-end`}
                      x={Number(props.x) + 8}
                      y={Number(props.y)}
                      dy={4}
                      fontSize={11}
                      fill="var(--color-foreground)"
                    >
                      {endLabel[s]}
                    </text>
                  ) : (
                    <g key={`${s}-${props.index}`} />
                  )
                }
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

const STUDY_SKILLS = [
  "listening",
  "reading",
  "writing",
  "speaking",
  "vocabulary",
] as const;

export function WeeklyMinutesChart({
  data,
  weeklyGoal,
}: {
  data: WeekPoint[];
  weeklyGoal: number;
}) {
  const present = STUDY_SKILLS.filter((s) => data.some((d) => d[s] > 0));
  // Whole-hour ticks; the scale always includes the weekly goal line.
  const maxMinutes = Math.max(
    weeklyGoal,
    ...data.map((d) => STUDY_SKILLS.reduce((a, s) => a + d[s], 0)),
  );
  const stepH = Math.max(1, Math.ceil(maxMinutes / 60 / 5));
  const topH = Math.ceil(maxMinutes / 60 / stepH) * stepH;
  const ticks = Array.from(
    { length: topH / stepH + 1 },
    (_, i) => i * stepH * 60,
  );
  return (
    <div className="flex flex-col gap-3">
      <Legend skills={present} />
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 8, right: 8, bottom: 0, left: -8 }}
            barCategoryGap="25%"
          >
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis
              dataKey="label"
              tick={AXIS}
              tickLine={false}
              axisLine={{ stroke: GRID }}
            />
            <YAxis
              domain={[0, topH * 60]}
              ticks={ticks}
              tick={AXIS}
              tickLine={false}
              axisLine={false}
              tickFormatter={(m: number) => `${Math.round(m / 60)}h`}
            />
            <ReferenceLine
              y={weeklyGoal}
              stroke="var(--color-foreground)"
              strokeDasharray="4 4"
              label={{
                value: "Weekly goal",
                position: "insideTopLeft",
                fontSize: 11,
                fill: "var(--color-muted-foreground)",
              }}
            />
            <Tooltip
              cursor={{ fill: "var(--color-muted)", opacity: 0.6 }}
              content={(p: TooltipContentProps) => {
                const rows = (p.payload ?? [])
                  .filter((r) => Number(r.value) > 0)
                  .map((r) => ({
                    skill: r.dataKey as Skill,
                    value: formatMinutes(Number(r.value)),
                  }));
                const total = rows.length
                  ? (p.payload ?? []).reduce(
                      (a, r) => a + Number(r.value ?? 0),
                      0,
                    )
                  : 0;
                return (
                  <TooltipBox
                    title={`Week of ${p.label} · ${formatMinutes(total)}`}
                    rows={rows}
                  />
                );
              }}
            />
            {present.map((s, i) => (
              <Bar
                key={s}
                dataKey={s}
                stackId="minutes"
                fill={SKILL_COLORS[s]}
                stroke="var(--color-background)"
                strokeWidth={2}
                radius={i === present.length - 1 ? [4, 4, 0, 0] : 0}
                isAnimationActive={false}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function range(from: number, to: number) {
  return Array.from({ length: to - from + 1 }, (_, i) => from + i);
}
