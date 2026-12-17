/** IELTS overall band: average of 4 skills, rounded to the nearest 0.5 (.25 → up, .75 → up). */
export function overallBand(bands: number[]) {
  if (bands.length === 0) return null;
  const avg = bands.reduce((a, b) => a + b, 0) / bands.length;
  return Math.round(avg * 2 + 1e-9) / 2;
}

export function formatBand(band: number | null | undefined) {
  return band == null ? "–" : band.toFixed(1);
}

/** Valid band options 0.0 … 9.0 in steps of 0.5 (highest first). */
export const BAND_OPTIONS = Array.from({ length: 19 }, (_, i) => 9 - i * 0.5);

// [minimum raw score out of 40, band] — highest first.
// Approximate tables; official conversions vary slightly between tests.
type Table = readonly (readonly [number, number])[];

const LISTENING: Table = [
  [39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6],
  [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5],
];

const ACADEMIC_READING: Table = [
  [39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6],
  [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5],
];

const GENERAL_READING: Table = [
  [40, 9], [39, 8.5], [37, 8], [36, 7.5], [34, 7], [32, 6.5], [30, 6],
  [27, 5.5], [23, 5], [19, 4.5], [15, 4], [12, 3.5], [9, 3], [6, 2.5],
];

export function conversionTable(
  skill: "listening" | "reading",
  testType: "academic" | "general",
): Table {
  if (skill === "listening") return LISTENING;
  return testType === "academic" ? ACADEMIC_READING : GENERAL_READING;
}

/** Raw score (out of 40) → band for Listening / Reading. */
export function rawToBand(
  skill: "listening" | "reading",
  raw: number,
  testType: "academic" | "general" = "academic",
) {
  const row = conversionTable(skill, testType).find(([min]) => raw >= min);
  return row ? row[1] : raw >= 1 ? 2 : 0;
}

/** Minimum raw score (out of 40) needed for a band, e.g. band 7 Reading → 30. */
export function rawNeededFor(
  skill: "listening" | "reading",
  band: number,
  testType: "academic" | "general" = "academic",
) {
  const rows = conversionTable(skill, testType).filter(([, b]) => b >= band);
  return rows.length ? rows[rows.length - 1][0] : null;
}
