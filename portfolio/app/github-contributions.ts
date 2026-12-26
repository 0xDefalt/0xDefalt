type Contribution = {
  date: string;
  count: number;
  level: number;
};

type ContributionCalendar = {
  total: number;
  weeks: (Contribution | null)[][];
};

const dayLength = 86_400_000;
const weekLength = 7;

function isContribution(value: unknown): value is Contribution {
  if (!value || typeof value !== "object") return false;

  const { date, count, level } = value as Partial<Contribution>;
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;

  const timestamp = Date.parse(date);
  return Number.isFinite(timestamp)
    && new Date(timestamp).toISOString().startsWith(date)
    && typeof count === "number" && Number.isSafeInteger(count) && count >= 0
    && typeof level === "number" && Number.isInteger(level) && level >= 0 && level <= 4;
}

export function buildContributionCalendar(payload: unknown): ContributionCalendar {
  const days = (payload as { contributions?: unknown } | null)?.contributions;
  if (!Array.isArray(days) || days.length === 0 || !days.every(isContribution)) {
    throw new Error("Invalid GitHub contribution data");
  }

  const contributions = [...days].sort((first, second) => first.date.localeCompare(second.date));
  const firstDay = new Date(contributions[0].date);
  const start = firstDay.getTime() - firstDay.getUTCDay() * dayLength;
  const end = Date.parse(contributions[contributions.length - 1].date);
  const weekCount = Math.floor((end - start) / (weekLength * dayLength)) + 1;
  if (weekCount > 54) throw new Error("Unexpected GitHub contribution period");

  const weeks = Array.from({ length: weekCount }, () => Array<Contribution | null>(weekLength).fill(null));
  let total = 0;
  for (const day of contributions) {
    const dayIndex = (Date.parse(day.date) - start) / dayLength;
    const week = weeks[Math.floor(dayIndex / weekLength)];
    const row = dayIndex % weekLength;
    if (week[row]) throw new Error("Duplicate GitHub contribution date");

    week[row] = day;
    total += day.count;
  }

  return { total, weeks };
}
