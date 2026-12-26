import { buildContributionCalendar, type Contribution } from "@/domain/contributions";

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

export async function readContributionCalendar(username: string, signal: AbortSignal) {
  const url = `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`;
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error("GitHub contribution request failed");

  const payload: { contributions?: unknown } | null = await response.json();
  const days = payload?.contributions;
  if (!Array.isArray(days) || !days.every(isContribution)) {
    throw new Error("Invalid GitHub contribution data");
  }

  return buildContributionCalendar(days);
}
