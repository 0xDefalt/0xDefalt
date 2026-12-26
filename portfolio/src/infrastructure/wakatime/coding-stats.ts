import "server-only";

import type { CodingBreakdown, CodingStats } from "@/domain/portfolio";

function count(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : null;
}

function sumPair(added: unknown, removed: unknown) {
  const a = count(added);
  const b = count(removed);
  return a === null || b === null ? null : a + b;
}

function topFive(items: unknown): CodingBreakdown[] {
  if (!Array.isArray(items)) return [];
  return items.flatMap((item) => {
    const seconds = count(item?.total_seconds);
    return seconds && typeof item.name === "string" && item.name.trim()
      ? [{ name: item.name, seconds }]
      : [];
  }).sort((a, b) => b.seconds - a.seconds).slice(0, 5);
}

// Only these aggregates may cross the server/client boundary.
function summarize(data: Record<string, unknown>): CodingStats | null {
  const seconds = count(data.total_seconds_including_other_language) ?? count(data.total_seconds);
  if (seconds === null) return null;

  const input = count(data.ai_input_tokens);
  const output = count(data.ai_output_tokens);
  const cached = count(data.ai_cached_input_tokens) ?? 0;
  const review = count(data.ai_human_review_percent);
  const ai = {
    tokens: input !== null && output !== null ? input + cached + output : null,
    cost: count(data.ai_model_total_cost),
    review: review !== null && review <= 100 ? review : null,
    generated: sumPair(data.ai_additions, data.ai_deletions) ?? count(data.ai_line_changes_total),
    manual: sumPair(data.human_additions, data.human_deletions),
    sessions: count(data.ai_sessions),
    prompts: count(data.ai_prompt_events_total),
  };

  return {
    seconds,
    languages: topFive(data.languages),
    editors: topFive(data.editors),
    ai: ai.generated || ai.sessions || ai.prompts || ai.tokens || ai.cost || ai.review !== null ? ai : null,
  };
}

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
    ai_input_tokens: total("ai_input_tokens"),
    ai_cached_input_tokens: total("ai_cached_input_tokens"),
    ai_output_tokens: total("ai_output_tokens"),
    ai_model_total_cost: total("ai_model_total_cost"),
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

export async function readCodingStats(): Promise<CodingStats | null> {
  const token = process.env.WAKATIME_ACCESS_TOKEN?.trim();
  if (!token) return null;

  const request = (path: string) => fetch("https://api.wakatime.com/api/v1/users/current/" + path, {
    headers: { Authorization: "Bearer " + token },
    redirect: "manual",
    signal: AbortSignal.timeout(10000),
  });

  try {
    const report = await request("stats/last_7_days");
    if (report.status === 200) {
      const { data } = await report.json();
      if (data.is_up_to_date !== false) return summarize(data);
    }

    // The weekly report may still be processing. Require 7 complete local days.
    const tz = "America/Sao_Paulo";
    const today = new Intl.DateTimeFormat("sv-SE", { timeZone: tz }).format(new Date());
    const dates = Array.from({ length: 7 }, (_, index) =>
      new Date(Date.parse(today) - (7 - index) * 86400000).toISOString().slice(0, 10)
    );
    const params = new URLSearchParams({ start: dates[0], end: dates[6], timezone: tz });
    const response = await request("summaries?" + params);
    if (response.status !== 200) {
      console.warn(`WakaTime rejected the requests (stats HTTP ${report.status}, summaries HTTP ${response.status}).`);
      return null;
    }
    const { data }: { data: Day[] } = await response.json();
    if (data.length === 7 && data.every((day, i) => day.range.date === dates[i])) {
      return summarizeDays(data);
    }
    console.warn("WakaTime returned an incomplete date range.");
  } catch {
    console.warn("Unable to fetch or parse WakaTime activity.");
  }
  return null;
}
