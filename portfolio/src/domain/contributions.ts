export type Contribution = {
  date: string;
  count: number;
  level: number;
};

export type ContributionCalendar = {
  total: number;
  weeks: (Contribution | null)[][];
};

const dayLength = 86_400_000;
const weekLength = 7;

export function buildContributionCalendar(days: readonly Contribution[]): ContributionCalendar {
  if (days.length === 0) throw new Error("Empty contribution calendar");

  const contributions = [...days].sort((first, second) => first.date.localeCompare(second.date));
  const firstDay = new Date(contributions[0].date);
  const start = firstDay.getTime() - firstDay.getUTCDay() * dayLength;
  const end = Date.parse(contributions[contributions.length - 1].date);
  const weekCount = Math.floor((end - start) / (weekLength * dayLength)) + 1;
  if (weekCount > 54) throw new Error("Unexpected contribution period");

  const weeks = Array.from({ length: weekCount }, () => Array<Contribution | null>(weekLength).fill(null));
  let total = 0;
  for (const day of contributions) {
    const dayIndex = (Date.parse(day.date) - start) / dayLength;
    const week = weeks[Math.floor(dayIndex / weekLength)];
    const row = dayIndex % weekLength;
    if (week[row]) throw new Error("Duplicate contribution date");

    week[row] = day;
    total += day.count;
  }

  return { total, weeks };
}
