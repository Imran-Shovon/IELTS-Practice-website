// Dates are stored as YYYY-MM-DD strings in the user's timezone.
// Set APP_TIMEZONE (e.g. "Asia/Dhaka") in production, where servers run in UTC.
const TZ = process.env.APP_TIMEZONE || undefined;

export function todayISO(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function addDays(iso: string, days: number) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function daysBetween(fromISO: string, toISO: string) {
  const ms =
    new Date(`${toISO}T00:00:00Z`).getTime() -
    new Date(`${fromISO}T00:00:00Z`).getTime();
  return Math.round(ms / 86_400_000);
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    timeZone: "UTC",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** Consecutive days (ending today or yesterday) that appear in `dates`. */
export function currentStreak(dates: Iterable<string>, today = todayISO()) {
  const set = new Set(dates);
  let day = set.has(today) ? today : addDays(today, -1);
  let streak = 0;
  while (set.has(day)) {
    streak++;
    day = addDays(day, -1);
  }
  return streak;
}

/** 125 → "2:05", -5 → "-0:05" */
export function formatClock(totalSeconds: number) {
  const sign = totalSeconds < 0 ? "-" : "";
  const s = Math.abs(totalSeconds);
  return `${sign}${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** Hour of day (0–23) in the app timezone. */
export function currentHour(now = new Date()) {
  return Number(
    new Intl.DateTimeFormat("en-GB", { timeZone: TZ, hour: "numeric", hourCycle: "h23" }).format(now),
  );
}

/** "Mon", "Tue"… for a YYYY-MM-DD date. */
export function weekdayShort(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { timeZone: "UTC", weekday: "short" });
}
