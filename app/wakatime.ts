import { cache } from "react";

type Breakdown = { name: string; seconds: number };

function count(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : null;
}

function changes(added: unknown, removed: unknown) {
  const a = count(added);
  const b = count(removed);
  return a === null || b === null ? null : a + b;
}

function topFive(items: unknown): Breakdown[] {
  if (!Array.isArray(items)) return [];
  return items.flatMap((item) => {
    const seconds = count(item?.total_seconds);
    return seconds && typeof item.name === "string" && item.name.trim()
      ? [{ name: item.name, seconds }]
      : [];
  }).sort((a, b) => b.seconds - a.seconds).slice(0, 5);
}

// Only these aggregates may cross the server/client boundary.
export function summarize(data: Record<string, unknown>) {
  const seconds = count(data.total_seconds_including_other_language) ?? count(data.total_seconds);
  if (seconds === null) return null;

  const ai = {
    generated: changes(data.ai_additions, data.ai_deletions) ?? count(data.ai_line_changes_total),
    manual: changes(data.human_additions, data.human_deletions),
    sessions: count(data.ai_sessions),
    prompts: count(data.ai_prompt_events_total),
  };

  return {
    seconds,
    languages: topFive(data.languages),
    editors: topFive(data.editors),
    ai: ai.generated || ai.sessions || ai.prompts ? ai : null,
  };
}

export type CodingStats = NonNullable<ReturnType<typeof summarize>>;

type Day = {
  range: { date: string };
  grand_total: Record<string, unknown>;
  languages: { name: string; total_seconds: number }[];
  editors: { name: string; total_seconds: number }[];
};

function summarizeDays(days: Day[]) {
  function total(field: string) {
    let sum = 0;
    for (const day of days) {
      const value = count(day.grand_total[field]);
      if (value === null) return null;
      sum += value;
    }
    return sum;
  }

  function breakdown(group: "languages" | "editors") {
    const totals = new Map<string, number>();
    for (const day of days) {
      for (const item of day[group] ?? []) {
        const seconds = count(item.total_seconds);
        if (seconds) totals.set(item.name, (totals.get(item.name) ?? 0) + seconds);
      }
    }
    return Array.from(totals, ([name, total_seconds]) => ({ name, total_seconds }));
  }

  return summarize({
    total_seconds: total("total_seconds"),
    ai_sessions: total("ai_sessions"),
    ai_prompt_events_total: total("ai_prompt_events_total"),
    ai_additions: total("ai_additions"),
    ai_deletions: total("ai_deletions"),
    human_additions: total("human_additions"),
    human_deletions: total("human_deletions"),
    languages: breakdown("languages"),
    editors: breakdown("editors"),
  });
}

export const getCodingStats = cache(async () => {
  const token = process.env.WAKATIME_ACCESS_TOKEN?.trim();
  if (!token) return null;

  const request = (path: string) => fetch("https://wakatime.com/api/v1/users/current/" + path, {
    headers: { Authorization: "Bearer " + token },
    redirect: "error",
    signal: AbortSignal.timeout(10000),
  });

  try {
    const report = await request("stats/last_30_days");
    if (report.status === 200) {
      const { data } = await report.json();
      if (data.is_up_to_date !== false) return summarize(data);
    }

    // The monthly report may still be processing. Require 30 complete local days.
    const tz = "America/Sao_Paulo";
    const today = new Intl.DateTimeFormat("sv-SE", { timeZone: tz }).format(new Date());
    const dates = Array.from({ length: 30 }, (_, index) =>
      new Date(Date.parse(today) - (30 - index) * 86400000).toISOString().slice(0, 10)
    );
    const params = new URLSearchParams({ start: dates[0], end: dates[29], timezone: tz });
    const response = await request("summaries?" + params);
    if (response.status !== 200) throw new Error("Summaries unavailable");
    const { data }: { data: Day[] } = await response.json();
    if (data.length === 30 && data.every((day, i) => day.range.date === dates[i])) {
      return summarizeDays(data);
    }
    console.warn("WakaTime returned an incomplete date range.");
  } catch {
    console.warn("WakaTime stats unavailable. Check the OAuth token and read_stats scope.");
  }
  return null;
});
