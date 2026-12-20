/* eslint-disable @next/next/no-img-element -- Uploaded data URLs need no image optimization request. */
import { VISUAL_TASKS } from "@/lib/writing-tasks";
import { CHART_BY_ID } from "@/lib/task1";
import { ChartFigure } from "./chart-figure";
export function TaskVisual({
  id,
  image,
}: {
  id?: string | null;
  image?: string | null;
}) {
  // User images are validated raster data URLs; no remote requests or executable SVG.
  if (image)
    return (
      <img
        src={image}
        alt="Uploaded Writing Task 1 visual"
        className="mt-4 max-h-[36rem] w-full rounded-xl border object-contain"
      />
    );
  if (!id) return null;
  const chartTask = CHART_BY_ID.get(id);
  if (chartTask) return <ChartFigure chart={chartTask.chart} />;
  const task = VISUAL_TASKS.find((t) => t.id === id);
  if (!task) return null;
  if (id === "internet-table")
    return (
      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <caption className="mb-3 font-medium">
            Households with internet access (%)
          </caption>
          <thead>
            <tr>
              {["Country", "2005", "2012", "2020"].map((t) => (
                <th className="border bg-muted p-3 text-left" key={t}>
                  {t}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              ["Canada", 64, 83, 94],
              ["Brazil", 13, 40, 71],
              ["Japan", 57, 86, 91],
              ["India", 2, 10, 43],
            ].map((row) => (
              <tr key={row[0]}>
                {row.map((cell, i) => (
                  <td className="border p-3" key={i}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  if (id === "recycling-process")
    return (
      <figure className="mt-4 rounded-xl border p-4">
        <figcaption className="mb-4 font-medium">
          Glass bottle recycling
        </figcaption>
        <ol className="grid gap-3 sm:grid-cols-3">
          {[
            "Collection",
            "Sorting by colour",
            "Washing",
            "Crushing",
            "Melting · 1,500°C",
            "Moulding new bottles",
            "Delivery to shops",
          ].map((step, i) => (
            <li key={step} className="rounded-xl bg-accent p-4 text-sm">
              <span className="mr-2 font-bold">{i + 1} →</span>
              {step}
            </li>
          ))}
        </ol>
      </figure>
    );
  if (id === "town-map")
    return (
      <figure className="mt-4 grid gap-4 sm:grid-cols-2">
        {[2000, 2025].map((year) => (
          <div key={year} className="rounded-xl border p-3">
            <p className="mb-3 font-semibold">
              Town centre · {year}{" "}
              <span className="float-right text-xs">N ↑</span>
            </p>
            <div className="grid grid-cols-2 gap-2 text-center text-xs">
              <div className="rounded-lg bg-success/15 p-5">Park</div>
              <div className="rounded-lg bg-accent p-5">
                {year === 2000 ? "Library" : "Community centre"}
              </div>
              <div className="col-span-2 rounded-lg bg-muted p-2">
                {year === 2000 ? "Road" : "Pedestrian street"}
              </div>
              <div className="rounded-lg bg-accent p-5">
                {year === 2000 ? "Car park" : "Bus station"}
              </div>
              <div className="rounded-lg bg-warning/15 p-5">
                {year === 2000 ? "Shops" : "Expanded shops"}
              </div>
            </div>
          </div>
        ))}
      </figure>
    );
  const line = id === "transport-line";
  const colors = [
    "var(--skill-listening)",
    "var(--skill-reading)",
    "var(--skill-writing)",
  ];
  const series = [
    [120, 110, 95, 90, 70],
    [40, 65, 100, 140, 150],
    [30, 28, 35, 45, 60],
  ];
  return (
    <figure className="mt-4 rounded-xl border p-3">
      <figcaption className="mb-3 text-sm font-medium">
        {line
          ? "Daily public transport passengers (thousands)"
          : "Weekday leisure time (hours per day)"}
      </figcaption>
      <svg
        role="img"
        aria-label={task.prompt}
        viewBox="0 0 560 310"
        className="w-full text-muted-foreground"
      >
        <line x1="45" y1="255" x2="535" y2="255" stroke="currentColor" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <line
              x1="45"
              y1={255 - i * 65}
              x2="535"
              y2={255 - i * 65}
              stroke="var(--border)"
            />
            <text x="10" y={260 - i * 65} fontSize="12" fill="currentColor">
              {line ? i * 50 : i}
            </text>
          </g>
        ))}
        {line ? (
          <>
            {series.map((values, i) => (
              <polyline
                key={i}
                points={values
                  .map((v, j) => `${65 + j * 110},${255 - v * 1.3}`)
                  .join(" ")}
                fill="none"
                stroke={colors[i]}
                strokeWidth="3"
              />
            ))}
            {[2000, 2005, 2010, 2015, 2020].map((year, i) => (
              <text
                key={year}
                x={65 + i * 110}
                y="280"
                textAnchor="middle"
                fill="currentColor"
                fontSize="12"
              >
                {year}
              </text>
            ))}
          </>
        ) : (
          <>
            {[
              [2.8, 1.6],
              [0, 2.9],
              [0.9, 0.4],
              [0.4, 0.6],
              [1.5, 0.8],
            ].map((pair, i) => (
              <g key={i}>
                {pair.map((v, j) => (
                  <rect
                    key={j}
                    x={65 + i * 96 + j * 25}
                    y={255 - v * 65}
                    width="22"
                    height={v * 65}
                    fill={colors[j]}
                  />
                ))}
                <text
                  x={90 + i * 96}
                  y="280"
                  textAnchor="middle"
                  fill="currentColor"
                  fontSize="11"
                >
                  {["TV", "Online", "Reading", "Sport", "Socialising"][i]}
                </text>
              </g>
            ))}
          </>
        )}
      </svg>
      <div className="flex flex-wrap gap-4 text-xs">
        {(line ? ["Bus", "Metro", "Tram"] : ["1990", "2020"]).map(
          (label, i) => (
            <span key={label} className="flex items-center gap-2">
              <span
                className="size-3 rounded-full"
                style={{ background: colors[i] }}
              />
              {label}
            </span>
          ),
        )}
      </div>
    </figure>
  );
}
